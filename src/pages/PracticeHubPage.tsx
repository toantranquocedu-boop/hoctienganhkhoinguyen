import React, { useMemo, useState } from 'react';
import { BookOpen, Headphones, Mic, Play, Search, Sparkles } from 'lucide-react';
import type { AppState, Exam, ExamMode } from '../types';
import { ALL_EXAMS } from '../data/exams-mock';
import { sfx } from '../utils/audio';

interface PracticeHubPageProps {
  state: AppState;
  onStartPart: (exam: Exam, mode: ExamMode, partIds: string[]) => void;
  onPickExam: (exam: Exam) => void;
}

export const PracticeHubPage: React.FC<PracticeHubPageProps> = ({
  state,
  onStartPart,
  onPickExam,
}) => {
  const isVi = state.profile.language === 'vi';
  const [skillFilter, setSkillFilter] = useState<'all' | 'listening' | 'reading-writing' | 'speaking'>('all');
  const [query, setQuery] = useState('');

  const allPartCards = useMemo(() => {
    const cards: { exam: Exam; partId: string; tag: string; label: string; title: string; skill: 'listening' | 'reading-writing' | 'speaking'; count: number }[] = [];
    const seen = new Set<string>();
    for (const exam of ALL_EXAMS) {
      if (exam.id === 'flyers-mock-1') continue; // avoid duplicating reused parts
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

  const filtered = allPartCards.filter((c) => {
    if (skillFilter !== 'all' && c.skill !== skillFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.tag.toLowerCase().includes(q) ||
        c.exam.titleVi.toLowerCase().includes(q)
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
    <main className="max-w-6xl mx-auto px-4 pt-4 pb-44 space-y-6">
      <div className="glass-panel rounded-[28px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-emerald-400 text-emerald-950 text-xs font-black mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {isVi ? 'THƯ VIỆN LUYỆN TẬP NHANH' : 'MINI-PRACTICE LIBRARY'}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
            {isVi ? 'Chọn đúng từng Part muốn ôn' : 'Practice Any Single Flyers Part'}
          </h1>
          <p className="text-sm text-purple-100/85 mt-1">
            {isVi
              ? 'Chỉ cần 3–5 phút mỗi phần để củng cố đúng chỗ bé hay sai nhất.'
              : 'Short 3–5 minute focused sessions tailored to Cambridge A2 Flyers.'}
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-purple-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isVi ? 'Tìm Part 4, Nghe, Từ vựng...' : 'Search parts...'}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm text-white placeholder:text-purple-200/60 font-bold"
          />
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: isVi ? `Tất cả (${allPartCards.length})` : `All (${allPartCards.length})` },
          { id: 'listening', label: '🎧 Listening' },
          { id: 'reading-writing', label: '📖 Reading & Writing' },
          { id: 'speaking', label: '🎤 Speaking' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              sfx.click(state.profile.soundEnabled);
              setSkillFilter(f.id as typeof skillFilter);
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
              skillFilter === f.id
                ? 'bg-white text-[#2B1B68] shadow-md'
                : 'glass-pill text-purple-100 hover:bg-white/15'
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
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-black flex items-center gap-1 ${meta.color}`}>
                    {meta.icon}
                    {card.tag}
                  </span>
                  <span className="text-[11px] font-bold text-amber-200">{card.count} câu</span>
                </div>
                <h2 className="font-display text-lg font-extrabold text-white leading-snug">
                  {card.title}
                </h2>
                <p className="text-xs text-purple-200/75 font-semibold">
                  {isVi ? card.exam.titleVi : card.exam.title}
                </p>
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
