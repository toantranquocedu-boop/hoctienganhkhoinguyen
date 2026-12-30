import React from 'react';
import { ArrowLeft, Clock, Dices, Shield, Star } from 'lucide-react';
import type { AppRoute, AppState, Exam, SkillCategory } from '../types';
import { WORLDS } from '../data/worlds';
import { ALL_EXAMS, getExamsByWorld } from '../data/exams-mock';
import { getBestShieldsByExam } from '../utils/storage';
import { PlanetArt } from '../components/PlanetArt';
import { sfx } from '../utils/audio';

interface RoadmapPageProps {
  worldId: SkillCategory;
  state: AppState;
  onNavigate: (route: AppRoute) => void;
  onPickExam: (exam: Exam) => void;
}

export const RoadmapPage: React.FC<RoadmapPageProps> = ({
  worldId,
  state,
  onNavigate,
  onPickExam,
}) => {
  const isVi = state.profile.language === 'vi';
  const world = WORLDS.find((w) => w.id === worldId) || WORLDS[0];
  const primaryExams = getExamsByWorld(worldId);
  const relatedExams =
    worldId === 'mock'
      ? ALL_EXAMS.filter((e) => e.worldId === 'listening' || e.worldId === 'reading-writing')
      : [];
  const exams = [...primaryExams, ...relatedExams];
  const bestShields = getBestShieldsByExam(state.attempts);

  const handleRandom = () => {
    sfx.pop(state.profile.soundEnabled);
    const chosen = exams[Math.floor(Math.random() * exams.length)];
    if (chosen) onPickExam(chosen);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-36">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button
          type="button"
          onClick={() => {
            sfx.click(state.profile.soundEnabled);
            onNavigate({ name: 'lobby' });
          }}
          className="px-4 py-2 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-sm font-bold text-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isVi ? 'Trở về Đài Quan Sát' : 'Back to Observatory'}
        </button>

        <button
          type="button"
          onClick={handleRandom}
          className="btn-3d btn-3d-coral px-5 py-2 rounded-xl text-sm font-display font-extrabold flex items-center gap-1.5 cursor-pointer"
        >
          <Dices className="w-4 h-4" />
          {isVi ? 'CHỌN ĐỀ NGẪU NHIÊN' : 'RANDOM EXAM'}
        </button>
      </div>

      {/* Illustrated Panoramic World Banner */}
      <section className="glass-panel rounded-[28px] overflow-hidden mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 relative min-h-[190px] bg-[#0B1226]">
            <PlanetArt
              worldId={world.id}
              variant="scene"
              className="w-full h-full rounded-none border-0 shadow-none"
            />
            <div className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#111A33] to-transparent pointer-events-none" />
          </div>
          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 text-xs font-extrabold tracking-wide uppercase mb-2">
              <span style={{ color: world.accentColor }}>{world.cefr}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">{world.planetLabel}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              {isVi ? world.nameVi : world.nameEn}
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed max-w-xl">
              {isVi ? world.descriptionVi : world.descriptionEn}
            </p>
          </div>
        </div>
      </section>

      {/* Winding Roadmap Checkpoints */}
      <div className="relative space-y-5">
        <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-1 rounded-full bg-gradient-to-b from-sky-400/50 via-indigo-400/40 to-amber-400/50" />

        {exams.map((exam, idx) => {
          const shields = bestShields[exam.id] || 0;
          const isLeft = idx % 2 === 0;
          const totalQ = exam.parts.reduce(
            (sum, p) => sum + p.questions.length + (p.extraTitleQuestion ? 1 : 0),
            0
          );

          return (
            <div
              key={exam.id}
              className={`relative flex flex-col sm:flex-row items-center gap-4 ${
                isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              {/* Exam Card */}
              <div className="w-full sm:w-[44%] relative">
                <span
                  className={`hidden sm:block absolute top-1/2 -translate-y-1/2 h-0.5 w-[14%] bg-slate-600/60 ${
                    isLeft ? '-right-[14%]' : '-left-[14%]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => {
                    sfx.click(state.profile.soundEnabled);
                    onPickExam(exam);
                  }}
                  className="w-full text-left glass-panel rounded-2xl p-5 border border-white/12 hover:border-amber-300/70 hover:-translate-y-0.5 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-2 text-xs font-extrabold">
                    <span className="flex items-center gap-2 text-sky-300">
                      <span
                        className="sm:hidden w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-black text-slate-950 shrink-0"
                        style={{ background: world.accentColor }}
                      >
                        {idx + 1}
                      </span>
                      <span className="uppercase tracking-wide">{exam.badgeTag || exam.level}</span>
                    </span>
                    <span className="flex items-center gap-1 text-slate-300 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-amber-300" />
                      {exam.recommendedMinutes} phút
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors leading-snug">
                    {isVi ? exam.titleVi : exam.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{exam.subtitle}</p>

                  {/* Meta & Shields */}
                  <div className="mt-4 pt-3 border-t border-white/8 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Shield
                          key={n}
                          className={`w-4 h-4 ${
                            n <= shields
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-600 fill-slate-800/60'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-extrabold text-emerald-300 tabular-nums">
                      {exam.parts.length} parts · {totalQ} câu · +{exam.rewardCoins} Xu
                    </span>
                  </div>
                </button>
              </div>

              {/* Center Node Badge (desktop) */}
              <div
                className="hidden sm:flex relative z-10 w-12 h-12 rounded-2xl items-center justify-center font-display text-xl font-extrabold shadow-lg border-2 border-white/40 shrink-0 tabular-nums"
                style={{
                  background:
                    shields > 0
                      ? 'linear-gradient(135deg, #FBBF24, #D97706)'
                      : `linear-gradient(135deg, ${world.accentColor}, #1E293B)`,
                  color: shields > 0 ? '#291400' : '#FFFFFF',
                }}
              >
                {shields >= 4 ? <Star className="w-6 h-6 fill-current" /> : idx + 1}
              </div>

              <div className="hidden sm:block sm:w-[44%]" />
            </div>
          );
        })}
      </div>
    </main>
  );
};
