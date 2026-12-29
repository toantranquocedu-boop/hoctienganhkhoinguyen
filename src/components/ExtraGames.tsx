import React, { useMemo, useState } from 'react';
import { Check, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import type { VocabItem } from '../types';
import { sfx, speakWord } from '../utils/audio';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/* ---------------- 5. WORD HUNT (8x8 GRID) ---------------- */
export const WordHuntGame: React.FC<{
  words: VocabItem[];
  soundEnabled: boolean;
  audioRate: number;
  onFinish: (score: number, coins: number) => void;
}> = ({ words, soundEnabled, audioRate, onFinish }) => {
  const [seed, setSeed] = useState(0);

  const puzzle = useMemo(() => {
    const pool = shuffle(words.filter((w) => /^[a-zA-Z]{4,7}$/.test(w.word))).slice(0, 5);
    const size = 8;
    const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
    const placed: { item: VocabItem; cells: string[] }[] = [];

    for (const item of pool) {
      const upper = item.word.toUpperCase();
      let ok = false;
      for (let attempt = 0; attempt < 40 && !ok; attempt++) {
        const horiz = Math.random() > 0.45;
        const r = horiz
          ? Math.floor(Math.random() * size)
          : Math.floor(Math.random() * (size - upper.length + 1));
        const c = horiz
          ? Math.floor(Math.random() * (size - upper.length + 1))
          : Math.floor(Math.random() * size);

        let fits = true;
        const coords: [number, number][] = [];
        for (let k = 0; k < upper.length; k++) {
          const rr = horiz ? r : r + k;
          const cc = horiz ? c + k : c;
          if (grid[rr][cc] && grid[rr][cc] !== upper[k]) {
            fits = false;
            break;
          }
          coords.push([rr, cc]);
        }
        if (fits) {
          coords.forEach(([rr, cc], k) => (grid[rr][cc] = upper[k]));
          placed.push({ item, cells: coords.map(([rr, cc]) => `${rr}-${cc}`) });
          ok = true;
        }
      }
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!grid[r][c]) grid[r][c] = LETTERS[Math.floor(Math.random() * LETTERS.length)];
      }
    }

    return { grid, placed, size };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, seed]);

  const [selectedCells, setSelectedCells] = useState<string[]>([]);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const foundCellSet = useMemo(() => {
    const s = new Set<string>();
    for (const p of puzzle.placed) {
      if (foundIds.includes(p.item.id)) p.cells.forEach((c) => s.add(c));
    }
    return s;
  }, [puzzle.placed, foundIds]);

  const handleCellClick = (r: number, c: number) => {
    if (done) return;
    const key = `${r}-${c}`;
    sfx.click(soundEnabled);
    const next = selectedCells.includes(key)
      ? selectedCells.filter((k) => k !== key)
      : [...selectedCells, key];

    setSelectedCells(next);

    // Check if selected cells match any unfound word exactly
    const sortedNext = [...next].sort().join('|');
    const hit = puzzle.placed.find(
      (p) => !foundIds.includes(p.item.id) && [...p.cells].sort().join('|') === sortedNext
    );

    if (hit) {
      sfx.correct(soundEnabled);
      speakWord(hit.item.word, audioRate);
      const nextFound = [...foundIds, hit.item.id];
      setFoundIds(nextFound);
      setSelectedCells([]);
      if (nextFound.length === puzzle.placed.length) {
        setDone(true);
        sfx.fanfare(soundEnabled);
        const score = nextFound.length * 30;
        onFinish(score, Math.max(25, nextFound.length * 8));
      }
    }
  };

  if (done) {
    return (
      <div className="glass-panel rounded-[28px] p-8 text-center space-y-4">
        <span className="text-6xl block">🔎</span>
        <h2 className="font-display text-3xl font-extrabold text-white">Tìm thấy hết từ rồi!</h2>
        <p className="text-amber-300 font-black">+{puzzle.placed.length * 30} điểm • +{Math.max(25, puzzle.placed.length * 8)} Xu</p>
        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setSelectedCells([]);
            setFoundIds([]);
            setDone(false);
          }}
          className="btn-3d btn-3d-gold px-6 py-3 rounded-full font-display font-extrabold inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Chơi ván mới
        </button>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-[28px] p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-black">
        <span className="text-sky-300">Chạm từng chữ cái của từ ẩn (ngang hoặc dọc)!</span>
        <span className="text-amber-300">Tìm được: {foundIds.length}/{puzzle.placed.length}</span>
      </div>

      {/* Clue pills */}
      <div className="flex flex-wrap gap-2">
        {puzzle.placed.map((p) => {
          const isFound = foundIds.includes(p.item.id);
          return (
            <button
              key={p.item.id}
              type="button"
              onClick={() => speakWord(p.item.word, audioRate)}
              className={`px-3 py-1 rounded-full text-xs font-extrabold border flex items-center gap-1 cursor-pointer ${
                isFound
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 line-through'
                  : 'bg-white/10 border-white/20 text-white'
              }`}
            >
              {isFound ? <Check className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-sky-300" />}
              <span>{p.item.emoji} {p.item.meaningVi}</span>
              <span className="text-[10px] opacity-75">({p.item.word.length})</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-8 gap-1.5 max-w-md mx-auto">
        {puzzle.grid.map((row, r) =>
          row.map((ch, c) => {
            const key = `${r}-${c}`;
            const isSel = selectedCells.includes(key);
            const isFound = foundCellSet.has(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleCellClick(r, c)}
                className={`aspect-square rounded-xl font-display text-base sm:text-lg font-extrabold flex items-center justify-center border-2 transition-all cursor-pointer ${
                  isFound
                    ? 'bg-emerald-400 border-emerald-200 text-emerald-950'
                    : isSel
                    ? 'bg-amber-400 border-white text-amber-950 scale-105 shadow'
                    : 'bg-white/12 border-white/15 text-white hover:bg-white/25'
                }`}
              >
                {ch}
              </button>
            );
          })
        )}
      </div>

      {selectedCells.length > 0 && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setSelectedCells([])}
            className="text-xs font-bold text-purple-200 hover:text-white underline cursor-pointer"
          >
            Bỏ chọn ({selectedCells.length} ô)
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 6. CROSSWORD MINI ---------------- */
const CROSSWORD_SETS = [
  {
    title: 'Bộ Ô Chữ Vũ Trụ & Trường Học',
    items: [
      { id: 'c1', dir: 'Hàng ngang', clue: '🔭 Dụng cụ nhìn sao và hành tinh (9 chữ cái)', answer: 'TELESCOPE', example: 'Look at Mars with a ___.' },
      { id: 'c2', dir: 'Hàng ngang', clue: '🚀 Người bay vào vũ trụ (9 chữ cái)', answer: 'ASTRONAUT', example: 'The ___ walked on the Moon.' },
      { id: 'c3', dir: 'Hàng ngang', clue: '🗓️ Lịch học từng môn mỗi ngày (9 chữ cái)', answer: 'TIMETABLE', example: 'Check your school ___.' },
      { id: 'c4', dir: 'Hàng ngang', clue: '✂️ Đồ dùng cắt giấy (luôn số nhiều, 8 chữ)', answer: 'SCISSORS', example: 'Cut the card with sharp ___.' },
      { id: 'c5', dir: 'Hàng ngang', clue: '🍯 Thức ăn ngọt màu vàng do ong làm (5 chữ)', answer: 'HONEY', example: 'Sweet golden ___ on toast.' },
    ],
  },
  {
    title: 'Bộ Ô Chữ Du Lịch & Thiên Nhiên',
    items: [
      { id: 'd1', dir: 'Hàng ngang', clue: '🛂 Giấy tờ cần ở sân bay quốc tế (8 chữ)', answer: 'PASSPORT', example: 'Show your ___ before flying.' },
      { id: 'd2', dir: 'Hàng ngang', clue: '🧭 Dụng cụ chỉ hướng Bắc (7 chữ)', answer: 'COMPASS', example: 'Use a ___ in the forest.' },
      { id: 'd3', dir: 'Hàng ngang', clue: '🌋 Ngọn núi phun lửa và khói nóng (7 chữ)', answer: 'VOLCANO', example: 'Smoke came from the ___.' },
      { id: 'd4', dir: 'Hàng ngang', clue: '🦢 Chim trắng cổ dài bơi trên hồ (4 chữ)', answer: 'SWAN', example: 'A white ___ swam on the lake.' },
      { id: 'd5', dir: 'Hàng ngang', clue: '💌 Gửi cho ông bà khi đi biển (8 chữ)', answer: 'POSTCARD', example: 'Write a holiday ___.' },
    ],
  },
];

export const CrosswordGame: React.FC<{
  soundEnabled: boolean;
  audioRate: number;
  onFinish: (score: number, coins: number) => void;
}> = ({ soundEnabled, audioRate, onFinish }) => {
  const [setIdx, setSetIdx] = useState(0);
  const currentSet = CROSSWORD_SETS[setIdx % CROSSWORD_SETS.length];
  const [vals, setVals] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const correctCount = currentSet.items.filter(
    (it) => (vals[it.id] || '').trim().toUpperCase() === it.answer
  ).length;

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === currentSet.items.length) {
      sfx.fanfare(soundEnabled);
      onFinish(150, 40);
    } else {
      sfx.click(soundEnabled);
    }
  };

  return (
    <div className="glass-panel rounded-[28px] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
          ✏️ {currentSet.title}
        </h2>
        <button
          type="button"
          onClick={() => {
            setSetIdx((i) => i + 1);
            setVals({});
            setChecked(false);
          }}
          className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-extrabold cursor-pointer"
        >
          Đổi bộ câu đố
        </button>
      </div>

      <div className="space-y-3">
        {currentSet.items.map((it) => {
          const val = (vals[it.id] || '').toUpperCase();
          const isOk = val === it.answer;
          return (
            <div key={it.id} className="rounded-2xl bg-white/8 border border-white/15 p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-extrabold text-amber-200">{it.clue}</p>
                <button
                  type="button"
                  onClick={() => speakWord(it.answer.toLowerCase(), Math.max(0.78, audioRate - 0.1))}
                  className="text-xs font-bold text-sky-300 flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe gợi ý
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: it.answer.length }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-7 h-8 sm:w-8 sm:h-9 rounded-lg font-display text-base font-extrabold flex items-center justify-center border-2 ${
                      checked && isOk
                        ? 'bg-emerald-400 text-emerald-950 border-emerald-200'
                        : checked && !isOk
                        ? 'bg-rose-400/25 text-white border-rose-400'
                        : 'bg-white text-indigo-950 border-indigo-200'
                    }`}
                  >
                    {val[i] || (i === 0 ? <span className="opacity-25">{it.answer[0]}</span> : '')}
                  </span>
                ))}
              </div>
              <input
                type="text"
                maxLength={it.answer.length}
                value={vals[it.id] || ''}
                onChange={(e) => {
                  setChecked(false);
                  setVals((prev) => ({ ...prev, [it.id]: e.target.value }));
                }}
                placeholder={it.example}
                className="w-full px-3 py-1.5 rounded-xl bg-white text-indigo-950 text-xs sm:text-sm font-extrabold uppercase tracking-wider"
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <span className="text-sm font-black text-emerald-300">
          {checked ? `Đúng: ${correctCount}/${currentSet.items.length}` : 'Điền đủ ô chữ rồi bấm Kiểm tra!'}
        </span>
        <button
          type="button"
          onClick={handleCheck}
          className="btn-3d btn-3d-gold px-6 py-2.5 rounded-full font-display font-extrabold text-sm cursor-pointer"
        >
          Kiểm tra ô chữ
        </button>
      </div>
    </div>
  );
};

/* ---------------- 7. PUZZLE FLIP (MYSTERY REVEAL) ---------------- */
export const PuzzleFlipGame: React.FC<{
  words: VocabItem[];
  soundEnabled: boolean;
  audioRate: number;
  onFinish: (score: number, coins: number) => void;
}> = ({ words, soundEnabled, audioRate, onFinish }) => {
  const [round, setRound] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [score, setScore] = useState(0);
  const [pickedWrong, setPickedWrong] = useState<string[]>([]);
  const [won, setWon] = useState(false);

  const current = useMemo(() => {
    const picked = shuffle(words).slice(0, 4);
    const target = picked[0];
    return { target, options: shuffle(picked) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, round]);

  const handleGuess = (id: string) => {
    if (won) return;
    if (id === current.target.id) {
      sfx.correct(soundEnabled);
      speakWord(current.target.word, audioRate);
      const pts = Math.max(15, 45 - revealedCount * 5);
      setScore((s) => s + pts);
      setWon(true);
      onFinish(score + pts, Math.max(15, Math.round(pts / 2)));
    } else {
      sfx.wrong(soundEnabled);
      setPickedWrong((p) => [...p, id]);
      setRevealedCount((r) => Math.min(8, r + 2));
    }
  };

  return (
    <div className="glass-panel rounded-[28px] p-5 sm:p-6 space-y-5 text-center">
      <div className="flex items-center justify-between text-sm font-black">
        <span className="text-sky-300 flex items-center gap-1">
          <Sparkles className="w-4 h-4 text-amber-300" /> Lật mảnh ghép bí ẩn
        </span>
        <span className="text-amber-300">Điểm: {score}</span>
      </div>

      {/* Mystery 3x3 Grid hiding huge emoji */}
      <div className="relative w-52 h-52 mx-auto rounded-3xl overflow-hidden border-4 border-amber-300/70 bg-gradient-to-br from-sky-200 to-indigo-200 flex items-center justify-center shadow-xl">
        <span className="text-[104px] select-none">{current.target.emoji}</span>
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }).map((_, idx) => {
            const isOpen = won || idx < revealedCount;
            return (
              <button
                key={idx}
                type="button"
                disabled={isOpen}
                onClick={() => {
                  sfx.flip(soundEnabled);
                  setRevealedCount((r) => Math.min(9, r + 1));
                }}
                className={`border border-white/25 transition-all duration-300 ${
                  isOpen
                    ? 'opacity-0 pointer-events-none scale-75'
                    : 'bg-gradient-to-br from-violet-600 to-indigo-800 hover:brightness-125 cursor-pointer flex items-center justify-center text-white font-display font-extrabold'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-xs sm:text-sm font-bold text-purple-100">
        Gợi ý: <span className="text-amber-300">{current.target.pos}</span> • “{current.target.example.replace(new RegExp(current.target.word, 'gi'), '_____')}”
      </p>

      {won ? (
        <div className="space-y-3">
          <p className="font-display text-2xl font-extrabold text-emerald-300">
            Chính xác! {current.target.word} = {current.target.meaningVi} 🎉
          </p>
          <button
            type="button"
            onClick={() => {
              setRound((r) => r + 1);
              setRevealedCount(0);
              setPickedWrong([]);
              setWon(false);
            }}
            className="btn-3d btn-3d-gold px-6 py-2.5 rounded-full font-display font-extrabold cursor-pointer"
          >
            Hình tiếp theo →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {current.options.map((opt) => {
            const bad = pickedWrong.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                disabled={bad}
                onClick={() => handleGuess(opt.id)}
                className={`py-3 rounded-2xl font-display text-base font-extrabold border-2 transition-all ${
                  bad
                    ? 'bg-rose-500/20 border-rose-400/40 text-rose-200/60 line-through cursor-not-allowed'
                    : 'btn-3d btn-3d-violet border-white/20 cursor-pointer'
                }`}
              >
                {opt.word}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
