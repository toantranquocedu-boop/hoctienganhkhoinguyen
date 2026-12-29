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
    <main className="max-w-4xl mx-auto px-4 pt-4 pb-44">
      {/* Header bar like FLYER roadmap */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            sfx.click(state.profile.soundEnabled);
            onNavigate({ name: 'lobby' });
          }}
          className="glass-pill px-4 py-2 rounded-full text-sm font-extrabold flex items-center gap-1.5 hover:bg-white/15 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isVi ? 'Trở về' : 'Back'}
        </button>

        <button
          type="button"
          onClick={handleRandom}
          className="btn-3d btn-3d-coral px-5 py-2 rounded-full text-sm font-display font-extrabold flex items-center gap-1.5 cursor-pointer"
        >
          <Dices className="w-4 h-4" />
          {isVi ? 'NGẪU NHIÊN' : 'RANDOM'}
        </button>
      </div>

      {/* Planet Banner */}
      <div className="glass-panel rounded-[28px] p-5 sm:p-6 mb-8 flex flex-col sm:flex-row items-center gap-5">
        <div className="shrink-0">
          <PlanetArt worldId={world.id} size={116} />
        </div>
        <div className="text-center sm:text-left">
          <span
            className="inline-block px-3 py-0.5 rounded-full text-xs font-black text-slate-950 mb-1.5"
            style={{ background: world.accentColor }}
          >
            {world.cefr} • {world.planetLabel}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
            {isVi ? world.nameVi : world.nameEn}
          </h1>
          <p className="text-sm text-purple-100/90 mt-1 max-w-xl">
            {isVi ? world.descriptionVi : world.descriptionEn}
          </p>
        </div>
      </div>

      {/* Winding S-Curve Checkpoints */}
      <div className="relative space-y-5">
        {/* Vertical glowing connector spine */}
        <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-2 rounded-full bg-gradient-to-b from-sky-400 via-violet-400 to-amber-400 opacity-35" />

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
              {/* Card */}
              <div className="w-full sm:w-[44%] relative">
                {/* Horizontal connector branch linking card to center spine (desktop) */}
                <span
                  className={`hidden sm:block absolute top-1/2 -translate-y-1/2 h-1.5 w-[14%] rounded-full bg-gradient-to-r from-sky-400/50 to-violet-400/50 ${
                    isLeft ? '-right-[14%]' : '-left-[14%]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => {
                    sfx.click(state.profile.soundEnabled);
                    onPickExam(exam);
                  }}
                  className="w-full text-left glass-panel rounded-3xl p-4 sm:p-5 border-2 border-white/15 hover:border-amber-300/80 hover:-translate-y-1 transition-all shadow-xl cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="sm:hidden w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
                        style={{ background: world.accentColor }}
                      >
                        {idx + 1}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/12 text-sky-200 text-[11px] font-black">
                        {exam.badgeTag || exam.level}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-200">
                      <Clock className="w-3.5 h-3.5" />
                      {exam.recommendedMinutes}p
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors leading-snug">
                    {isVi ? exam.titleVi : exam.title}
                  </h2>
                  <p className="text-xs text-purple-100/80 mt-1">{exam.subtitle}</p>

                  {/* Meta & Shields */}
                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Shield
                          key={n}
                          className={`w-4 h-4 ${
                            n <= shields
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-white/40 fill-white/10'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-extrabold text-emerald-300">
                      {exam.parts.length} parts • {totalQ} câu • +{exam.rewardCoins} Xu
                    </span>
                  </div>
                </button>
              </div>

              {/* Center Node Badge (desktop only; mobile uses inline card badge) */}
              <div className="hidden sm:flex relative z-10 w-14 h-14 rounded-full items-center justify-center font-display text-2xl font-extrabold shadow-xl border-4 border-white/70 shrink-0"
                style={{
                  background: shields > 0
                    ? 'linear-gradient(135deg, #FACC15, #F59E0B)'
                    : `linear-gradient(135deg, ${world.accentColor}, #4C1D95)`,
                  color: shields > 0 ? '#3A1F00' : '#FFFFFF',
                }}
              >
                {shields >= 4 ? <Star className="w-7 h-7 fill-current" /> : idx + 1}
              </div>

              {/* Spacer */}
              <div className="hidden sm:block sm:w-[44%]" />
            </div>
          );
        })}
      </div>
    </main>
  );
};
