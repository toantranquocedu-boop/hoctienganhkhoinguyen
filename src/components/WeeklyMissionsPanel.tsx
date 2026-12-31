import React, { useState } from 'react';
import { Check, Gift, Map, Trophy } from 'lucide-react';
import type { AppState } from '../types';
import {
  PROGRESS_MILESTONES,
  WEEKLY_MISSIONS,
  getIsoWeekKey,
} from '../data/weeklyMissions';

interface WeeklyMissionsPanelProps {
  state: AppState;
  onClaimWeeklyMission: (missionId: string, coins: number, diamonds: number) => void;
  onOpenExamDay: () => void;
}

export const WeeklyMissionsPanel: React.FC<WeeklyMissionsPanelProps> = ({
  state,
  onClaimWeeklyMission,
  onOpenExamDay,
}) => {
  const isVi = state.profile.language === 'vi';
  const [nowMs] = useState(() => Date.now());
  const weekKey = getIsoWeekKey();
  const claimedIds =
    state.weeklyMissions?.weekKey === weekKey ? state.weeklyMissions.claimedIds : [];

  const milestoneResults = PROGRESS_MILESTONES.map((m) => ({
    ...m,
    reached: m.isReached(state),
  }));
  const reachedCount = milestoneResults.filter((m) => m.reached).length;
  const trackPct = Math.round((reachedCount / PROGRESS_MILESTONES.length) * 100);

  return (
    <section className="glass-panel rounded-[26px] p-5 sm:p-6 space-y-5">
      {/* Top Progress Map Track */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <Map className="w-5 h-5 text-sky-300" />
            {isVi ? 'Bản Đồ Tiến Độ & Nhiệm Vụ Tuần Thưởng Xu' : 'Progress Map & Weekly Missions'}
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-xs font-extrabold text-amber-300 tabular-nums">
              {reachedCount}/{PROGRESS_MILESTONES.length} {isVi ? 'cột mốc' : 'milestones'}
            </span>
            <button
              type="button"
              onClick={onOpenExamDay}
              className="btn-3d btn-3d-gold px-3.5 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5" />
              {isVi ? 'Thi thử 3 môn (15 Khiên)' : 'Full Exam Day'}
            </button>
          </div>
        </div>

        {/* Visual Milestone Track */}
        <div className="relative pt-2 pb-1">
          <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-3">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.max(4, trackPct)}%` }}
            />
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {milestoneResults.map((m) => (
              <div
                key={m.id}
                className={`rounded-2xl p-2.5 border text-center transition-all ${
                  m.reached
                    ? 'bg-emerald-500/15 border-emerald-400/45 text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 opacity-75'
                }`}
              >
                <span className="text-xl leading-none" aria-hidden="true">
                  {m.emoji}
                </span>
                <p className="text-[11px] font-extrabold mt-1 leading-tight">
                  {isVi ? m.labelVi : m.labelEn}
                </p>
                <p className="text-[10px] text-slate-300/80 mt-0.5 leading-tight">{m.goalTextVi}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Missions List */}
      <div className="pt-3 border-t border-white/10 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-extrabold">
          <span className="text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5" />
            {isVi ? `Nhiệm vụ tuần (${weekKey})` : `Weekly Missions (${weekKey})`}
          </span>
          <span className="text-slate-400 tabular-nums">
            {claimedIds.length}/{WEEKLY_MISSIONS.length} {isVi ? 'đã nhận thưởng' : 'claimed'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {WEEKLY_MISSIONS.map((wm) => {
            const val = wm.getValue(state, nowMs);
            const pct = Math.min(100, Math.round((val / wm.target) * 100));
            const done = val >= wm.target;
            const claimed = claimedIds.includes(wm.id);
            return (
              <div
                key={wm.id}
                className={`rounded-2xl p-3.5 border flex flex-col justify-between gap-2.5 ${
                  claimed
                    ? 'bg-emerald-500/10 border-emerald-400/35'
                    : done
                    ? 'bg-amber-400/12 border-amber-300/45'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-start gap-2">
                    <span className="text-lg leading-none mt-0.5" aria-hidden="true">
                      {wm.emoji}
                    </span>
                    <p className="text-xs font-extrabold text-white leading-snug">
                      {isVi ? wm.titleVi : wm.titleEn}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold tabular-nums">
                    <span className="text-slate-300">
                      {Math.min(val, wm.target)}/{wm.target}
                    </span>
                    <span className="text-amber-300">
                      +{wm.rewardCoins} Xu{wm.rewardDiamonds > 0 ? ` · +${wm.rewardDiamonds} 💎` : ''}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {claimed ? (
                  <span className="inline-flex items-center justify-center gap-1 text-[11px] font-black text-emerald-300 py-1">
                    <Check className="w-3.5 h-3.5" />
                    {isVi ? 'Đã nhận thưởng' : 'Claimed'}
                  </span>
                ) : done ? (
                  <button
                    type="button"
                    onClick={() => onClaimWeeklyMission(wm.id, wm.rewardCoins, wm.rewardDiamonds)}
                    className="w-full btn-3d btn-3d-gold py-1.5 rounded-xl text-xs font-extrabold cursor-pointer"
                  >
                    {isVi ? 'Nhận thưởng ngay!' : 'Claim reward!'}
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
