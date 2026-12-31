import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Play,
} from 'lucide-react';
import type { AppRoute, AppState } from '../types';
import { GRAMMAR_QUICK_TIPS, TOTAL_GRAMMAR_EXERCISES } from '../data/grammarExercises';
import { GrammarExercises } from '../components/GrammarExercises';
import { sfx } from '../utils/audio';

interface GrammarPageProps {
  state: AppState;
  onNavigate: (route: AppRoute) => void;
}

export const GrammarPage: React.FC<GrammarPageProps> = ({ state, onNavigate }) => {
  const isVi = state.profile.language === 'vi';
  const soundOn = state.profile.soundEnabled;
  const [showTips, setShowTips] = useState(false);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 pb-16 space-y-6">
      {/* Hero Header */}
      <section className="glass-panel rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
            <BookOpenCheck className="w-4 h-4" />
            <span>{isVi ? 'Ngữ pháp chuẩn A2' : 'A2 Grammar Focus'}</span>
            <span className="text-slate-500">·</span>
            <span className="text-amber-300">Cambridge A2 Flyers</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            {isVi
              ? `Ngữ Pháp Trọng Tâm Flyers (${TOTAL_GRAMMAR_EXERCISES} câu)`
              : `Core Cambridge Flyers Grammar (${TOTAL_GRAMMAR_EXERCISES} items)`}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {isVi
              ? 'Thực hành đầy đủ điền từ & giới từ, chia động từ bất quy tắc – các thì A2, ghép cấu trúc câu, đại từ quan hệ, so sánh và câu hỏi đuôi kèm gợi ý chi tiết.'
              : 'Master gap-fill, prepositions, verb tenses, sentence structure building, relative clauses, comparatives, modals, and Flyers Part 4 grammar with instant hints.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              sfx.click(soundOn);
              onNavigate({ name: 'practice' });
            }}
            className="px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-xs sm:text-sm font-extrabold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isVi ? 'Về Luyện tập' : 'Back to Practice'}
          </button>
          <button
            type="button"
            onClick={() => {
              sfx.click(soundOn);
              onNavigate({ name: 'map', worldId: 'reading-writing' });
            }}
            className="btn-3d btn-3d-gold px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            {isVi ? 'Vào đề Đọc & Viết' : 'Reading & Writing Exams'}
          </button>
        </div>
      </section>

      {/* Collapsible A2 Grammar Quick Cheat-Sheet */}
      <div className="rounded-2xl border border-amber-300/25 bg-[#101930]/85 overflow-hidden">
        <button
          type="button"
          onClick={() => {
            sfx.click(soundOn);
            setShowTips((prev) => !prev);
          }}
          aria-expanded={showTips}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-amber-400/18 border border-amber-300/35 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4 text-amber-300" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-extrabold text-amber-200 truncate">
                {isVi
                  ? 'Mẹo & Công thức Ngữ pháp A2 nhanh (Cambridge Flyers)'
                  : 'Quick Cambridge A2 Grammar Cheat-Sheet'}
              </span>
              <span className="block text-xs text-slate-300 truncate">
                {isVi
                  ? '4 nhóm kiến thức cốt lõi: các thì A2, giới từ & lượng từ, đại từ quan hệ – điều kiện, so sánh – modals.'
                  : '4 core pillars: tenses, prepositions/quantifiers, clauses/conditionals, and comparatives/modals.'}
              </span>
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-300 shrink-0">
            {showTips ? (isVi ? 'Thu gọn' : 'Hide') : isVi ? 'Mở công thức' : 'Show rules'}
            {showTips ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {showTips && (
          <div className="px-4 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 border-t border-white/10">
            {GRAMMAR_QUICK_TIPS.map((tip) => {
              const accentClass =
                tip.accent === 'sky'
                  ? 'border-sky-400/30 bg-sky-500/[0.06] text-sky-300'
                  : tip.accent === 'amber'
                  ? 'border-amber-400/30 bg-amber-500/[0.06] text-amber-300'
                  : tip.accent === 'emerald'
                  ? 'border-emerald-400/30 bg-emerald-500/[0.06] text-emerald-300'
                  : 'border-rose-400/30 bg-rose-500/[0.06] text-rose-300';
              return (
                <div
                  key={tip.id}
                  className={`rounded-2xl border p-3.5 space-y-2 ${accentClass}`}
                >
                  <span className="text-[11px] font-black uppercase tracking-wider opacity-90 block">
                    {isVi ? tip.badgeVi : tip.badgeEn}
                  </span>
                  <h3 className="text-sm font-extrabold text-white">
                    {isVi ? tip.titleVi : tip.titleEn}
                  </h3>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {isVi ? tip.summaryVi : tip.summaryEn}
                  </p>
                  <ul className="space-y-1 pt-1 border-t border-white/10">
                    {tip.examples.map((ex) => (
                      <li key={ex} className="text-[11px] font-mono font-bold text-slate-100">
                        • {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Grammar Exercise Lab */}
      <GrammarExercises
        isVi={isVi}
        soundOn={soundOn}
        speechRate={state.profile.audioRate || 0.92}
      />
    </main>
  );
};
