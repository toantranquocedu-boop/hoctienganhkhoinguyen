import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { BookmarkPlus, CheckCircle2, Compass, RotateCcw, Shield, XCircle } from 'lucide-react';
import type { AppRoute, AppState, AttemptRecord } from '../types';
import { ALL_EXAMS } from '../data/exams-mock';
import { formatTime, isQuestionCorrect, normalizeAnswer } from '../utils/scoring';
import { MISTAKE_REVIEW_EXAM_ID, resolveAttemptParts } from '../utils/mistakes';
import { Mascot } from '../components/Mascot';
import { sfx } from '../utils/audio';

interface ResultPageProps {
  attempt: AttemptRecord;
  state: AppState;
  onNavigate: (route: AppRoute) => void;
  onSaveTipWord: (word: string, meaningVi: string, ipa?: string) => void;
  onRetry: () => void;
}

export const ResultPage: React.FC<ResultPageProps> = ({
  attempt,
  state,
  onNavigate,
  onSaveTipWord,
  onRetry,
}) => {
  const isVi = state.profile.language === 'vi';
  const [onlyWrong, setOnlyWrong] = useState(false);
  const parts = resolveAttemptParts(attempt, ALL_EXAMS);
  const isMistakeDrill = attempt.examId === MISTAKE_REVIEW_EXAM_ID;

  useEffect(() => {
    if (attempt.shields >= 3) {
      sfx.fanfare(state.profile.soundEnabled);
      confetti({
        particleCount: 95,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#FFB830', '#38BDF8', '#22C55E', '#FF5E5B', '#A78BFA'],
      });
    }
  }, [attempt.id, attempt.shields, state.profile.soundEnabled]);

  const praiseText =
    attempt.shields === 5
      ? isVi
        ? 'XUẤT SẮC! Con đạt trọn 5 Khiên Cambridge Flyers!'
        : 'AMAZING! Full 5 Cambridge Shields!'
      : attempt.shields === 4
      ? isVi
        ? 'TUYỆT VỜI! Con đã rất gần mốc 5 Khiên rồi!'
        : 'GREAT JOB! Almost 5 Shields!'
      : attempt.shields === 3
      ? isVi
        ? 'Làm tốt lắm! Xem lại vài câu chưa đúng bên dưới nhé.'
        : 'Good effort! Check the explanations below.'
      : isVi
      ? 'Khởi đầu đáng khen! Đọc kỹ giải thích rồi thử lại nhé.'
      : 'Nice try! Review the tips and try again.';

  return (
    <main className="max-w-4xl mx-auto px-4 pt-4 pb-44 space-y-6">
      {/* Summary Hero Card */}
      <section className="glass-panel rounded-[32px] p-6 sm:p-8 text-center border-2 border-amber-300/40 shadow-2xl">
        <Mascot
          mood={attempt.shields >= 4 ? 'cheer' : 'happy'}
          hatId={state.profile.activeHatId}
          size={108}
          className="mx-auto mb-2"
        />

        <div className="flex items-center justify-center gap-1.5 mb-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <Shield
              key={n}
              className={`w-9 h-9 sm:w-11 sm:h-11 transition-transform ${
                n <= attempt.shields
                  ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.65)] scale-105'
                  : 'text-white/15 fill-white/5'
              }`}
            />
          ))}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
          {attempt.score}/{attempt.total} {isVi ? 'câu đúng' : 'correct'} ({attempt.percentage}%)
        </h1>
        <p className="text-sm sm:text-base font-bold text-amber-200 mt-1">{praiseText}</p>

        {/* Clean Summary Metrics */}
        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-extrabold tabular-nums">
          <span className="text-amber-300">+{attempt.earnedCoins} Xu</span>
          {attempt.earnedDiamonds > 0 && (
            <span className="text-sky-300">+{attempt.earnedDiamonds} Kim cương</span>
          )}
          <span className="text-slate-200">Thời gian {formatTime(attempt.durationSeconds)}</span>
          <span className="text-emerald-300">{attempt.shields}/5 Khiên</span>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="btn-3d btn-3d-cyan px-5 py-2.5 rounded-full font-display font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {isMistakeDrill
              ? isVi
                ? 'Ôn tiếp câu sai còn lại'
                : 'Review Remaining'
              : isVi
              ? 'Làm lại bài'
              : 'Retry'}
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigate(isMistakeDrill ? { name: 'practice' } : { name: 'map', worldId: attempt.worldId })
            }
            className="btn-3d btn-3d-gold px-6 py-2.5 rounded-full font-display font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            {isMistakeDrill ? (isVi ? 'Về luyện tập' : 'Back to Practice') : isVi ? 'Về bản đồ' : 'Back to Map'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'parent' })}
            className="px-4 py-2.5 rounded-full bg-white/12 hover:bg-white/20 text-sm font-bold cursor-pointer"
          >
            {isVi ? 'Xem báo cáo Phụ huynh' : 'Parent Report'}
          </button>
        </div>
      </section>

      {/* Part breakdown */}
      <section className="glass-panel rounded-3xl p-5 space-y-3">
        <h2 className="font-display text-xl font-extrabold text-white">
          {isVi ? 'Phân tích từng phần thi' : 'Part Breakdown'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {attempt.partScores.map((ps) => {
            const pct = ps.total ? Math.round((ps.score / ps.total) * 100) : 0;
            return (
              <div key={ps.partId} className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                  <span className="text-sky-300">{ps.flyersPartTag}</span>
                  <span className={pct >= 70 ? 'text-emerald-300' : 'text-amber-300'}>
                    {ps.score}/{ps.total} ({pct}%)
                  </span>
                </div>
                <p className="text-sm font-bold text-white truncate mb-2">{ps.titleVi}</p>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${pct}%`,
                      background: pct >= 70 ? '#22C55E' : pct >= 45 ? '#FFB830' : '#FF5E5B',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Answer Key & Bilingual Explanations */}
      {parts.length > 0 && (
        <section className="glass-panel rounded-3xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-white">
              {isVi ? 'Đáp án & Giải thích chi tiết' : 'Detailed Answer Explanations'}
            </h2>
            <button
              type="button"
              onClick={() => setOnlyWrong((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition-colors ${
                onlyWrong ? 'bg-rose-500 text-white shadow' : 'bg-white/12 text-purple-100 hover:bg-white/20'
              }`}
            >
              {onlyWrong ? (isVi ? 'Đang lọc: Chỉ câu sai' : 'Filter: Missed only') : isVi ? 'Chỉ xem câu sai' : 'Show missed only'}
            </button>
          </div>

          {parts.map((part) => {
            const visibleQuestions = onlyWrong
              ? part.questions.filter((q) => !isQuestionCorrect(q, attempt.answers[q.id]))
              : part.questions;
            if (visibleQuestions.length === 0 && !part.extraTitleQuestion) return null;
            return (
            <div key={part.id} className="space-y-3">
              <h3 className="font-display text-lg font-extrabold text-amber-300 border-b border-white/10 pb-1">
                {part.partLabel}: {isVi ? part.titleVi : part.title}
              </h3>
              {visibleQuestions.map((q) => {
                const userAns = attempt.answers[q.id] || '';
                const ok = isQuestionCorrect(q, userAns);
                const correctLabel =
                  q.kind === 'mcq'
                    ? q.options.find((o) => o.id === q.correctAnswer)?.label || q.correctAnswer
                    : q.correctAnswer;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl p-4 border-2 ${
                      ok
                        ? 'bg-emerald-500/12 border-emerald-400/40'
                        : 'bg-rose-500/12 border-rose-400/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-extrabold text-white flex items-start gap-2">
                        {ok ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <span>
                          {q.number}. {q.prompt}
                        </span>
                      </p>
                      {q.vocabTip && (
                        <button
                          type="button"
                          onClick={() => {
                            sfx.coin(state.profile.soundEnabled);
                            onSaveTipWord(q.vocabTip!.word, q.vocabTip!.meaningVi, q.vocabTip!.ipa);
                          }}
                          className="shrink-0 px-2.5 py-1 rounded-full bg-amber-400/20 hover:bg-amber-400/35 text-amber-200 text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          {isVi ? 'Lưu từ' : 'Save'}
                        </button>
                      )}
                    </div>

                    <div className="mt-2 pl-7 text-xs sm:text-sm space-y-1">
                      <p className="text-purple-100">
                        <span className="font-bold opacity-80">{isVi ? 'Bé chọn:' : 'Your answer:'}</span>{' '}
                        <span className="font-black text-white">
                          {userAns
                            ? userAns.startsWith('recorded:')
                              ? '🎙 Đã thu âm'
                              : userAns
                            : isVi
                            ? '(bỏ trống)'
                            : '(blank)'}
                        </span>
                      </p>
                      {q.kind !== 'writing-story' && q.kind !== 'speaking-task' && !ok && (
                        <p className="text-emerald-300 font-bold">
                          {isVi ? 'Đáp án đúng:' : 'Correct:'} {correctLabel}
                        </p>
                      )}
                      {q.kind === 'writing-story' && (
                        <p className="text-sky-200 font-semibold italic">
                          Mẫu tham khảo: “{q.sampleAnswer}”
                        </p>
                      )}
                      <p className="text-amber-100/95 pt-1 font-semibold">
                        💡 {isVi ? q.explanationVi : q.explanationEn}
                      </p>
                    </div>
                  </div>
                );
              })}

              {part.extraTitleQuestion && (() => {
                const eq = part.extraTitleQuestion;
                const u = attempt.answers[eq.id] || '';
                const ok = Boolean(u && normalizeAnswer(u) === normalizeAnswer(eq.correctAnswer));
                if (onlyWrong && ok) return null;
                return (
                  <div
                    className={`rounded-2xl p-4 border-2 ${
                      ok ? 'bg-emerald-500/12 border-emerald-400/40' : 'bg-rose-500/12 border-rose-400/40'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-white">
                      {ok ? '✅' : '❌'} {eq.prompt}
                    </p>
                    <p className="text-xs sm:text-sm text-amber-100 mt-1 font-semibold">
                      Đáp án đúng: <strong>{eq.correctAnswer}</strong> — {isVi ? eq.explanationVi : eq.explanationEn}
                    </p>
                  </div>
                );
              })()}
            </div>
            );
          })}
        </section>
      )}
    </main>
  );
};
