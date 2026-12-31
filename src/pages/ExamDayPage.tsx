import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Mic,
  Play,
  Printer,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { AppState, AttemptRecord } from '../types';
import {
  EXAM_DAY_SETS,
  type ActiveExamDaySession,
  type ExamDaySet,
} from '../data/examDaySets';
import { getExamById } from '../data/exams-mock';

interface ExamDayPageProps {
  state: AppState;
  session: ActiveExamDaySession | null;
  onBack: () => void;
  onStartSet: (set: ExamDaySet) => void;
  onStartNextPaper: () => void;
  onResetSession: () => void;
}

export const ExamDayPage: React.FC<ExamDayPageProps> = ({
  state,
  session,
  onBack,
  onStartSet,
  onStartNextPaper,
  onResetSession,
}) => {
  const isVi = state.profile.language === 'vi';
  const activeSet = session ? EXAM_DAY_SETS.find((s) => s.id === session.setId) || null : null;
  const sessionAttempts: AttemptRecord[] = session
    ? session.attemptIds
        .map((id) => state.attempts.find((a) => a.id === id))
        .filter((a): a is AttemptRecord => Boolean(a))
    : [];

  // Build 3-paper metadata for a set
  const getPapers = (set: ExamDaySet) => {
    const l = getExamById(set.listeningExamId);
    const rw = getExamById(set.rwExamId);
    const sp = getExamById(set.speakingExamId);
    return [
      {
        idx: 0,
        key: 'listening',
        labelVi: 'Paper 1 · Listening (Nghe)',
        labelEn: 'Paper 1 · Listening',
        duration: `${l?.recommendedMinutes ?? 25} phút`,
        questions: l ? l.parts.reduce((s, p) => s + p.questions.length, 0) : 25,
        icon: <Headphones className="w-5 h-5 text-sky-300" />,
        accent: 'border-sky-400/40 bg-sky-500/12',
        examTitle: l?.titleVi || set.listeningExamId,
      },
      {
        idx: 1,
        key: 'reading-writing',
        labelVi: 'Paper 2 · Reading & Writing',
        labelEn: 'Paper 2 · Reading & Writing',
        duration: `${rw?.recommendedMinutes ?? 40} phút`,
        questions: rw ? rw.parts.reduce((s, p) => s + p.questions.length + (p.extraTitleQuestion ? 1 : 0), 0) : 44,
        icon: <BookOpen className="w-5 h-5 text-violet-300" />,
        accent: 'border-violet-400/40 bg-violet-500/12',
        examTitle: rw?.titleVi || set.rwExamId,
      },
      {
        idx: 2,
        key: 'speaking',
        labelVi: 'Paper 3 · Speaking (Nói)',
        labelEn: 'Paper 3 · Speaking',
        duration: `${sp?.recommendedMinutes ?? 12} phút`,
        questions: sp ? sp.parts.length : 4,
        icon: <Mic className="w-5 h-5 text-rose-300" />,
        accent: 'border-rose-400/40 bg-rose-500/12',
        examTitle: sp?.titleVi || set.speakingExamId,
      },
    ];
  };

  // --- VIEW 1: HUB (Pick a 3-paper Exam Day set) ---
  if (!session || !activeSet) {
    return (
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-16 space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-300 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isVi ? 'Quay lại Sảnh chính' : 'Back to Lobby'}
        </button>

        <section className="glass-panel rounded-[28px] p-6 sm:p-8 border border-amber-400/35 bg-gradient-to-br from-[#17213E]/95 via-[#131A35]/95 to-[#0E152B]/95 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-300">
              <Trophy className="w-4 h-4" />
              <span>{isVi ? 'Phòng Thi Giả Lập · 15 Khiên Cambridge' : 'Official-Style 3-Paper Simulation'}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {isVi ? 'Mô Phỏng Ngày Thi Thật A2 Flyers (3 Môn Liên Tiếp)' : 'Full A2 Flyers Exam Day (15 Shields)'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {isVi
                ? 'Bé làm trọn bộ 3 bài thi chuẩn Cambridge theo đúng thứ tự phòng thi thật: Nghe (5 Khiên) → nghỉ giải lao ngắn → Đọc & Viết (5 Khiên) → nghỉ ngắn → Nói (5 Khiên), nhận Bảng điểm tổng 15 Khiên in giấy A4.'
                : 'Take all 3 Cambridge A2 Flyers papers in sequence with short intermissions and get a printable 15-Shield Statement of Results.'}
            </p>
          </div>

          <div className="shrink-0 grid grid-cols-3 gap-2.5 text-center">
            {[
              { val: '3', label: isVi ? 'Bài thi' : 'Papers' },
              { val: '15', label: isVi ? 'Khiên tối đa' : 'Max Shields' },
              { val: '77p', label: isVi ? 'Tổng thời lượng' : 'Total time' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3">
                <p className="font-display text-2xl font-extrabold text-amber-300 tabular-nums">{stat.val}</p>
                <p className="text-[11px] font-bold text-slate-300 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {EXAM_DAY_SETS.map((set) => {
            const papers = getPapers(set);
            const pastRuns = (state.examDayHistory || []).filter((h) => h.setId === set.id);
            const bestRun = pastRuns.reduce<number | null>(
              (best, r) => (best === null || r.totalShields > best ? r.totalShields : best),
              null
            );

            return (
              <article
                key={set.id}
                className="glass-panel rounded-3xl p-5 flex flex-col justify-between gap-4 border border-white/12 hover:border-amber-300/45 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                      {set.badgeText}
                    </span>
                    {bestRun !== null && (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-300 tabular-nums">
                        <Shield className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {bestRun}/15
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-extrabold text-white leading-snug">
                    {isVi ? set.titleVi : set.titleEn}
                  </h2>

                  <div className="space-y-2 pt-1">
                    {papers.map((p) => (
                      <div
                        key={p.key}
                        className={`rounded-2xl border px-3 py-2.5 flex items-center gap-3 ${p.accent}`}
                      >
                        {p.icon}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-extrabold text-white truncate">
                            {isVi ? p.labelVi : p.labelEn}
                          </p>
                          <p className="text-[11px] text-slate-300 flex items-center gap-2 mt-0.5 tabular-nums">
                            <Clock className="w-3 h-3" /> {p.duration} · {p.questions} {p.key === 'speaking' ? 'parts' : isVi ? 'câu' : 'qs'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                    <span>{isVi ? 'Thưởng hoàn thành 3 môn:' : 'Completion bonus:'}</span>
                    <span className="text-amber-300 tabular-nums">
                      +{set.bonusCoins} Xu · +{set.bonusDiamonds} 💎
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartSet(set)}
                    className="w-full btn-3d btn-3d-gold py-3 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {isVi ? 'Bắt đầu ngày thi thật' : 'Start Exam Day'}
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* Recent 15-shield history */}
        {(state.examDayHistory?.length || 0) > 0 && (
          <section className="glass-panel rounded-3xl p-5 space-y-3">
            <h3 className="font-display text-lg font-extrabold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-300" />
              {isVi ? 'Lịch sử Kỳ Thi Thử 3 Môn' : 'Exam Day History'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(state.examDayHistory || []).slice(0, 6).map((h) => (
                <div
                  key={h.id}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white truncate">{h.setTitleVi}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {new Date(h.createdAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-black text-amber-300 shrink-0 tabular-nums">
                    <Shield className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {h.totalShields}/{h.maxShields}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  const papers = getPapers(activeSet);
  const totalShields = sessionAttempts.reduce((sum, a) => sum + a.shields, 0);

  // --- VIEW 2: COMBINED 15-SHIELD STATEMENT OF RESULTS (step === 3) ---
  if (session.step === 3) {
    const bandLabel =
      totalShields >= 13
        ? isVi
          ? 'Xuất sắc! Bé hoàn toàn sẵn sàng chinh phục A2 Flyers!'
          : 'Outstanding! Ready for Cambridge A2 Flyers!'
        : totalShields >= 10
        ? isVi
          ? 'Rất tốt! Cố gắng thêm một chút ở Part yếu để chạm mốc 15 Khiên!'
          : 'Great job! Polish a few weak parts to reach 15 Shields!'
        : isVi
        ? 'Bước khởi đầu đáng khen! Ôn đều mỗi ngày theo Lộ trình 30 ngày nhé.'
        : 'Great effort! Keep practising daily with the 30-day plan.';
    const todayStr = new Date(session.startedAt).toLocaleDateString('vi-VN');

    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
        <section className="glass-panel rounded-[28px] p-6 sm:p-8 text-center space-y-5 border border-amber-400/45 print:hidden">
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-300">
            <Sparkles className="w-4 h-4" />
            <span>{isVi ? 'HOÀN THÀNH KỲ THI THỬ 3 MÔN' : 'EXAM DAY COMPLETE'}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {activeSet.titleVi}
          </h1>

          <div className="flex flex-col items-center justify-center py-2">
            <p className="font-display text-5xl sm:text-6xl font-black text-amber-300 tabular-nums">
              {totalShields} / 15
            </p>
            <p className="text-sm font-extrabold text-emerald-300 mt-1">
              {isVi ? 'Tổng Khiên Cambridge đạt được' : 'Total Cambridge Shields'}
            </p>
            <p className="text-sm text-slate-200 mt-2 max-w-lg">{bandLabel}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
            {papers.map((p, i) => {
              const att = sessionAttempts[i];
              return (
                <div key={p.key} className={`rounded-2xl border p-4 space-y-2 ${p.accent}`}>
                  <div className="flex items-center gap-2">
                    {p.icon}
                    <span className="text-xs font-extrabold text-white">{p.labelVi}</span>
                  </div>
                  {att ? (
                    <>
                      <p className="font-display text-2xl font-extrabold text-white tabular-nums">
                        {att.score}/{att.total} ({att.percentage}%)
                      </p>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }, (_, sIdx) => (
                          <Shield
                            key={sIdx}
                            className={`w-4 h-4 ${
                              sIdx < att.shields
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-600'
                            }`}
                          />
                        ))}
                        <span className="text-xs font-black text-amber-300 ml-1 tabular-nums">
                          {att.shields}/5
                        </span>
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-slate-400">—</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-3d btn-3d-gold px-5 py-3 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              {isVi ? 'In Bảng Điểm 15 Khiên (A4)' : 'Print 15-Shield Report (A4)'}
            </button>
            <button
              type="button"
              onClick={onResetSession}
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-sm font-extrabold text-white inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {isVi ? 'Chọn bộ đề thi khác' : 'Choose another set'}
            </button>
          </div>
        </section>

        {/* Printable A4 15-Shield Combined Cambridge Statement of Results */}
        <section className="print-certificate hidden print:block bg-white text-slate-900 rounded-2xl p-8 border-4 border-double border-indigo-900 space-y-6">
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-indigo-700">
              Flyers Quest · Cambridge A2 Flyers Practice
            </p>
            <h1 className="text-3xl font-black text-slate-900">
              BẢNG ĐIỂM THI THỬ 3 MÔN (15 KHIÊN)
            </h1>
            <p className="text-sm text-slate-600">
              {activeSet.titleVi} · Ngày thi: {todayStr}
            </p>
          </div>

          <div className="text-center space-y-1">
            <p className="text-xs uppercase font-bold text-slate-500">Chứng nhận trao cho thí sinh</p>
            <p className="text-3xl font-black text-indigo-950">{state.profile.childName}</p>
            <p className="text-lg font-extrabold text-amber-700">
              Tổng thành tích: {totalShields} / 15 Khiên Cambridge
            </p>
          </div>

          <table className="w-full text-sm border border-slate-300">
            <thead className="bg-slate-100">
              <tr>
                <th className="text-left p-3 border-b border-slate-300">Bài thi</th>
                <th className="text-right p-3 border-b border-slate-300">Điểm số</th>
                <th className="text-right p-3 border-b border-slate-300">Tỷ lệ</th>
                <th className="text-right p-3 border-b border-slate-300">Số Khiên</th>
              </tr>
            </thead>
            <tbody>
              {papers.map((p, i) => {
                const att = sessionAttempts[i];
                return (
                  <tr key={p.key} className="border-b border-slate-200">
                    <td className="p-3 font-bold">{p.labelVi}</td>
                    <td className="p-3 text-right tabular-nums">
                      {att ? `${att.score}/${att.total}` : '—'}
                    </td>
                    <td className="p-3 text-right tabular-nums">
                      {att ? `${att.percentage}%` : '—'}
                    </td>
                    <td className="p-3 text-right font-black text-amber-700 tabular-nums">
                      {att ? `${att.shields} / 5` : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <p className="text-sm text-center italic text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
            {bandLabel}
          </p>

          <div className="pt-6 border-t border-slate-300 flex justify-between text-xs text-slate-600">
            <span>Chữ ký phụ huynh: ________________________</span>
            <span>Mục tiêu kỳ thi tiếp theo: _____ / 15 Khiên</span>
          </div>
        </section>
      </main>
    );
  }

  // --- VIEW 3: INTERMISSION / READY SCREEN (step 0, 1, or 2) ---
  const nextPaper = papers[session.step];
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onResetSession}
          className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-300 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isVi ? 'Thoát kỳ thi thử' : 'Exit Exam Day'}
        </button>
        <span className="text-xs font-extrabold text-amber-300 tabular-nums">
          {isVi ? `Tiến độ: ${session.step}/3 môn hoàn thành` : `Progress: ${session.step}/3 papers`}
        </span>
      </div>

      <section className="glass-panel rounded-[28px] p-6 sm:p-8 space-y-6 border border-sky-400/30">
        <div className="text-center space-y-2">
          <p className="text-xs font-black uppercase tracking-wider text-sky-300">
            {activeSet.titleVi}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            {session.step === 0
              ? isVi
                ? 'Sẵn sàng bước vào Paper 1!'
                : 'Ready for Paper 1!'
              : isVi
              ? `Nghỉ giải lao ngắn — Chuẩn bị vào Paper ${session.step + 1}`
              : `Short Break — Next up: Paper ${session.step + 1}`}
          </h1>
          <p className="text-sm text-slate-300">
            {session.step === 0
              ? isVi
                ? 'Đeo tai nghe hoặc bật loa vừa đủ nghe, hít thở sâu rồi bắt đầu phần Nghe nhé.'
                : 'Check your volume, take a deep breath, and begin Listening.'
              : isVi
              ? 'Uống một ngụm nước, duỗi vai thư giãn 1 phút rồi tiếp tục chinh phục bài thi tiếp theo!'
              : 'Drink a sip of water, stretch for a minute, and continue when ready.'}
          </p>
        </div>

        {/* 3-Step Paper Track */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {papers.map((p, i) => {
            const done = i < session.step;
            const current = i === session.step;
            const att = sessionAttempts[i];
            return (
              <div
                key={p.key}
                className={`rounded-2xl border p-4 space-y-2 transition-all ${
                  done
                    ? 'bg-emerald-500/14 border-emerald-400/50'
                    : current
                    ? 'bg-amber-400/14 border-amber-300/60 ring-2 ring-amber-300/30'
                    : 'bg-white/[0.03] border-white/10 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  {p.icon}
                  {done && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                  {current && (
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                      {isVi ? 'Tiếp theo' : 'Next'}
                    </span>
                  )}
                </div>
                <p className="text-sm font-extrabold text-white">{p.labelVi}</p>
                <p className="text-xs text-slate-300 tabular-nums">
                  {p.duration} · {p.questions} {p.key === 'speaking' ? 'parts' : isVi ? 'câu' : 'qs'}
                </p>
                {att && (
                  <p className="text-xs font-black text-amber-300 tabular-nums">
                    {att.score}/{att.total} ({att.percentage}%) · {att.shields}/5 Khiên
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onStartNextPaper}
            className="btn-3d btn-3d-gold px-7 py-3.5 rounded-2xl text-sm sm:text-base font-extrabold inline-flex items-center gap-2 cursor-pointer"
          >
            <span>
              {isVi ? `Bắt đầu ${nextPaper.labelVi}` : `Start ${nextPaper.labelEn}`}
            </span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </main>
  );
};
