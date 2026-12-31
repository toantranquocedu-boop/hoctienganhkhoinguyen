import React, { useState } from 'react';
import {
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Snail,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ADVANCED_LINKING_QUIZ_EXERCISES,
  ADVANCED_STRESS_QUIZ_EXERCISES,
  ENDINGS_QUIZ_EXERCISES,
  INTONATION_QUIZ_EXERCISES,
  IPA_MATCH_EXERCISES,
  LINKING_QUIZ_EXERCISES,
  ODD_ONE_OUT_EXERCISES,
  SENTENCE_STRESS_QUIZ_EXERCISES,
  SILENT_QUIZ_EXERCISES,
  STRESS_QUIZ_EXERCISES,
} from '../data/pronunciationExercises';
import {
  getEndingsHint,
  getIntonationHint,
  getIpaMatchHint,
  getLinkingHint,
  getOddOneOutHint,
  getSentenceStressHint,
  getSilentHint,
  getStressHint,
} from '../utils/pronunciationHints';
import { sfx } from '../utils/audio';

type ExerciseMode =
  | 'odd'
  | 'stress'
  | 'silent'
  | 'ipa-match'
  | 'linking'
  | 'intonation'
  | 'endings'
  | 'sentence-stress'
  | 'stress-adv'
  | 'linking-adv';

const CONTOUR_META: Record<
  'rise' | 'fall' | 'rise-fall' | 'fall-rise',
  { labelVi: string; arrow: string; path: string }
> = {
  rise: { labelVi: 'Lên giọng (↗)', arrow: '↗', path: 'M6 26 Q34 24 58 6' },
  fall: { labelVi: 'Xuống giọng (↘)', arrow: '↘', path: 'M6 8 Q34 10 58 26' },
  'rise-fall': { labelVi: 'Lên rồi xuống (↗↘)', arrow: '↗↘', path: 'M4 24 Q22 4 36 14 Q48 24 60 26' },
  'fall-rise': { labelVi: 'Xuống rồi lên (↘↗)', arrow: '↘↗', path: 'M4 10 Q24 28 38 22 Q50 16 60 8' },
};

interface PronunciationExercisesProps {
  isVi: boolean;
  soundOn: boolean;
  play: (text: string, customRate?: number) => void;
}

export const PronunciationExercises: React.FC<PronunciationExercisesProps> = ({
  isVi,
  soundOn,
  play,
}) => {
  const [mode, setMode] = useState<ExerciseMode>('odd');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0 });

  const switchMode = (next: ExerciseMode) => {
    sfx.click(soundOn);
    setMode(next);
    setIdx(0);
    setPicked(null);
    setShowHint(false);
  };

  const resetProgress = () => {
    sfx.click(soundOn);
    setIdx(0);
    setPicked(null);
    setShowHint(false);
    setStats({ correct: 0, total: 0, streak: 0 });
  };

  const recordResult = (isCorrect: boolean) => {
    if (isCorrect) {
      sfx.correct(soundOn);
      setStats((s) => ({ correct: s.correct + 1, total: s.total + 1, streak: s.streak + 1 }));
    } else {
      sfx.wrong(soundOn);
      setStats((s) => ({ correct: s.correct, total: s.total + 1, streak: 0 }));
    }
  };

  const nextQuestion = (len: number) => {
    sfx.click(soundOn);
    setPicked(null);
    setShowHint(false);
    setIdx((i) => (i + 1) % len);
  };

  const renderHintBar = (hintVi: string, slowText: string, slowLabelVi = 'Nghe chậm 0.7×') => (
    <div className="space-y-2.5 text-left">
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
        <button
          type="button"
          onClick={() => {
            sfx.click(soundOn);
            setShowHint((prev) => !prev);
          }}
          aria-expanded={showHint}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors border ${
            showHint
              ? 'bg-amber-400/20 border-amber-300/60 text-amber-200'
              : 'bg-white/6 hover:bg-white/12 border-white/12 text-amber-200'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" />
          <span>
            {showHint
              ? isVi
                ? 'Ẩn gợi ý'
                : 'Hide hint'
              : isVi
              ? 'Xem gợi ý'
              : 'Show hint'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            sfx.click(soundOn);
            play(slowText, 0.7);
          }}
          className="px-3.5 py-2 rounded-xl bg-sky-500/12 hover:bg-sky-500/20 border border-sky-400/30 text-sky-200 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <Snail className="w-3.5 h-3.5" />
          <span>{isVi ? slowLabelVi : 'Slow 0.7×'}</span>
        </button>
      </div>

      {showHint && (
        <div className="rounded-2xl bg-amber-400/10 border border-amber-300/35 px-4 py-3 flex items-start gap-2.5">
          <Lightbulb className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-semibold text-amber-50 leading-relaxed">
            <span className="text-amber-300 font-extrabold mr-1">
              {isVi ? 'Gợi ý:' : 'Hint:'}
            </span>
            {hintVi}
          </p>
        </div>
      )}
    </div>
  );

  const modeTabs: {
    id: ExerciseMode;
    labelVi: string;
    labelEn: string;
    count: number;
    advanced?: boolean;
  }[] = [
    { id: 'odd', labelVi: 'Tìm từ khác âm', labelEn: 'Odd One Out', count: ODD_ONE_OUT_EXERCISES.length },
    { id: 'stress', labelVi: 'Chọn Trọng âm', labelEn: 'Word Stress', count: STRESS_QUIZ_EXERCISES.length },
    { id: 'silent', labelVi: 'Săn Âm câm', labelEn: 'Silent Letters', count: SILENT_QUIZ_EXERCISES.length },
    { id: 'ipa-match', labelVi: 'Nghe & Ghép IPA', labelEn: 'IPA Match', count: IPA_MATCH_EXERCISES.length },
    { id: 'linking', labelVi: 'Nối âm & Nuốt âm', labelEn: 'Linking', count: LINKING_QUIZ_EXERCISES.length },
    { id: 'intonation', labelVi: 'Ngữ điệu câu', labelEn: 'Intonation', count: INTONATION_QUIZ_EXERCISES.length },
    { id: 'endings', labelVi: 'Đuôi -ed / -s', labelEn: '-ed / -s Endings', count: ENDINGS_QUIZ_EXERCISES.length },
    { id: 'sentence-stress', labelVi: 'Trọng âm câu', labelEn: 'Sentence Stress', count: SENTENCE_STRESS_QUIZ_EXERCISES.length },
    {
      id: 'stress-adv',
      labelVi: 'Trọng âm nâng cao',
      labelEn: 'Flyers Stress+',
      count: ADVANCED_STRESS_QUIZ_EXERCISES.length,
      advanced: true,
    },
    {
      id: 'linking-adv',
      labelVi: 'Nối âm nâng cao',
      labelEn: 'Flyers Linking+',
      count: ADVANCED_LINKING_QUIZ_EXERCISES.length,
      advanced: true,
    },
  ];

  const totalCount = modeTabs.reduce((s, t) => s + t.count, 0);
  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  return (
    <section className="space-y-5">
      {/* Header & Scoreboard */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-300" />
            {isVi
              ? `Ngân Hàng Bài Tập Phát Âm (${totalCount} câu)`
              : `Pronunciation Exercise Lab (${totalCount} items)`}
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            {isVi
              ? '10 dạng bài luyện tai chuẩn Cambridge A2 Flyers (RP): 8 dạng nền tảng + 2 dạng nâng cao về trọng âm từ đa âm tiết và nối âm thực tế.'
              : '10 interactive Cambridge A2 Flyers RP drills: 8 core modes plus 2 advanced modules for multi-syllable word stress and connected speech.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 text-xs font-extrabold tabular-nums">
          <div className="px-3.5 py-2 rounded-xl bg-white/6 border border-white/10 text-emerald-300">
            {isVi ? 'Đúng:' : 'Score:'} {stats.correct}/{stats.total} ({accuracy}%)
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white/6 border border-white/10 text-amber-300">
            {isVi ? 'Chuỗi:' : 'Streak:'} {stats.streak}
          </div>
          <button
            type="button"
            onClick={resetProgress}
            className="p-2 rounded-xl bg-white/6 hover:bg-white/14 border border-white/10 text-slate-300 cursor-pointer"
            title={isVi ? 'Làm lại từ đầu' : 'Reset'}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
        {modeTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchMode(t.id)}
            className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition-colors text-center border ${
              mode === t.id
                ? 'bg-amber-400 text-amber-950 border-amber-300 shadow'
                : t.advanced
                ? 'bg-sky-500/12 border-sky-400/35 text-sky-100 hover:bg-sky-500/20'
                : 'bg-white/6 border-white/10 text-slate-200 hover:bg-white/12'
            }`}
          >
            <span>
              {t.advanced ? '★ ' : ''}
              {isVi ? t.labelVi : t.labelEn} ({t.count})
            </span>
          </button>
        ))}
      </div>

      {/* 1. ODD ONE OUT */}
      {mode === 'odd' && (() => {
        const q = ODD_ONE_OUT_EXERCISES[idx % ODD_ONE_OUT_EXERCISES.length];
        const answered = picked !== null;
        return (
          <div className="glass-panel rounded-[28px] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi ? `Câu ${idx + 1}/${ODD_ONE_OUT_EXERCISES.length}` : `Q ${idx + 1}/${ODD_ONE_OUT_EXERCISES.length}`} · {q.targetFocusVi}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chọn từ có phần gạch chân phát âm KHÁC 3 từ còn lại' : 'Pick the word with a different sound'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {q.words.map((w, i) => {
                const isAnswer = i === q.answerIndex;
                const isPicked = picked === i;
                const letter = String.fromCharCode(65 + i);
                return (
                  <div
                    key={w.word}
                    className={`rounded-2xl p-4 border-2 transition-all flex flex-col justify-between gap-3 ${
                      !answered
                        ? 'bg-white/[0.04] border-white/12 hover:border-amber-300/60'
                        : isAnswer
                        ? 'bg-emerald-500/18 border-emerald-400'
                        : isPicked
                        ? 'bg-rose-500/18 border-rose-400'
                        : 'bg-white/[0.02] border-white/10 opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-300">{letter}</span>
                      <button
                        type="button"
                        onClick={() => play(w.word)}
                        className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-sky-200 flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> {isVi ? 'Nghe' : 'Play'}
                      </button>
                    </div>
                    <button
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPicked(i);
                        recordResult(i === q.answerIndex);
                      }}
                      className="text-left py-2 cursor-pointer disabled:cursor-default"
                    >
                      <p className="font-display text-2xl font-extrabold text-white">{w.word}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {isVi ? 'Phần xét:' : 'Focus:'} <span className="underline decoration-amber-400 decoration-2 font-bold text-amber-200">{w.highlight}</span>
                      </p>
                      {answered && (
                        <p className="text-xs font-bold text-sky-200 mt-1.5">
                          {w.ipa} → <span className="text-amber-300">{w.sound}</span>
                        </p>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {!answered &&
              renderHintBar(
                getOddOneOutHint(q),
                q.words.map((w) => w.word).join(', '),
                'Nghe chậm cả 4 từ (0.7×)'
              )}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  {picked === q.answerIndex ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm font-semibold text-slate-100 leading-relaxed">{q.explanationVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(ODD_ONE_OUT_EXERCISES.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* 2 & 9. WORD STRESS QUIZ (CORE + FLYERS ADVANCED) */}
      {(mode === 'stress' || mode === 'stress-adv') && (() => {
        const isAdv = mode === 'stress-adv';
        const pool = isAdv ? ADVANCED_STRESS_QUIZ_EXERCISES : STRESS_QUIZ_EXERCISES;
        const q = pool[idx % pool.length];
        const answered = picked !== null;
        return (
          <div className="glass-panel rounded-[28px] p-6 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi ? `Câu ${idx + 1}/${pool.length}` : `Q ${idx + 1}/${pool.length}`}
                {isAdv ? (isVi ? ' · Flyers Nâng cao' : ' · Flyers Advanced') : ''}
                {q.ruleTagVi ? ` · ${q.ruleTagVi}` : ''}
              </span>
              <span className="text-slate-400">
                {isVi
                  ? isAdv
                    ? 'Nghe từ đa âm tiết chuẩn Flyers và chọn âm tiết có TRỌNG ÂM CHÍNH'
                    : 'Nghe và chạm vào âm tiết được NHẤN TRỌNG ÂM'
                  : 'Tap the primary stressed syllable'}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">{q.word}</h3>
              <p className="text-sm text-amber-200 font-semibold">{q.meaningVi}</p>
              <button
                type="button"
                onClick={() => play(q.word, isAdv ? 0.86 : 0.84)}
                className="mx-auto btn-3d btn-3d-cyan px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Nghe từ (en-GB)' : 'Listen (en-GB)'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {q.syllables.map((syl, i) => {
                const isAnswer = i === q.stressedIndex;
                const isPicked = picked === i;
                return (
                  <button
                    key={`${q.id}-${i}`}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(i);
                      recordResult(i === q.stressedIndex);
                    }}
                    className={`min-w-[78px] px-5 py-4 rounded-2xl border-2 font-display text-xl sm:text-2xl font-extrabold transition-all cursor-pointer disabled:cursor-default ${
                      !answered
                        ? 'bg-white/6 border-white/15 text-white hover:border-amber-300 hover:-translate-y-0.5'
                        : isAnswer
                        ? 'bg-emerald-500/22 border-emerald-400 text-emerald-100 scale-105'
                        : isPicked
                        ? 'bg-rose-500/22 border-rose-400 text-rose-100'
                        : 'bg-white/[0.02] border-white/10 text-slate-400'
                    }`}
                  >
                    {answered && isAnswer ? syl.toUpperCase() : syl}
                    <span className="block text-[10px] font-bold opacity-70 mt-1">
                      {isVi ? `Âm ${i + 1}` : `Syl ${i + 1}`}
                    </span>
                  </button>
                );
              })}
            </div>

            {!answered && renderHintBar(getStressHint(q), q.word)}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1">
                  <p className="text-sm font-extrabold text-white">
                    {picked === q.stressedIndex ? '✅ Chính xác!' : '❌ Chưa đúng rồi!'}{' '}
                    <span className="text-sky-300 ml-1">{q.ipa}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200">{q.tipVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(pool.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* 3. SILENT LETTER HUNT */}
      {mode === 'silent' && (() => {
        const q = SILENT_QUIZ_EXERCISES[idx % SILENT_QUIZ_EXERCISES.length];
        const answered = picked !== null;
        return (
          <div className="glass-panel rounded-[28px] p-6 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi ? `Câu ${idx + 1}/${SILENT_QUIZ_EXERCISES.length}` : `Q ${idx + 1}/${SILENT_QUIZ_EXERCISES.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chữ cái nào KHÔNG ĐƯỢC PHÁT ÂM (âm câm)?' : 'Which letter is silent?'}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide">
                {q.word}
              </h3>
              <p className="text-sm text-amber-200 font-semibold">{q.meaningVi}</p>
              <button
                type="button"
                onClick={() => play(q.word, 0.85)}
                className="mx-auto btn-3d btn-3d-cyan px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Nghe kỹ cách đọc' : 'Listen carefully'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {q.options.map((ch) => {
                const isAnswer = ch === q.silentLetter;
                const isPicked = picked === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(ch);
                      recordResult(ch === q.silentLetter);
                    }}
                    className={`w-16 h-16 rounded-2xl border-2 font-display text-3xl font-extrabold uppercase transition-all cursor-pointer disabled:cursor-default ${
                      !answered
                        ? 'bg-white/6 border-white/15 text-white hover:border-amber-300'
                        : isAnswer
                        ? 'bg-emerald-500/22 border-emerald-400 text-emerald-100'
                        : isPicked
                        ? 'bg-rose-500/22 border-rose-400 text-rose-100'
                        : 'bg-white/[0.02] border-white/10 text-slate-400'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>

            {!answered && renderHintBar(getSilentHint(q), q.word)}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1">
                  <p className="text-sm font-extrabold text-white">
                    {picked === q.silentLetter ? '✅ Tuyệt vời!' : `❌ Âm câm là chữ “${q.silentLetter}”`}{' '}
                    <span className="text-sky-300 ml-1">{q.ipa}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200">{q.tipVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(SILENT_QUIZ_EXERCISES.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* 4. LISTEN & MATCH IPA */}
      {mode === 'ipa-match' && (() => {
        const q = IPA_MATCH_EXERCISES[idx % IPA_MATCH_EXERCISES.length];
        const answered = picked !== null;
        return (
          <div className="glass-panel rounded-[28px] p-6 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi ? `Câu ${idx + 1}/${IPA_MATCH_EXERCISES.length}` : `Q ${idx + 1}/${IPA_MATCH_EXERCISES.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chọn phiên âm Anh-Anh (RP) đúng của từ' : 'Choose the correct RP IPA transcription'}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-4xl font-extrabold text-white">{q.word}</h3>
              <p className="text-sm text-amber-200 font-semibold">{q.meaningVi}</p>
              <button
                type="button"
                onClick={() => play(q.word, 0.85)}
                className="mx-auto btn-3d btn-3d-cyan px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Nghe phát âm (en-GB)' : 'Play audio (en-GB)'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
              {q.options.map((ipa) => {
                const isAnswer = ipa === q.correctIpa;
                const isPicked = picked === ipa;
                return (
                  <button
                    key={ipa}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(ipa);
                      recordResult(ipa === q.correctIpa);
                    }}
                    className={`py-4 px-5 rounded-2xl border-2 font-mono text-lg sm:text-xl font-bold transition-all cursor-pointer disabled:cursor-default ${
                      !answered
                        ? 'bg-white/6 border-white/15 text-sky-200 hover:border-amber-300'
                        : isAnswer
                        ? 'bg-emerald-500/22 border-emerald-400 text-emerald-100'
                        : isPicked
                        ? 'bg-rose-500/22 border-rose-400 text-rose-100'
                        : 'bg-white/[0.02] border-white/10 text-slate-400'
                    }`}
                  >
                    {ipa}
                  </button>
                );
              })}
            </div>

            {!answered && renderHintBar(getIpaMatchHint(q), q.word)}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {picked === q.correctIpa ? 'Chính xác!' : `Đáp án đúng: ${q.correctIpa}`}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200">{q.tipVi}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(IPA_MATCH_EXERCISES.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* MODE 5 & 10: CONNECTED SPEECH / LINKING (CORE + FLYERS ADVANCED) */}
      {(mode === 'linking' || mode === 'linking-adv') && (() => {
        const isAdv = mode === 'linking-adv';
        const pool = isAdv ? ADVANCED_LINKING_QUIZ_EXERCISES : LINKING_QUIZ_EXERCISES;
        const q = pool[idx % pool.length];
        const answered = picked !== null;
        return (
          <div className="glass-panel rounded-3xl p-5 sm:p-7 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi
                  ? `Câu ${idx + 1}/${pool.length}${isAdv ? ' · Flyers Nâng cao' : ''}${
                      !isAdv || answered ? ` · ${q.phenomenonVi}` : ''
                    }`
                  : `Q ${idx + 1}/${pool.length}${isAdv ? ' · Flyers Advanced' : ''}`}
              </span>
              <span className="text-slate-400">
                {isVi
                  ? isAdv
                    ? 'Nghe cụm câu thực tế và chọn quy tắc nối / nuốt / đồng hóa âm nâng cao'
                    : 'Nghe cụm từ tự nhiên rồi chọn cách nối/biến âm đúng'
                  : 'Pick the natural linking rule'}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">“{q.phrase}”</h3>
              <p className="text-sm text-amber-200 font-semibold">
                {q.meaningVi}
                {(!isAdv || answered) && (
                  <>
                    {' · '}
                    <span className="font-mono text-sky-300">{q.ipa}</span>
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => play(q.phrase, isAdv ? 0.92 : 0.88)}
                className="mx-auto btn-3d btn-3d-cyan px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Nghe cách nối âm (en-GB)' : 'Listen (en-GB)'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 max-w-xl mx-auto">
              {q.options.map((opt) => {
                const isAnswer = opt === q.correctAnswer;
                const isPicked = picked === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(opt);
                      recordResult(opt === q.correctAnswer);
                    }}
                    className={`py-3.5 px-5 rounded-2xl border-2 text-sm sm:text-base font-extrabold transition-all cursor-pointer disabled:cursor-default ${
                      !answered
                        ? 'bg-white/6 border-white/15 text-slate-100 hover:border-amber-300'
                        : isAnswer
                        ? 'bg-emerald-500/22 border-emerald-400 text-emerald-100'
                        : isPicked
                        ? 'bg-rose-500/22 border-rose-400 text-rose-100'
                        : 'bg-white/[0.02] border-white/10 text-slate-400'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {!answered && renderHintBar(getLinkingHint(q), q.phrase)}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {picked === q.correctAnswer ? 'Chính xác!' : `Đáp án đúng: ${q.correctAnswer}`} — đọc liền: <span className="text-amber-300">{q.spokenHint}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200">{q.tipVi}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(pool.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* MODE 6: INTONATION CONTOURS */}
      {mode === 'intonation' && (() => {
        const q = INTONATION_QUIZ_EXERCISES[idx % INTONATION_QUIZ_EXERCISES.length];
        const answered = picked !== null;
        const contourKeys: Array<'rise' | 'fall' | 'rise-fall' | 'fall-rise'> = [
          'rise',
          'fall',
          'rise-fall',
          'fall-rise',
        ];
        return (
          <div className="glass-panel rounded-3xl p-5 sm:p-7 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi ? `Câu ${idx + 1}/${INTONATION_QUIZ_EXERCISES.length} · ${q.contextVi}` : `Q ${idx + 1}/${INTONATION_QUIZ_EXERCISES.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chọn đường cong ngữ điệu Anh–Anh đúng cho câu' : 'Choose the right pitch contour'}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">“{q.sentence}”</h3>
              <p className="text-sm text-amber-200 font-semibold">{q.meaningVi}</p>
              <button
                type="button"
                onClick={() => play(q.sentence, 0.9)}
                className="mx-auto btn-3d btn-3d-cyan px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Nghe ngữ điệu câu (en-GB)' : 'Play sentence (en-GB)'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
              {contourKeys.map((ck) => {
                const meta = CONTOUR_META[ck];
                const isAnswer = ck === q.correctContour;
                const isPicked = picked === ck;
                return (
                  <button
                    key={ck}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(ck);
                      recordResult(ck === q.correctContour);
                    }}
                    className={`py-4 px-4 rounded-2xl border-2 flex items-center justify-center gap-3 font-extrabold text-sm transition-all cursor-pointer disabled:cursor-default ${
                      !answered
                        ? 'bg-white/6 border-white/15 text-slate-100 hover:border-amber-300'
                        : isAnswer
                        ? 'bg-emerald-500/22 border-emerald-400 text-emerald-100'
                        : isPicked
                        ? 'bg-rose-500/22 border-rose-400 text-rose-100'
                        : 'bg-white/[0.02] border-white/10 text-slate-400'
                    }`}
                  >
                    <svg viewBox="0 0 64 32" className="w-14 h-7 shrink-0" aria-hidden="true">
                      <path
                        d={meta.path}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>{meta.labelVi}</span>
                  </button>
                );
              })}
            </div>

            {!answered && renderHintBar(getIntonationHint(q), q.sentence)}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {picked === q.correctContour
                        ? 'Chính xác!'
                        : `Đáp án đúng: ${CONTOUR_META[q.correctContour].labelVi}`}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200">{q.tipVi}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(INTONATION_QUIZ_EXERCISES.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* MODE 7: -ED / -S ENDINGS */}
      {mode === 'endings' && (() => {
        const q = ENDINGS_QUIZ_EXERCISES[idx % ENDINGS_QUIZ_EXERCISES.length];
        const answered = picked !== null;
        return (
          <div className="glass-panel rounded-3xl p-5 sm:p-7 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi
                  ? `Câu ${idx + 1}/${ENDINGS_QUIZ_EXERCISES.length} · Đuôi -${q.endingType}`
                  : `Q ${idx + 1}/${ENDINGS_QUIZ_EXERCISES.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? `Chọn cách phát âm đuôi “-${q.endingType}” chuẩn RP` : `Pick the ending sound`}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-4xl font-extrabold text-white">{q.word}</h3>
              <p className="text-sm text-amber-200 font-semibold">{q.meaningVi}</p>
              <button
                type="button"
                onClick={() => play(q.word, 0.85)}
                className="mx-auto btn-3d btn-3d-cyan px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Nghe phát âm (en-GB)' : 'Play audio (en-GB)'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
              {q.options.map((snd) => {
                const isAnswer = snd === q.correctSound;
                const isPicked = picked === snd;
                return (
                  <button
                    key={snd}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(snd);
                      recordResult(snd === q.correctSound);
                    }}
                    className={`py-4 rounded-2xl border-2 font-mono text-2xl font-extrabold transition-all cursor-pointer disabled:cursor-default ${
                      !answered
                        ? 'bg-white/6 border-white/15 text-sky-200 hover:border-amber-300'
                        : isAnswer
                        ? 'bg-emerald-500/22 border-emerald-400 text-emerald-100'
                        : isPicked
                        ? 'bg-rose-500/22 border-rose-400 text-rose-100'
                        : 'bg-white/[0.02] border-white/10 text-slate-400'
                    }`}
                  >
                    {snd}
                  </button>
                );
              })}
            </div>

            {!answered && renderHintBar(getEndingsHint(q), q.word)}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {picked === q.correctSound ? 'Chính xác!' : `Đáp án đúng: ${q.correctSound}`} —{' '}
                      <span className="font-mono text-sky-300">{q.ipa}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200">{q.tipVi}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(ENDINGS_QUIZ_EXERCISES.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* MODE 8: SENTENCE STRESS */}
      {mode === 'sentence-stress' && (() => {
        const q = SENTENCE_STRESS_QUIZ_EXERCISES[idx % SENTENCE_STRESS_QUIZ_EXERCISES.length];
        const answered = picked !== null;
        return (
          <div className="glass-panel rounded-3xl p-5 sm:p-7 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi
                  ? `Câu ${idx + 1}/${SENTENCE_STRESS_QUIZ_EXERCISES.length} · ${q.focusHintVi}`
                  : `Q ${idx + 1}/${SENTENCE_STRESS_QUIZ_EXERCISES.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chạm vào TỪ mang trọng âm chính của cả câu' : 'Tap the main stressed word'}
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-amber-200 font-semibold">{q.meaningVi}</p>
              <button
                type="button"
                onClick={() => play(q.words.join(' '), 0.9)}
                className="mx-auto btn-3d btn-3d-cyan px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                {isVi ? 'Nghe cả câu (en-GB)' : 'Play sentence (en-GB)'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto">
              {q.words.map((w, i) => {
                const isAnswer = i === q.stressedIndex;
                const isPicked = picked === i;
                return (
                  <button
                    key={`${q.id}-${i}`}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(i);
                      recordResult(i === q.stressedIndex);
                    }}
                    className={`px-4 py-3 rounded-2xl border-2 text-lg sm:text-xl font-extrabold transition-all cursor-pointer disabled:cursor-default ${
                      !answered
                        ? 'bg-white/6 border-white/15 text-white hover:border-amber-300 hover:scale-105'
                        : isAnswer
                        ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100 scale-105'
                        : isPicked
                        ? 'bg-rose-500/22 border-rose-400 text-rose-100'
                        : 'bg-white/[0.02] border-white/10 text-slate-400'
                    }`}
                  >
                    {w}
                  </button>
                );
              })}
            </div>

            {!answered && renderHintBar(getSentenceStressHint(q), q.words.join(' '))}

            {answered && (
              <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                <div className="space-y-1 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {picked === q.stressedIndex
                        ? 'Chính xác!'
                        : `Từ nhấn chính là: “${q.words[q.stressedIndex]}”`}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200">{q.tipVi}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion(SENTENCE_STRESS_QUIZ_EXERCISES.length)}
                  className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isVi ? 'Câu tiếp theo →' : 'Next →'}
                </button>
              </div>
            )}
          </div>
        );
      })()}
    </section>
  );
};
