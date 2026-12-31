import React, { useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  GRAMMAR_FLYERS_MCQ,
  GRAMMAR_GAP_FILL,
  GRAMMAR_MODALS_COMPARE,
  GRAMMAR_RELATIVE_CONJ,
  GRAMMAR_SENTENCE_ORDER,
  GRAMMAR_VERB_TENSE,
  type GrammarMode,
} from '../data/grammarExercises';
import { sfx, speakWord } from '../utils/audio';

function normalizeGrammarAnswer(value: string): string {
  return value
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

interface GrammarExercisesProps {
  isVi: boolean;
  soundOn: boolean;
  speechRate?: number;
}

export const GrammarExercises: React.FC<GrammarExercisesProps> = ({
  isVi,
  soundOn,
  speechRate = 0.92,
}) => {
  const [mode, setMode] = useState<GrammarMode>('gap-fill');
  const [idx, setIdx] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [selectedTokenIndices, setSelectedTokenIndices] = useState<number[]>([]);
  const [checkedState, setCheckedState] = useState<{ answered: boolean; correct: boolean }>({
    answered: false,
    correct: false,
  });
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0 });

  const playSentence = (text: string, customRate?: number) => {
    speakWord(text, customRate ?? speechRate, 'Narrator');
  };

  const resetQuestionState = () => {
    setInputValue('');
    setSelectedTokenIndices([]);
    setPickedOption(null);
    setCheckedState({ answered: false, correct: false });
    setShowHint(false);
  };

  const switchMode = (next: GrammarMode) => {
    sfx.click(soundOn);
    setMode(next);
    setIdx(0);
    resetQuestionState();
  };

  const resetProgress = () => {
    sfx.click(soundOn);
    setIdx(0);
    resetQuestionState();
    setStats({ correct: 0, total: 0, streak: 0 });
  };

  const recordResult = (isCorrect: boolean) => {
    setCheckedState({ answered: true, correct: isCorrect });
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
    resetQuestionState();
    setIdx((i) => (i + 1) % len);
  };

  const modeTabs: { id: GrammarMode; labelVi: string; labelEn: string; count: number }[] = [
    { id: 'gap-fill', labelVi: 'Điền từ & Giới từ', labelEn: 'Gap Fill & Preps', count: GRAMMAR_GAP_FILL.length },
    { id: 'verb-tense', labelVi: 'Chia động từ A2', labelEn: 'Verb Tenses', count: GRAMMAR_VERB_TENSE.length },
    { id: 'sentence-order', labelVi: 'Cấu trúc câu A2', labelEn: 'Sentence Builder', count: GRAMMAR_SENTENCE_ORDER.length },
    { id: 'relative-conj', labelVi: 'Đại từ & Liên từ', labelEn: 'Relatives & Links', count: GRAMMAR_RELATIVE_CONJ.length },
    { id: 'modals-compare', labelVi: 'So sánh & Modals', labelEn: 'Compare & Modals', count: GRAMMAR_MODALS_COMPARE.length },
    { id: 'flyers-mcq', labelVi: 'Tổng hợp Flyers', labelEn: 'Flyers Part 4 Mix', count: GRAMMAR_FLYERS_MCQ.length },
  ];

  const totalCount = modeTabs.reduce((sum, t) => sum + t.count, 0);
  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  const renderHintBlock = (hintVi: string) => (
    <div className="space-y-2.5 text-left">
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

  const renderFeedback = (
    correctAnswerDisplay: string,
    explanationVi: string,
    fullSentence: string,
    poolLen: number
  ) => (
    <div className="rounded-2xl bg-[#0D162C] border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
      <div className="flex items-start gap-2.5">
        {checkedState.correct ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
        )}
        <div className="space-y-1">
          <p className="text-sm font-extrabold text-white">
            {checkedState.correct
              ? isVi
                ? 'Chính xác!'
                : 'Correct!'
              : isVi
              ? `Đáp án đúng: “${correctAnswerDisplay}”`
              : `Answer: “${correctAnswerDisplay}”`}
          </p>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{explanationVi}</p>
          <button
            type="button"
            onClick={() => playSentence(fullSentence)}
            className="mt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-300 hover:text-sky-200 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            {isVi ? 'Nghe cả câu chuẩn (en-GB)' : 'Listen (en-GB)'}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => nextQuestion(poolLen)}
        className="btn-3d btn-3d-gold px-5 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
      >
        {isVi ? 'Câu tiếp theo →' : 'Next →'}
      </button>
    </div>
  );

  return (
    <section className="space-y-5">
      {/* Header & Scoreboard */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-300" />
            {isVi
              ? `Ngân Hàng Bài Tập Ngữ Pháp (${totalCount} câu)`
              : `A2 Flyers Grammar Lab (${totalCount} items)`}
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            {isVi
              ? '6 dạng bài trọng tâm Cambridge A2 Flyers: điền từ & giới từ, chia động từ, sắp xếp cấu trúc câu, đại từ quan hệ, so sánh – modals và tổng hợp Part 4.'
              : '6 focused Cambridge A2 Flyers grammar drills covering gap-fill, verb tenses, sentence building, relatives, modals, and mixed Part 4 questions.'}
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

      {/* Balanced 2x3 Mode Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
        {modeTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchMode(t.id)}
            className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition-colors text-center border ${
              mode === t.id
                ? 'bg-amber-400 text-amber-950 border-amber-300 shadow'
                : 'bg-white/6 border-white/10 text-slate-200 hover:bg-white/12'
            }`}
          >
            {isVi ? t.labelVi : t.labelEn} ({t.count})
          </button>
        ))}
      </div>

      {/* MODE 1: GAP FILL & PREPOSITIONS */}
      {mode === 'gap-fill' && (() => {
        const q = GRAMMAR_GAP_FILL[idx % GRAMMAR_GAP_FILL.length];
        const fullSentence = `${q.before} ${q.correctAnswer} ${q.after}`.replace(' ?', '?');
        const submitGap = (value?: string) => {
          if (checkedState.answered) return;
          const candidate = normalizeGrammarAnswer(value ?? inputValue);
          if (!candidate) return;
          const ok = q.acceptedAnswers.map(normalizeGrammarAnswer).includes(candidate);
          recordResult(ok);
        };
        return (
          <div className="glass-panel rounded-[28px] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi
                  ? `Câu ${idx + 1}/${GRAMMAR_GAP_FILL.length} · ${q.ruleTagVi}`
                  : `Q ${idx + 1}/${GRAMMAR_GAP_FILL.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Gõ từ hoặc chạm từ gợi ý để điền vào chỗ trống' : 'Type or tap a word to fill the blank'}
              </span>
            </div>

            <div className="space-y-2 text-center py-2">
              <p className="font-display text-xl sm:text-3xl font-extrabold text-white leading-relaxed">
                {q.before}{' '}
                <input
                  type="text"
                  value={inputValue}
                  disabled={checkedState.answered}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') submitGap();
                  }}
                  placeholder="___"
                  aria-label="Từ cần điền"
                  className={`inline-block w-32 sm:w-40 text-center px-3 py-1 mx-1 rounded-xl border-2 font-display font-extrabold text-lg sm:text-2xl focus:outline-none transition-colors ${
                    !checkedState.answered
                      ? 'bg-white/10 border-sky-400/50 text-amber-200 focus:border-amber-300'
                      : checkedState.correct
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                      : 'bg-rose-500/20 border-rose-400 text-rose-100'
                  }`}
                />{' '}
                {q.after}
              </p>
              <p className="text-sm font-semibold text-amber-200/90">{q.meaningVi}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {q.wordBank.map((w) => (
                <button
                  key={w}
                  type="button"
                  disabled={checkedState.answered}
                  onClick={() => {
                    sfx.click(soundOn);
                    setInputValue(w);
                  }}
                  className={`px-4 py-2 rounded-xl border text-sm font-extrabold cursor-pointer transition-colors disabled:cursor-default ${
                    inputValue.toLowerCase() === w.toLowerCase()
                      ? 'bg-sky-400 text-sky-950 border-sky-300'
                      : 'bg-white/6 border-white/15 text-slate-100 hover:border-amber-300/60'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>

            {!checkedState.answered && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {renderHintBlock(q.hintVi)}
                <button
                  type="button"
                  disabled={!inputValue.trim()}
                  onClick={() => submitGap()}
                  className="btn-3d btn-3d-mint px-6 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ml-auto"
                >
                  {isVi ? 'Kiểm tra đáp án' : 'Check Answer'}
                </button>
              </div>
            )}

            {checkedState.answered &&
              renderFeedback(q.correctAnswer, q.explanationVi, fullSentence, GRAMMAR_GAP_FILL.length)}
          </div>
        );
      })()}

      {/* MODE 2: VERB CONJUGATION / TENSES */}
      {mode === 'verb-tense' && (() => {
        const q = GRAMMAR_VERB_TENSE[idx % GRAMMAR_VERB_TENSE.length];
        const fullSentence = `${q.before} ${q.correctAnswer} ${q.after}`;
        const submitVerb = () => {
          if (checkedState.answered) return;
          const candidate = normalizeGrammarAnswer(inputValue);
          if (!candidate) return;
          const ok = q.acceptedAnswers.map(normalizeGrammarAnswer).includes(candidate);
          recordResult(ok);
        };
        return (
          <div className="glass-panel rounded-[28px] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi
                  ? `Câu ${idx + 1}/${GRAMMAR_VERB_TENSE.length} · ${q.tenseTagVi}`
                  : `Q ${idx + 1}/${GRAMMAR_VERB_TENSE.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chia đúng dạng động từ trong ngoặc theo ngữ cảnh câu' : 'Conjugate the verb in brackets'}
              </span>
            </div>

            <div className="space-y-3 text-center py-2">
              <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-violet-500/18 border border-violet-400/35 text-xs font-black text-violet-200">
                {isVi ? 'Động từ gốc:' : 'Base verb:'}{' '}
                <span className="text-white font-mono text-sm">({q.baseVerb})</span>
              </p>
              <p className="font-display text-xl sm:text-3xl font-extrabold text-white leading-relaxed">
                {q.before}{' '}
                <input
                  type="text"
                  value={inputValue}
                  disabled={checkedState.answered}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') submitVerb();
                  }}
                  placeholder={q.baseVerb}
                  aria-label="Động từ cần chia"
                  className={`inline-block w-48 sm:w-60 text-center px-3 py-1 mx-1 rounded-xl border-2 font-display font-extrabold text-lg sm:text-xl focus:outline-none transition-colors ${
                    !checkedState.answered
                      ? 'bg-white/10 border-violet-400/55 text-amber-200 focus:border-amber-300'
                      : checkedState.correct
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                      : 'bg-rose-500/20 border-rose-400 text-rose-100'
                  }`}
                />{' '}
                {q.after}
              </p>
              <p className="text-sm font-semibold text-amber-200/90">{q.meaningVi}</p>
            </div>

            {!checkedState.answered && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {renderHintBlock(q.hintVi)}
                <button
                  type="button"
                  disabled={!inputValue.trim()}
                  onClick={submitVerb}
                  className="btn-3d btn-3d-mint px-6 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ml-auto"
                >
                  {isVi ? 'Kiểm tra đáp án' : 'Check Answer'}
                </button>
              </div>
            )}

            {checkedState.answered &&
              renderFeedback(q.correctAnswer, q.explanationVi, fullSentence, GRAMMAR_VERB_TENSE.length)}
          </div>
        );
      })()}

      {/* MODE 3: SENTENCE STRUCTURE BUILDER */}
      {mode === 'sentence-order' && (() => {
        const q = GRAMMAR_SENTENCE_ORDER[idx % GRAMMAR_SENTENCE_ORDER.length];
        const builtSentence = selectedTokenIndices.map((i) => q.shuffledTokens[i]).join(' ');
        const allPlaced = selectedTokenIndices.length === q.shuffledTokens.length;

        const handleCheckOrder = () => {
          if (checkedState.answered || !allPlaced) return;
          const ok = normalizeGrammarAnswer(builtSentence) === normalizeGrammarAnswer(q.correctSentence);
          recordResult(ok);
        };

        return (
          <div className="glass-panel rounded-[28px] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi
                  ? `Câu ${idx + 1}/${GRAMMAR_SENTENCE_ORDER.length} · ${q.ruleTagVi}`
                  : `Q ${idx + 1}/${GRAMMAR_SENTENCE_ORDER.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chạm từng thẻ từ theo đúng trật tự câu tiếng Anh A2' : 'Tap tiles in the right order'}
              </span>
            </div>

            <div className="text-center space-y-1">
              <p className="text-base sm:text-lg font-extrabold text-amber-200">{q.promptVi}</p>
            </div>

            {/* Assembled Sentence Drop Zone */}
            <div
              className={`min-h-[76px] rounded-2xl border-2 border-dashed p-3 flex flex-wrap items-center justify-center gap-2 transition-colors ${
                !checkedState.answered
                  ? 'bg-[#0C152B]/80 border-sky-400/40'
                  : checkedState.correct
                  ? 'bg-emerald-500/12 border-emerald-400'
                  : 'bg-rose-500/12 border-rose-400'
              }`}
            >
              {selectedTokenIndices.length === 0 ? (
                <span className="text-xs sm:text-sm font-semibold text-slate-400">
                  {isVi ? 'Chạm các từ bên dưới để ghép câu tại đây...' : 'Tap words below to build your sentence...'}
                </span>
              ) : (
                selectedTokenIndices.map((tokenIdx, pos) => (
                  <button
                    key={`${tokenIdx}-${pos}`}
                    type="button"
                    disabled={checkedState.answered}
                    onClick={() => {
                      sfx.click(soundOn);
                      setSelectedTokenIndices((prev) => prev.filter((_, i) => i !== pos));
                    }}
                    className="px-3.5 py-2 rounded-xl bg-amber-400 text-amber-950 font-display font-extrabold text-sm sm:text-base shadow cursor-pointer hover:bg-amber-300 disabled:cursor-default"
                  >
                    {q.shuffledTokens[tokenIdx]}
                  </button>
                ))
              )}
            </div>

            {/* Available Shuffled Tiles */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {q.shuffledTokens.map((tok, i) => {
                const used = selectedTokenIndices.includes(i);
                return (
                  <button
                    key={`${q.id}-tok-${i}`}
                    type="button"
                    disabled={used || checkedState.answered}
                    onClick={() => {
                      sfx.click(soundOn);
                      setSelectedTokenIndices((prev) => [...prev, i]);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl border-2 font-display font-extrabold text-sm sm:text-base transition-all ${
                      used
                        ? 'bg-white/[0.03] border-white/5 text-slate-600 cursor-default'
                        : 'bg-white/8 border-white/15 text-white hover:border-sky-300 hover:-translate-y-0.5 cursor-pointer'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>

            {!checkedState.answered && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {renderHintBlock(q.hintVi)}
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    disabled={selectedTokenIndices.length === 0}
                    onClick={() => {
                      sfx.click(soundOn);
                      setSelectedTokenIndices([]);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-xs font-extrabold text-slate-200 cursor-pointer disabled:opacity-40"
                  >
                    {isVi ? 'Xóa hết' : 'Clear'}
                  </button>
                  <button
                    type="button"
                    disabled={!allPlaced}
                    onClick={handleCheckOrder}
                    className="btn-3d btn-3d-mint px-6 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {isVi ? 'Kiểm tra câu' : 'Check Sentence'}
                  </button>
                </div>
              </div>
            )}

            {checkedState.answered &&
              renderFeedback(q.correctSentence, q.explanationVi, q.correctSentence, GRAMMAR_SENTENCE_ORDER.length)}
          </div>
        );
      })()}

      {/* MODES 4, 5, 6: MULTIPLE CHOICE GRAMMAR */}
      {(mode === 'relative-conj' || mode === 'modals-compare' || mode === 'flyers-mcq') && (() => {
        const pool =
          mode === 'relative-conj'
            ? GRAMMAR_RELATIVE_CONJ
            : mode === 'modals-compare'
            ? GRAMMAR_MODALS_COMPARE
            : GRAMMAR_FLYERS_MCQ;
        const q = pool[idx % pool.length];
        const parts = q.sentence.split('___');
        const fullSentence = q.sentence.replace('___', q.correctAnswer);

        return (
          <div className="glass-panel rounded-[28px] p-5 sm:p-7 space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
              <span className="text-sky-300">
                {isVi ? `Câu ${idx + 1}/${pool.length} · ${q.ruleTagVi}` : `Q ${idx + 1}/${pool.length}`}
              </span>
              <span className="text-slate-400">
                {isVi ? 'Chọn đáp án đúng ngữ pháp Cambridge A2 Flyers' : 'Choose the correct grammar option'}
              </span>
            </div>

            <div className="space-y-2 py-2">
              <p className="font-display text-xl sm:text-3xl font-extrabold text-white leading-relaxed">
                {parts[0]}
                <span
                  className={`inline-block min-w-[84px] mx-1 px-2.5 py-0.5 rounded-xl border-b-2 ${
                    !checkedState.answered
                      ? 'bg-sky-500/12 border-sky-300 text-amber-200'
                      : checkedState.correct
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-rose-500/20 border-rose-400 text-rose-200'
                  }`}
                >
                  {checkedState.answered ? q.correctAnswer : pickedOption || '______'}
                </span>
                {parts[1]}
              </p>
              <p className="text-sm font-semibold text-amber-200/90">{q.meaningVi}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
              {q.options.map((opt) => {
                const isAnswer = opt === q.correctAnswer;
                const isPicked = pickedOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={checkedState.answered}
                    onClick={() => {
                      setPickedOption(opt);
                      recordResult(opt === q.correctAnswer);
                    }}
                    className={`py-3.5 px-5 rounded-2xl border-2 text-base font-extrabold transition-all cursor-pointer disabled:cursor-default ${
                      !checkedState.answered
                        ? 'bg-white/6 border-white/15 text-white hover:border-amber-300'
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

            {!checkedState.answered && renderHintBlock(q.hintVi)}

            {checkedState.answered &&
              renderFeedback(q.correctAnswer, q.explanationVi, fullSentence, pool.length)}
          </div>
        );
      })()}
    </section>
  );
};
