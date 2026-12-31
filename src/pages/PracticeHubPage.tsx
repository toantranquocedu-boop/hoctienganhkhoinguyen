import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Headphones,
  Mic,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { AppState, Exam, ExamMode } from '../types';
import { ALL_EXAMS } from '../data/exams-mock';
import { TOTAL_GRAMMAR_EXERCISES } from '../data/grammarExercises';
import { extractUnresolvedMistakes } from '../utils/mistakes';
import { sfx } from '../utils/audio';

interface PracticeHubPageProps {
  state: AppState;
  onStartPart: (exam: Exam, mode: ExamMode, partIds: string[]) => void;
  onPickExam: (exam: Exam) => void;
  onStartMistakeReview: () => void;
  onOpenExamDay: () => void;
  onOpenGrammar: () => void;
}

export const PracticeHubPage: React.FC<PracticeHubPageProps> = ({
  state,
  onStartPart,
  onPickExam,
  onStartMistakeReview,
  onOpenExamDay,
  onOpenGrammar,
}) => {
  const isVi = state.profile.language === 'vi';
  const [skillFilter, setSkillFilter] = useState<'all' | 'listening' | 'reading-writing' | 'speaking' | 'rw-p34' | 'vocab-grammar'>('all');
  const [query, setQuery] = useState('');

  const unresolvedMistakes = useMemo(
    () => extractUnresolvedMistakes(state.attempts, ALL_EXAMS),
    [state.attempts]
  );

  const allPartCards = useMemo(() => {
    const cards: { exam: Exam; partId: string; tag: string; label: string; title: string; skill: 'listening' | 'reading-writing' | 'speaking'; count: number }[] = [];
    const seen = new Set<string>();
    for (const exam of ALL_EXAMS) {
      if (exam.worldId === 'mock') continue; // avoid duplicating reused mock parts
      for (const p of exam.parts) {
        if (seen.has(p.id)) continue;
        seen.add(p.id);
        cards.push({
          exam,
          partId: p.id,
          tag: p.flyersPartTag,
          label: p.partLabel,
          title: isVi ? p.titleVi : p.title,
          skill: p.skill,
          count: p.questions.length + (p.extraTitleQuestion ? 1 : 0),
        });
      }
    }
    return cards;
  }, [isVi]);

  const totalUniqueQuestions = useMemo(
    () => allPartCards.reduce((sum, c) => sum + c.count, 0),
    [allPartCards]
  );

  const filtered = allPartCards.filter((c) => {
    if (skillFilter === 'rw-p34') {
      if (c.tag !== 'R&W Part 3' && c.tag !== 'R&W Part 4') return false;
    } else if (skillFilter === 'vocab-grammar') {
      if (c.exam.worldId !== 'vocabulary' && c.exam.worldId !== 'movers') return false;
    } else if (skillFilter !== 'all' && c.skill !== skillFilter) {
      return false;
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.tag.toLowerCase().includes(q) ||
        c.exam.titleVi.toLowerCase().includes(q) ||
        (c.exam.badgeTag || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const skillMeta = {
    listening: { label: 'Listening', color: 'bg-sky-500/20 text-sky-200 border-sky-400/40', icon: <Headphones className="w-4 h-4" /> },
    'reading-writing': { label: 'Reading & Writing', color: 'bg-violet-500/20 text-violet-200 border-violet-400/40', icon: <BookOpen className="w-4 h-4" /> },
    speaking: { label: 'Speaking', color: 'bg-rose-500/20 text-rose-200 border-rose-400/40', icon: <Mic className="w-4 h-4" /> },
  };

  return (
    <main className="max-w-6xl mx-auto px-4 pt-4 pb-16 space-y-6">
      <div className="glass-panel rounded-[26px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-300 mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {isVi ? 'Thư viện luyện tập nhanh' : 'Mini-Practice Library'}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
            {isVi ? 'Chọn đúng từng Part muốn ôn' : 'Practice Any Single Flyers Part'}
          </h1>
          <p className="text-sm text-slate-300 mt-1 tabular-nums">
            {isVi
              ? `Ngân hàng chuẩn Cambridge (Fun for Flyers, Storyfun, Kid’s Box, Get Ready): ${ALL_EXAMS.length} phòng thi · ${allPartCards.length} phần luyện · ${totalUniqueQuestions} câu hỏi độc lập.`
              : `${ALL_EXAMS.length} exams · ${allPartCards.length} practice parts · ${totalUniqueQuestions} unique questions aligned with official A2 Flyers coursebooks.`}
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isVi ? 'Tìm Part 4, Nghe, Từ vựng...' : 'Search parts...'}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/8 border border-white/12 text-sm text-white placeholder:text-slate-400 font-semibold focus:outline-none focus:border-sky-400/70"
          />
        </div>
      </div>

      {/* Full 3-Paper Exam Day Simulator Banner */}
      <section className="glass-panel rounded-[24px] p-5 border border-sky-400/35 bg-gradient-to-r from-[#0F2342]/90 via-[#131F3D]/90 to-[#1A1638]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-300/40 text-amber-300 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-sky-300">
              {isVi ? 'Thi thử trọn gói chuẩn Cambridge' : 'Official-Style Simulation'}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-white mt-0.5">
              {isVi
                ? 'Mô phỏng Ngày Thi Thật 3 Môn Liên Tiếp (15 Khiên)'
                : 'Full 3-Paper Exam Day Simulator (15 Shields)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              {isVi
                ? 'Nghe (25 câu) → nghỉ ngắn → Đọc & Viết (44 câu) → nghỉ ngắn → Nói (4 phần) kèm Bảng điểm 15 Khiên in A4.'
                : 'Listening → Reading & Writing → Speaking with a printable 15-Shield Statement of Results.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            sfx.click(state.profile.soundEnabled);
            onOpenExamDay();
          }}
          className="shrink-0 btn-3d btn-3d-gold px-5 py-2.5 rounded-xl font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          {isVi ? 'Vào thi 3 môn' : 'Start Exam Day'}
        </button>
      </section>

      {/* Automatic "Sai Đâu Luyện Đó" Mistake Review Card */}
      <section className="glass-panel rounded-[24px] p-5 border border-amber-400/35 bg-gradient-to-r from-[#1A1C3C]/90 via-[#151D3B]/90 to-[#111A33]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
              unresolvedMistakes.length > 0
                ? 'bg-amber-400/20 border-amber-300/40 text-amber-300'
                : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
            }`}
          >
            {unresolvedMistakes.length > 0 ? (
              <RotateCcw className="w-6 h-6" />
            ) : (
              <CheckCircle2 className="w-6 h-6" />
            )}
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-amber-300">
              {isVi ? 'Ôn tập thông minh • Tự động lọc lỗi' : 'Smart Mistake Review'}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-white mt-0.5">
              {unresolvedMistakes.length > 0
                ? isVi
                  ? `Sai Đâu Luyện Đó: còn ${unresolvedMistakes.length} câu cần chinh phục`
                  : `Mistake Review: ${unresolvedMistakes.length} questions to master`
                : isVi
                ? 'Sai Đâu Luyện Đó: Hiện không có câu sai tồn đọng!'
                : 'Mistake Review: Zero unresolved mistakes!'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              {unresolvedMistakes.length > 0
                ? isVi
                  ? 'Hệ thống tự gom những câu bé từng làm nhầm (giữ nguyên âm thanh & tranh gốc). Làm đúng lại sẽ tự xóa khỏi danh sách!'
                  : 'Re-try missed questions with full audio and scenes. Answer correctly to clear them!'
                : isVi
                ? 'Mỗi khi bé làm đề có câu chưa đúng, câu đó sẽ tự động xuất hiện tại đây để bé ôn lại cho thật chắc.'
                : 'Any missed question from future tests will appear here automatically for quick revision.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={unresolvedMistakes.length === 0}
          onClick={() => {
            sfx.click(state.profile.soundEnabled);
            onStartMistakeReview();
          }}
          className={`shrink-0 px-5 py-2.5 rounded-xl font-display font-extrabold text-sm flex items-center justify-center gap-2 transition-all ${
            unresolvedMistakes.length > 0
              ? 'btn-3d btn-3d-gold cursor-pointer'
              : 'bg-white/8 text-slate-400 border border-white/10 cursor-not-allowed'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          {unresolvedMistakes.length > 0
            ? isVi
              ? `Ôn ngay ${Math.min(15, unresolvedMistakes.length)} câu`
              : `Review ${Math.min(15, unresolvedMistakes.length)} Qs`
            : isVi
            ? 'Đã sạch lỗi'
            : 'All Clear'}
        </button>
      </section>

      {/* Core Cambridge A2 Flyers Grammar Lab Banner */}
      <section className="glass-panel rounded-[24px] p-5 border border-emerald-400/35 bg-gradient-to-r from-[#0C2629]/90 via-[#111E39]/90 to-[#141A35]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-300/40 text-emerald-300 flex items-center justify-center shrink-0">
            <BookOpenCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-emerald-300">
              {isVi ? 'Ngữ pháp trọng tâm • 6 dạng bài' : 'Core A2 Grammar • 6 Modes'}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-white mt-0.5">
              {isVi
                ? `Ngân Hàng Ngữ Pháp Cambridge Flyers (${TOTAL_GRAMMAR_EXERCISES} câu)`
                : `Cambridge Flyers Grammar Lab (${TOTAL_GRAMMAR_EXERCISES} items)`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              {isVi
                ? 'Điền từ & giới từ, chia động từ bất quy tắc – các thì A2, ghép cấu trúc câu, đại từ quan hệ, so sánh – modals và câu hỏi đuôi.'
                : 'Gap-fill, prepositions, verb tenses, sentence structure builder, relatives, comparatives, modals, and Flyers Part 4 drills.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            sfx.click(state.profile.soundEnabled);
            onOpenGrammar();
          }}
          className="shrink-0 btn-3d btn-3d-mint px-5 py-2.5 rounded-xl font-display font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          {isVi ? 'Luyện Ngữ pháp' : 'Open Grammar'}
        </button>
      </section>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: isVi ? `Tất cả (${allPartCards.length})` : `All (${allPartCards.length})` },
          { id: 'listening', label: 'Listening' },
          { id: 'reading-writing', label: 'Reading & Writing' },
          { id: 'rw-p34', label: isVi ? 'R&W Part 3 & 4' : 'R&W Part 3 & 4' },
          { id: 'speaking', label: 'Speaking' },
          { id: 'vocab-grammar', label: isVi ? 'Từ vựng & Ngữ pháp' : 'Vocab & Grammar' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              setSkillFilter(f.id as typeof skillFilter);
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
              skillFilter === f.id
                ? 'bg-amber-400 text-amber-950 shadow-md'
                : 'bg-white/6 border border-white/10 text-slate-200 hover:bg-white/12'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((card) => {
          const meta = skillMeta[card.skill];
          return (
            <div
              key={card.partId}
              className="glass-panel rounded-3xl p-4 border border-white/15 flex flex-col justify-between gap-3 hover:border-amber-300/60 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span className="inline-flex items-center gap-1.5 text-sky-300">
                    {meta.icon}
                    {card.tag}
                  </span>
                  <span className="text-[11px] font-bold text-slate-300 tabular-nums">{card.count} câu</span>
                </div>
                <h2 className="font-display text-lg font-extrabold text-white leading-snug">
                  {card.title}
                </h2>
                <p className="text-xs text-slate-400 font-semibold">
                  {isVi ? card.exam.titleVi : card.exam.title}
                </p>
                {card.exam.badgeTag && (
                  <p className="text-[11px] font-bold text-amber-300/90 uppercase tracking-wide">
                    {card.exam.badgeTag}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    sfx.click(state.profile.soundEnabled);
                    onStartPart(card.exam, 'practice', [card.partId]);
                  }}
                  className="flex-1 btn-3d btn-3d-mint py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {isVi ? 'Luyện ngay' : 'Practice'}
                </button>
                <button
                  type="button"
                  onClick={() => onPickExam(card.exam)}
                  className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                >
                  {isVi ? 'Cả đề' : 'Full'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};
