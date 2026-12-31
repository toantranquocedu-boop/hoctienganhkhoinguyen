import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CloudRain,
  Grid2x2,
  Hammer,
  Heart,
  Keyboard,
  LayoutGrid,
  Puzzle,
  RotateCcw,
  Search,
  Trophy,
  Volume2,
} from 'lucide-react';
import type { AppState, GameId, VocabItem } from '../types';
import { FLYERS_VOCAB } from '../data/vocabulary';
import { sfx, speakWord } from '../utils/audio';
import { CrosswordGame, PuzzleFlipGame, WordHuntGame } from '../components/ExtraGames';

interface GamesPageProps {
  state: AppState;
  initialGame?: GameId;
  onFinishGame: (gameId: GameId, score: number, coinsEarned: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export type GameDifficulty = 'easy' | 'medium' | 'hard';

const DIFFICULTY_META: Record<
  GameDifficulty,
  {
    labelVi: string;
    labelEn: string;
    coinMult: number;
    whackTime: number;
    whackChoices: number;
    spellCount: number;
    rainLives: number;
    rainBaseMs: number;
    memoryPairs: number;
    descVi: string;
  }
> = {
  easy: {
    labelVi: 'Dễ',
    labelEn: 'Easy',
    coinMult: 1,
    whackTime: 60,
    whackChoices: 4,
    spellCount: 6,
    rainLives: 4,
    rainBaseMs: 7600,
    memoryPairs: 4,
    descVi: 'Từ ngắn, thêm thời gian & tim',
  },
  medium: {
    labelVi: 'Vừa',
    labelEn: 'Medium',
    coinMult: 1.25,
    whackTime: 45,
    whackChoices: 6,
    spellCount: 8,
    rainLives: 3,
    rainBaseMs: 6200,
    memoryPairs: 6,
    descVi: 'Chuẩn Flyers A2 · Xu x1.25',
  },
  hard: {
    labelVi: 'Khó',
    labelEn: 'Hard',
    coinMult: 1.6,
    whackTime: 30,
    whackChoices: 6,
    spellCount: 10,
    rainLives: 2,
    rainBaseMs: 4600,
    memoryPairs: 8,
    descVi: 'Từ khó, tốc độ nhanh · Xu x1.6',
  },
};

function filterWordsByDifficulty(words: VocabItem[], diff: GameDifficulty): VocabItem[] {
  if (diff === 'easy') {
    const easy = words.filter((w) => w.level === 'A1' || w.word.length <= 6);
    return easy.length >= 16 ? easy : words;
  }
  if (diff === 'hard') {
    const hard = words.filter((w) => w.level === 'A2' && w.word.length >= 6);
    return hard.length >= 16 ? hard : words;
  }
  return words;
}

export const GamesPage: React.FC<GamesPageProps> = ({
  state,
  initialGame,
  onFinishGame,
}) => {
  const isVi = state.profile.language === 'vi';
  const [activeGame, setActiveGame] = useState<GameId | null>(initialGame || null);
  const [difficulty, setDifficulty] = useState<GameDifficulty>('medium');
  const allWords = useMemo(() => [...state.customVocab, ...FLYERS_VOCAB], [state.customVocab]);
  const playWords = useMemo(() => filterWordsByDifficulty(allWords, difficulty), [allWords, difficulty]);
  const diffCfg = DIFFICULTY_META[difficulty];

  if (!activeGame) {
    const games: {
      id: GameId;
      titleVi: string;
      titleEn: string;
      descVi: string;
      icon: React.ReactNode;
      accent: string;
      iconBg: string;
    }[] = [
      {
        id: 'whack',
        titleVi: 'Đập Từ Thần Tốc',
        titleEn: 'Whack-a-Word',
        descVi: 'Xem nghĩa tiếng Việt rồi chạm đúng từ tiếng Anh trong 45 giây!',
        icon: <Hammer className="w-6 h-6" />,
        accent: 'text-amber-300',
        iconBg: 'bg-amber-500/15 border-amber-400/30 text-amber-300',
      },
      {
        id: 'spelling',
        titleVi: 'Ong Chính Tả',
        titleEn: 'Spelling Bee',
        descVi: 'Nghe phát âm tiếng Anh và gõ lại chính xác từng chữ cái!',
        icon: <Keyboard className="w-6 h-6" />,
        accent: 'text-yellow-300',
        iconBg: 'bg-yellow-500/15 border-yellow-400/30 text-yellow-300',
      },
      {
        id: 'rain',
        titleVi: 'Mưa Từ Vựng',
        titleEn: 'Word Rain',
        descVi: 'Bắn đúng từ đang rơi từ vũ trụ trước khi chạm đất (3 tim)!',
        icon: <CloudRain className="w-6 h-6" />,
        accent: 'text-sky-300',
        iconBg: 'bg-sky-500/15 border-sky-400/30 text-sky-300',
      },
      {
        id: 'memory',
        titleVi: 'Lật Mảnh Ghép',
        titleEn: 'Memory Match',
        descVi: 'Ghép cặp thẻ tiếng Anh – nghĩa tiếng Việt với ít lượt lật nhất.',
        icon: <LayoutGrid className="w-6 h-6" />,
        accent: 'text-emerald-300',
        iconBg: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
      },
      {
        id: 'wordhunt',
        titleVi: 'Truy Tìm Từ (8×8)',
        titleEn: 'Word Hunt',
        descVi: 'Tìm 5 từ vựng Flyers giấu trong bảng chữ cái ngang/dọc!',
        icon: <Search className="w-6 h-6" />,
        accent: 'text-violet-300',
        iconBg: 'bg-violet-500/15 border-violet-400/30 text-violet-300',
      },
      {
        id: 'crossword',
        titleVi: 'Ô Chữ Bí Ẩn',
        titleEn: 'Crossword',
        descVi: 'Giải ô chữ chuẩn từ vựng A2 Flyers kèm nghe gợi ý!',
        icon: <Grid2x2 className="w-6 h-6" />,
        accent: 'text-rose-300',
        iconBg: 'bg-rose-500/15 border-rose-400/30 text-rose-300',
      },
      {
        id: 'puzzleflip',
        titleVi: 'Lật Hình Đoán Chữ',
        titleEn: 'Puzzle Flip',
        descVi: 'Mở ít ô nhất để đoán nhanh từ tiếng Anh bí ẩn!',
        icon: <Puzzle className="w-6 h-6" />,
        accent: 'text-cyan-300',
        iconBg: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300',
      },
    ];

    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-28 space-y-6">
        <div className="border-b border-white/10 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-amber-300 tracking-wide">
              {isVi ? 'Trạm trò chơi từ vựng A2 Flyers' : 'Flyers Vocabulary Arcade'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              {isVi ? 'Học Từ Vựng Qua Mini-Game' : 'Play & Master Vocabulary'}
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              {isVi
                ? `7 trò chơi luyện phản xạ từ vựng sử dụng kho ${allWords.length} từ chuẩn Cambridge A2 Flyers và cộng Xu sau mỗi ván.`
                : `7 vocabulary games built on ${allWords.length} real Cambridge A2 Flyers words with Coin rewards.`}
            </p>
          </div>

          <div className="shrink-0 space-y-1.5">
            <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wide">
              {isVi ? 'Chọn cấp độ chơi' : 'Difficulty'}
            </p>
            <div className="inline-flex p-1 rounded-2xl bg-white/6 border border-white/10 gap-1">
              {(['easy', 'medium', 'hard'] as GameDifficulty[]).map((d) => {
                const active = difficulty === d;
                const tone =
                  d === 'easy'
                    ? 'bg-emerald-400 text-emerald-950'
                    : d === 'medium'
                    ? 'bg-amber-400 text-amber-950'
                    : 'bg-rose-400 text-rose-950';
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      sfx.click(state.profile.soundEnabled);
                      setDifficulty(d);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap ${
                      active ? tone : 'text-slate-300 hover:text-white hover:bg-white/8'
                    }`}
                  >
                    {isVi ? DIFFICULTY_META[d].labelVi : DIFFICULTY_META[d].labelEn}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] font-semibold text-sky-200/85">
              {diffCfg.descVi} ({playWords.length} {isVi ? 'từ' : 'words'})
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                sfx.click(state.profile.soundEnabled);
                setActiveGame(g.id);
              }}
              className={`group text-left glass-panel rounded-2xl p-5 hover:border-amber-400/50 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between min-h-[164px] w-full ${
                idx === 0 || idx === games.length - 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="w-full flex items-start justify-between gap-3">
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 shrink-0 ${g.iconBg}`}
                >
                  {g.icon}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 tabular-nums shrink-0">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isVi ? 'Kỷ lục:' : 'Best:'} {state.bestGameScores[g.id] || 0}</span>
                </span>
              </div>

              <div className="w-full mt-5 space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white group-hover:text-amber-300 transition-colors">
                  {isVi ? g.titleVi : g.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{g.descVi}</p>
              </div>
            </button>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-4 pt-4 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <button
          type="button"
          onClick={() => {
            sfx.click(state.profile.soundEnabled);
            setActiveGame(null);
          }}
          className="glass-pill px-4 py-2 rounded-full text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isVi ? 'Chọn trò khác' : 'All Games'}
        </button>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/6 border border-white/10">
          {(['easy', 'medium', 'hard'] as GameDifficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                sfx.click(state.profile.soundEnabled);
                setDifficulty(d);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-colors ${
                difficulty === d
                  ? d === 'easy'
                    ? 'bg-emerald-400 text-emerald-950'
                    : d === 'medium'
                    ? 'bg-amber-400 text-amber-950'
                    : 'bg-rose-400 text-rose-950'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              {isVi ? DIFFICULTY_META[d].labelVi : DIFFICULTY_META[d].labelEn}
            </button>
          ))}
        </div>
      </div>

      {activeGame === 'whack' && (
        <WhackGame
          key={`whack-${difficulty}`}
          words={playWords}
          difficulty={difficulty}
          soundEnabled={state.profile.soundEnabled}
          audioRate={state.profile.audioRate}
          onFinish={(score, coins) => onFinishGame('whack', score, Math.round(coins * diffCfg.coinMult))}
        />
      )}
      {activeGame === 'spelling' && (
        <SpellingGame
          key={`spelling-${difficulty}`}
          words={playWords}
          difficulty={difficulty}
          soundEnabled={state.profile.soundEnabled}
          audioRate={state.profile.audioRate}
          onFinish={(score, coins) => onFinishGame('spelling', score, Math.round(coins * diffCfg.coinMult))}
        />
      )}
      {activeGame === 'rain' && (
        <WordRainGame
          key={`rain-${difficulty}`}
          words={playWords}
          difficulty={difficulty}
          soundEnabled={state.profile.soundEnabled}
          audioRate={state.profile.audioRate}
          onFinish={(score, coins) => onFinishGame('rain', score, Math.round(coins * diffCfg.coinMult))}
        />
      )}
      {activeGame === 'memory' && (
        <MemoryGame
          key={`memory-${difficulty}`}
          words={playWords}
          difficulty={difficulty}
          soundEnabled={state.profile.soundEnabled}
          audioRate={state.profile.audioRate}
          onFinish={(score, coins) => onFinishGame('memory', score, Math.round(coins * diffCfg.coinMult))}
        />
      )}
      {activeGame === 'wordhunt' && (
        <WordHuntGame
          key={`hunt-${difficulty}`}
          words={playWords}
          soundEnabled={state.profile.soundEnabled}
          audioRate={state.profile.audioRate}
          onFinish={(score, coins) => onFinishGame('wordhunt', score, Math.round(coins * diffCfg.coinMult))}
        />
      )}
      {activeGame === 'crossword' && (
        <CrosswordGame
          key={`cross-${difficulty}`}
          soundEnabled={state.profile.soundEnabled}
          audioRate={state.profile.audioRate}
          onFinish={(score, coins) => onFinishGame('crossword', score, Math.round(coins * diffCfg.coinMult))}
        />
      )}
      {activeGame === 'puzzleflip' && (
        <PuzzleFlipGame
          key={`flip-${difficulty}`}
          words={playWords}
          soundEnabled={state.profile.soundEnabled}
          audioRate={state.profile.audioRate}
          onFinish={(score, coins) => onFinishGame('puzzleflip', score, Math.round(coins * diffCfg.coinMult))}
        />
      )}
    </main>
  );
};

/* ---------------- 1. WHACK-A-WORD ---------------- */
const WhackGame: React.FC<{
  words: VocabItem[];
  difficulty: GameDifficulty;
  soundEnabled: boolean;
  audioRate: number;
  onFinish: (score: number, coins: number) => void;
}> = ({ words, difficulty, soundEnabled, audioRate, onFinish }) => {
  const cfg = DIFFICULTY_META[difficulty];
  const [timeLeft, setTimeLeft] = useState(cfg.whackTime);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [target, setTarget] = useState<VocabItem>(() => words[0]);
  const [choices, setChoices] = useState<VocabItem[]>([]);
  const [done, setDone] = useState(false);
  const [flash, setFlash] = useState<string>('');
  const reportedRef = useRef(false);

  const nextRound = () => {
    const picked = shuffle(words).slice(0, cfg.whackChoices);
    const chosenTarget = picked[Math.floor(Math.random() * picked.length)];
    setTarget(chosenTarget);
    setChoices(picked);
  };

  useEffect(() => {
    nextRound();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (done) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setDone(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [done]);

  useEffect(() => {
    if (done && !reportedRef.current) {
      reportedRef.current = true;
      const coins = Math.max(10, Math.round(score / 4));
      sfx.fanfare(soundEnabled);
      onFinish(score, coins);
    }
  }, [done, score, soundEnabled, onFinish]);

  const handleTap = (item: VocabItem) => {
    if (done) return;
    if (item.id === target.id) {
      sfx.correct(soundEnabled);
      speakWord(item.word, audioRate);
      setScore((s) => s + 10 + combo * 2);
      setCombo((c) => c + 1);
      setFlash('ok');
      setTimeout(() => {
        setFlash('');
        nextRound();
      }, 180);
    } else {
      sfx.wrong(soundEnabled);
      setCombo(0);
      setFlash('bad');
      setTimeout(() => setFlash(''), 200);
    }
  };

  if (done) {
    return (
      <GameOverCard
        title="Hết giờ! Đập Từ Thần Tốc"
        score={score}
        coins={Math.max(10, Math.round(score / 4))}
        onReplay={() => {
          reportedRef.current = false;
          setScore(0);
          setCombo(0);
          setTimeLeft(cfg.whackTime);
          setDone(false);
          nextRound();
        }}
      />
    );
  }

  return (
    <div className="glass-panel rounded-[28px] p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between text-sm font-black">
        <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-200">⭐ {score}</span>
        {combo >= 2 && <span className="text-pink-300 animate-bounce">🔥 Combo x{combo}</span>}
        <span className={`px-3 py-1 rounded-full ${timeLeft < 10 ? 'bg-rose-500 text-white' : 'bg-white/10 text-sky-200'}`}>
          ⏱ {timeLeft}s
        </span>
      </div>

      <div className={`rounded-2xl p-5 text-center border-2 transition-colors ${flash === 'ok' ? 'bg-emerald-500/30 border-emerald-400' : flash === 'bad' ? 'bg-rose-500/30 border-rose-400' : 'bg-white/10 border-white/20'}`}>
        <p className="text-xs font-bold text-purple-200 mb-1">Chạm vào từ tiếng Anh có nghĩa là:</p>
        <p className="font-display text-3xl sm:text-4xl font-extrabold text-amber-300">
          {target.emoji} {target.meaningVi}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {choices.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => handleTap(c)}
            className="btn-3d btn-3d-violet py-5 px-3 rounded-2xl font-display text-lg sm:text-xl font-extrabold cursor-pointer"
          >
            {c.word}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 2. SPELLING BEE ---------------- */
const SpellingGame: React.FC<{
  words: VocabItem[];
  difficulty: GameDifficulty;
  soundEnabled: boolean;
  audioRate: number;
  onFinish: (score: number, coins: number) => void;
}> = ({ words, difficulty, soundEnabled, audioRate, onFinish }) => {
  const cfg = DIFFICULTY_META[difficulty];
  const [deck] = useState<VocabItem[]>(() => shuffle(words).slice(0, cfg.spellCount));
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'ok' | 'bad' | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [done, setDone] = useState(false);

  const current = deck[idx];

  useEffect(() => {
    if (current && !done) {
      speakWord(current.word, Math.max(0.75, audioRate - 0.1));
    }
  }, [idx, current, done, audioRate]);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || feedback) return;
    const ok = input.trim().toLowerCase() === current.word.toLowerCase();
    if (ok) {
      sfx.correct(soundEnabled);
      setScore((s) => s + (hintLevel === 0 ? 15 : 10));
      setFeedback('ok');
    } else {
      sfx.wrong(soundEnabled);
      setFeedback('bad');
    }

    setTimeout(() => {
      setFeedback(null);
      setInput('');
      setHintLevel(0);
      if (idx + 1 >= deck.length) {
        const finalScore = score + (ok ? (hintLevel === 0 ? 15 : 10) : 0);
        setDone(true);
        sfx.fanfare(soundEnabled);
        onFinish(finalScore, Math.max(15, Math.round(finalScore / 3)));
      } else {
        setIdx((i) => i + 1);
      }
    }, 950);
  };

  if (done) {
    return (
      <GameOverCard
        title="Hoàn thành Ong Chính Tả!"
        score={score}
        coins={Math.max(15, Math.round(score / 3))}
        onReplay={() => {
          setIdx(0);
          setScore(0);
          setInput('');
          setDone(false);
        }}
      />
    );
  }

  return (
    <div className="glass-panel rounded-[28px] p-6 space-y-5 text-center">
      <div className="flex justify-between text-sm font-black">
        <span className="text-sky-300">Từ {idx + 1}/{deck.length}</span>
        <span className="text-amber-300">⭐ {score}</span>
      </div>

      <div className="space-y-2">
        <span className="text-5xl block">{current.emoji}</span>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          {current.meaningVi}
        </h2>
        <p className="text-xs text-purple-200 font-semibold italic">
          {current.example.replace(new RegExp(current.word, 'gi'), '_____')}
        </p>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => speakWord(current.word, Math.max(0.75, audioRate - 0.1))}
          className="btn-3d btn-3d-cyan px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
          Nghe phát âm
        </button>
        <button
          type="button"
          onClick={() => setHintLevel((h) => Math.min(2, h + 1))}
          className="px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-xs font-bold cursor-pointer"
        >
          💡 Gợi ý chữ cái
        </button>
      </div>

      {hintLevel > 0 && (
        <p className="font-mono text-lg font-black tracking-widest text-amber-300">
          {current.word
            .split('')
            .map((ch, i) => (i < hintLevel || i === current.word.length - 1 ? ch : '_'))
            .join(' ')}
        </p>
      )}

      <form onSubmit={handleCheck} className="space-y-3 max-w-sm mx-auto">
        <input
          autoFocus
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Gõ từ tiếng Anh..."
          className={`w-full px-4 py-3 rounded-2xl border-2 text-center font-display text-2xl font-extrabold bg-white text-indigo-950 ${
            feedback === 'ok'
              ? 'border-emerald-400 bg-emerald-50'
              : feedback === 'bad'
              ? 'border-rose-400 bg-rose-50'
              : 'border-indigo-300'
          }`}
        />
        {feedback === 'bad' && (
          <p className="text-sm font-extrabold text-rose-300">
            Đáp án đúng: <span className="text-amber-300">{current.word}</span>
          </p>
        )}
        {feedback === 'ok' && <p className="text-sm font-extrabold text-emerald-300">Chính xác! 🎉</p>}
        <button type="submit" className="w-full btn-3d btn-3d-gold py-3 rounded-2xl font-display font-extrabold text-base cursor-pointer">
          Kiểm tra
        </button>
      </form>
    </div>
  );
};

/* ---------------- 3. WORD RAIN ---------------- */
const WordRainGame: React.FC<{
  words: VocabItem[];
  difficulty: GameDifficulty;
  soundEnabled: boolean;
  audioRate: number;
  onFinish: (score: number, coins: number) => void;
}> = ({ words, difficulty, soundEnabled, audioRate, onFinish }) => {
  const cfg = DIFFICULTY_META[difficulty];
  const [roundKey, setRoundKey] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(cfg.rainLives);
  const [done, setDone] = useState(false);
  const reportedRef = useRef(false);

  const round = useMemo(() => {
    const picked = shuffle(words).slice(0, 4);
    const target = picked[Math.floor(Math.random() * picked.length)];
    return { picked, target };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey, words]);

  useEffect(() => {
    if (done) return;
    const timeout = window.setTimeout(() => {
      sfx.wrong(soundEnabled);
      setLives((l) => {
        if (l <= 1) {
          setDone(true);
          return 0;
        }
        setRoundKey((k) => k + 1);
        return l - 1;
      });
    }, Math.max(3000, cfg.rainBaseMs - score * 18));
    return () => clearTimeout(timeout);
  }, [roundKey, done, score, soundEnabled, cfg.rainBaseMs]);

  useEffect(() => {
    if (done && !reportedRef.current) {
      reportedRef.current = true;
      sfx.fanfare(soundEnabled);
      onFinish(score, Math.max(10, Math.round(score / 3)));
    }
  }, [done, score, soundEnabled, onFinish]);

  if (done) {
    return (
      <GameOverCard
        title="Kết thúc Mưa Từ Vựng!"
        score={score}
        coins={Math.max(10, Math.round(score / 3))}
        onReplay={() => {
          reportedRef.current = false;
          setScore(0);
          setLives(cfg.rainLives);
          setDone(false);
          setRoundKey((k) => k + 1);
        }}
      />
    );
  }

  return (
    <div className="glass-panel rounded-[28px] p-5 space-y-4">
      <div className="flex items-center justify-between text-sm font-black">
        <span className="flex items-center gap-1 text-rose-400">
          {Array.from({ length: cfg.rainLives }).map((_, i) => (
            <Heart key={i} className={`w-5 h-5 ${i < lives ? 'fill-rose-500 text-rose-500' : 'text-white/20'}`} />
          ))}
        </span>
        <span className="text-amber-300">⭐ {score}</span>
      </div>

      <div className="rounded-2xl bg-gradient-to-b from-[#0C1445] to-[#1E1B4B] border-2 border-sky-400/40 relative h-[320px] overflow-hidden p-4">
        <div className="text-center relative z-10 bg-black/35 backdrop-blur rounded-full py-1.5 px-4 inline-block left-1/2 -translate-x-1/2 relative border border-white/15">
          <span className="text-xs font-bold text-sky-200 mr-1.5">Bắn trúng:</span>
          <span className="font-display text-lg font-extrabold text-amber-300">
            {round.target.emoji} {round.target.meaningVi}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 absolute inset-x-3 top-14" key={roundKey}>
          {round.picked.map((w, i) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                if (w.id === round.target.id) {
                  sfx.correct(soundEnabled);
                  speakWord(w.word, audioRate);
                  setScore((s) => s + 15);
                  setRoundKey((k) => k + 1);
                } else {
                  sfx.wrong(soundEnabled);
                  setLives((l) => {
                    if (l <= 1) {
                      setDone(true);
                      return 0;
                    }
                    return l - 1;
                  });
                }
              }}
              className="py-2.5 px-1.5 rounded-2xl bg-gradient-to-b from-sky-400 to-blue-600 text-white font-display font-extrabold text-xs sm:text-sm shadow-lg border-2 border-sky-200 cursor-pointer hover:scale-105 truncate"
              style={{
                animation: `rainFall ${Math.max(3.0, cfg.rainBaseMs / 1000 - score * 0.018)}s linear forwards`,
                animationDelay: `${i * 0.12}s`,
              }}
            >
              {w.word}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 4. MEMORY MATCH ---------------- */
const MemoryGame: React.FC<{
  words: VocabItem[];
  difficulty: GameDifficulty;
  soundEnabled: boolean;
  audioRate: number;
  onFinish: (score: number, coins: number) => void;
}> = ({ words, difficulty, soundEnabled, audioRate, onFinish }) => {
  const cfg = DIFFICULTY_META[difficulty];
  const pairCount = cfg.memoryPairs;
  const buildDeck = () => {
    const picked = shuffle(words).slice(0, pairCount);
    const cards = picked.flatMap((w) => [
      { key: `${w.id}-en`, pairId: w.id, text: w.word, isEn: true },
      { key: `${w.id}-vi`, pairId: w.id, text: `${w.emoji} ${w.meaningVi}`, isEn: false },
    ]);
    return shuffle(cards);
  };

  const [cards, setCards] = useState(buildDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [done, setDone] = useState(false);

  const handleFlip = (key: string) => {
    if (flipped.length === 2 || flipped.includes(key)) return;
    const card = cards.find((c) => c.key === key);
    if (!card || matched.includes(card.pairId)) return;

    sfx.flip(soundEnabled);
    if (card.isEn) speakWord(card.text, audioRate);

    const nextFlipped = [...flipped, key];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const c1 = cards.find((c) => c.key === nextFlipped[0])!;
      const c2 = cards.find((c) => c.key === nextFlipped[1])!;
      if (c1.pairId === c2.pairId) {
        sfx.correct(soundEnabled);
        const nextMatched = [...matched, c1.pairId];
        setMatched(nextMatched);
        setFlipped([]);
        if (nextMatched.length === pairCount) {
          const finalScore = Math.max(40, pairCount * 28 - (moves + 1) * 6);
          setDone(true);
          sfx.fanfare(soundEnabled);
          onFinish(finalScore, Math.max(20, Math.round(finalScore / 3)));
        }
      } else {
        setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  if (done) {
    const score = Math.max(40, pairCount * 28 - moves * 6);
    return (
      <GameOverCard
        title="Xuất sắc! Hoàn thành Lật Mảnh Ghép"
        score={score}
        coins={Math.max(20, Math.round(score / 3))}
        onReplay={() => {
          setCards(buildDeck());
          setFlipped([]);
          setMatched([]);
          setMoves(0);
          setDone(false);
        }}
      />
    );
  }

  return (
    <div className="glass-panel rounded-[28px] p-5 space-y-4">
      <div className="flex items-center justify-between text-sm font-black">
        <span className="text-emerald-300">Đã ghép: {matched.length}/{pairCount} cặp</span>
        <span className="text-amber-300">Lượt lật: {moves}</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {cards.map((c) => {
          const isOpen = flipped.includes(c.key) || matched.includes(c.pairId);
          const isMatched = matched.includes(c.pairId);
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => handleFlip(c.key)}
              className={`h-24 rounded-2xl border-2 p-2 font-extrabold text-xs sm:text-sm flex items-center justify-center text-center transition-all cursor-pointer ${
                isMatched
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                  : isOpen
                  ? 'bg-white text-indigo-950 border-sky-400 shadow-lg'
                  : 'bg-gradient-to-br from-violet-600 to-indigo-800 border-white/25 text-white/80 hover:scale-105'
              }`}
            >
              {isOpen ? c.text : '⭐'}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const GameOverCard: React.FC<{ title: string; score: number; coins: number; onReplay: () => void }> = ({
  title,
  score,
  coins,
  onReplay,
}) => (
  <div className="glass-panel rounded-[28px] p-8 text-center space-y-4">
    <span className="text-6xl block">🏆</span>
    <h2 className="font-display text-3xl font-extrabold text-white">{title}</h2>
    <div className="flex justify-center gap-3 text-sm font-black">
      <span className="px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-200">Điểm: {score}</span>
      <span className="px-4 py-1.5 rounded-full bg-emerald-400/20 text-emerald-200">+{coins} Xu</span>
    </div>
    <button
      type="button"
      onClick={onReplay}
      className="btn-3d btn-3d-gold px-6 py-3 rounded-full font-display font-extrabold inline-flex items-center gap-2 cursor-pointer"
    >
      <RotateCcw className="w-4 h-4" />
      Chơi lại
    </button>
  </div>
);
