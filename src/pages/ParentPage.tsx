import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  Lock,
  Printer,
  RotateCcw,
  Shield,
  Target,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import type { AppRoute, AppState } from '../types';
import { ALL_EXAMS } from '../data/exams-mock';
import { BADGE_DEFS } from '../data/badges';
import { STUDY_PLAN_30 } from '../data/studyPlan';
import { FLYERS_VOCAB } from '../data/vocabulary';
import {
  exportStateJson,
  getDueVocabIds,
  getSkillStats,
  importStateJson,
} from '../utils/storage';
import { formatTime } from '../utils/scoring';
import { extractUnresolvedMistakes } from '../utils/mistakes';

interface ParentPageProps {
  state: AppState;
  onNavigate: (route: AppRoute) => void;
  onUpdateProfile: (patch: Partial<AppState['profile']>) => void;
  onImportState: (next: AppState) => void;
  onResetAll: () => void;
  onLaunchWeakPart: (flyersPartTag: string) => void;
  onStartMistakeReview: () => void;
}

export const ParentPage: React.FC<ParentPageProps> = ({
  state,
  onNavigate,
  onUpdateProfile,
  onImportState,
  onResetAll,
  onLaunchWeakPart,
  onStartMistakeReview,
}) => {
  const isVi = state.profile.language === 'vi';
  const [pinInput, setPinInput] = useState('');
  const [unlocked, setUnlocked] = useState(!state.profile.parentPin);
  const [pinError, setPinError] = useState(false);
  const [importMsg, setImportMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const { buckets, weakParts } = getSkillStats(state.attempts);
  const unresolvedCount = extractUnresolvedMistakes(state.attempts, ALL_EXAMS).length;
  const totalShields = state.attempts.reduce((s, a) => s + a.shields, 0);
  const avgPct = state.attempts.length
    ? Math.round(state.attempts.reduce((s, a) => s + a.percentage, 0) / state.attempts.length)
    : 0;

  const [nowMs] = useState(() => Date.now());
  const sevenDaysAgoMs = nowMs - 7 * 24 * 60 * 60 * 1000;
  const weeklyAttempts = state.attempts.filter((a) => new Date(a.createdAt).getTime() >= sevenDaysAgoMs);
  const weeklyAvgPct = weeklyAttempts.length
    ? Math.round(weeklyAttempts.reduce((s, a) => s + a.percentage, 0) / weeklyAttempts.length)
    : 0;
  const weeklyShields = weeklyAttempts.reduce((s, a) => s + a.shields, 0);
  const weeklyMinutes = Math.round(weeklyAttempts.reduce((s, a) => s + a.durationSeconds, 0) / 60);
  const dueVocabCount = getDueVocabIds(
    FLYERS_VOCAB.map((v) => v.id),
    state.savedVocabIds,
    state.vocabReview
  ).length;
  const completedPlanCount = state.completedPlanDays?.length || 0;
  const badgeStates = BADGE_DEFS.map((badge) => ({
    ...badge,
    isUnlocked: badge.unlocked(state),
  }));
  const unlockedBadgeCount = badgeStates.filter((b) => b.isUnlocked).length;
  const weekStartStr = new Date(sevenDaysAgoMs).toLocaleDateString('vi-VN');
  const todayStr = new Date(nowMs).toLocaleDateString('vi-VN');

  if (!unlocked) {
    return (
      <main className="max-w-md mx-auto px-4 pt-12 pb-32">
        <div className="glass-panel rounded-[28px] p-6 text-center space-y-4">
          <Lock className="w-10 h-10 text-amber-300 mx-auto" />
          <h1 className="font-display text-2xl font-extrabold text-white">Góc Phụ Huynh (Khóa PIN)</h1>
          <input
            type="password"
            maxLength={6}
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              setPinError(false);
            }}
            placeholder="Nhập mã PIN..."
            className="w-full px-4 py-3 rounded-xl bg-white text-indigo-950 font-black text-center tracking-widest"
          />
          {pinError && <p className="text-xs font-bold text-rose-300">Sai mã PIN rồi anh ơi!</p>}
          <button
            type="button"
            onClick={() => {
              if (pinInput === state.profile.parentPin) setUnlocked(true);
              else setPinError(true);
            }}
            className="w-full btn-3d btn-3d-gold py-2.5 rounded-xl font-display font-extrabold cursor-pointer"
          >
            Mở khóa
          </button>
        </div>
      </main>
    );
  }

  const handleExport = () => {
    const blob = new Blob([exportStateJson(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flyers-quest-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const next = importStateJson(String(reader.result || ''));
      if (next) {
        onImportState(next);
        setImportMsg('✅ Đã khôi phục dữ liệu thành công!');
      } else {
        setImportMsg('❌ File sao lưu không hợp lệ.');
      }
    };
    reader.readAsText(file);
  };

  const skillCards = [
    { key: 'listening' as const, label: 'Listening (Nghe)', color: '#38BDF8' },
    { key: 'reading-writing' as const, label: 'Reading & Writing', color: '#A78BFA' },
    { key: 'speaking' as const, label: 'Speaking (Nói)', color: '#FB7185' },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 pt-4 pb-16 space-y-6">
      {/* Header */}
      <section className="glass-panel rounded-[28px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-violet-500/30 border border-violet-300/40 flex items-center justify-center">
            <UserCheck className="w-6 h-6 text-sky-300" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {isVi ? 'Báo Cáo Học Tập Cho Phụ Huynh' : 'Parent Dashboard'}
            </h1>
            <p className="text-xs sm:text-sm text-purple-100/80">
              {isVi
                ? `Hồ sơ: ${state.profile.childName} • Chuỗi ${state.streakDays} ngày • ${ALL_EXAMS.length} đề có sẵn`
                : `Learner: ${state.profile.childName} • ${state.streakDays}-day streak`}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-3d btn-3d-gold px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            {isVi ? 'In báo cáo tuần (A4)' : 'Print Weekly Report'}
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Sao lưu
          </button>
          <label className="px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-4 h-4" /> Khôi phục
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>
        </div>
      </section>

      {importMsg && <p className="text-sm font-bold text-emerald-300 px-2 print:hidden">{importMsg}</p>}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 print:hidden">
        {[
          { label: 'Bài đã hoàn thành', value: state.attempts.length, Icon: CheckCircle2, color: 'text-emerald-300' },
          { label: 'Điểm trung bình', value: `${avgPct}%`, Icon: Target, color: 'text-sky-300' },
          { label: 'Tổng Khiên tích lũy', value: totalShields, Icon: Shield, color: 'text-amber-300' },
          { label: 'Từ vựng đã thuộc', value: state.masteredVocabIds.length, Icon: BookOpen, color: 'text-violet-300' },
        ].map((k) => {
          const Icon = k.Icon;
          return (
            <div key={k.label} className="glass-panel rounded-2xl p-4 sm:p-5">
              <Icon className={`w-5 h-5 ${k.color}`} />
              <p className="font-display text-3xl font-extrabold text-white mt-2 tabular-nums">{k.value}</p>
              <p className="text-xs font-bold text-slate-400 mt-0.5">{k.label}</p>
            </div>
          );
        })}
      </div>

      {/* Skill Mastery + Weak Part Recommendation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 print:hidden">
        <section className="glass-panel rounded-3xl p-5 space-y-4">
          <h2 className="font-display text-xl font-extrabold text-white">Tiến độ theo từng kỹ năng</h2>
          {skillCards.map((sc) => {
            const b = buckets[sc.key];
            const pct = b.total > 0 ? Math.round((b.score / b.total) * 100) : 0;
            return (
              <div key={sc.key} className="space-y-1.5">
                <div className="flex justify-between text-xs sm:text-sm font-extrabold">
                  <span className="text-white">{sc.label}</span>
                  <span className="text-amber-200">
                    {b.total > 0 ? `${b.score}/${b.total} (${pct}%)` : 'Chưa luyện'}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: sc.color }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        <section className="glass-panel rounded-3xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-300" />
              Gợi ý ôn tập trọng tâm cho bé
            </h2>
            {unresolvedCount > 0 && (
              <button
                type="button"
                onClick={onStartMistakeReview}
                className="btn-3d btn-3d-gold px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ôn {unresolvedCount} câu hay sai
              </button>
            )}
          </div>
          {weakParts.length === 0 ? (
            <p className="text-sm text-purple-100/80">
              Khi bé làm ít nhất 1 bài thi, hệ thống sẽ tự phân tích chính xác Part nào cần ôn lại nhất!
            </p>
          ) : (
            <div className="space-y-2.5">
              {weakParts.slice(0, 3).map((wp) => (
                <div
                  key={wp.tag}
                  className="rounded-2xl bg-white/5 border border-white/10 p-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-black text-amber-300">{wp.tag} • {wp.pct}%</span>
                    <p className="text-sm font-bold text-white truncate">{wp.titleVi}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchWeakPart(wp.tag)}
                    className="btn-3d btn-3d-mint px-3 py-1.5 rounded-xl text-xs font-extrabold shrink-0 cursor-pointer"
                  >
                    Luyện lại
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Badge Room (Phòng Huy Hiệu) */}
      <section className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-300" />
            {isVi ? 'Phòng Huy Hiệu Thành Tích' : 'Achievement Badge Room'}
          </h2>
          <span className="text-xs font-extrabold text-amber-300 tabular-nums">
            {unlockedBadgeCount}/{BADGE_DEFS.length} {isVi ? 'đã mở khóa' : 'unlocked'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {badgeStates.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl p-3.5 border text-center flex flex-col items-center gap-1.5 transition-all ${
                badge.isUnlocked
                  ? 'bg-gradient-to-b from-amber-400/20 to-emerald-500/10 border-amber-300/45 shadow-lg shadow-amber-500/10'
                  : 'bg-white/[0.03] border-white/10 opacity-55 grayscale'
              }`}
            >
              <span className="text-3xl leading-none" aria-hidden="true">
                {badge.icon}
              </span>
              <p className="text-xs font-extrabold text-white leading-snug mt-1">
                {isVi ? badge.titleVi : badge.titleEn}
              </p>
              <p className="text-[11px] text-slate-300/85 leading-snug">
                {badge.descVi}
              </p>
              <span
                className={`mt-auto pt-1 text-[10px] font-black uppercase tracking-wider ${
                  badge.isUnlocked ? 'text-emerald-300' : 'text-slate-400'
                }`}
              >
                {badge.isUnlocked ? (isVi ? 'Đã đạt' : 'Unlocked') : (isVi ? 'Chưa mở' : 'Locked')}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Attempt History */}
      <section className="glass-panel rounded-3xl p-5 space-y-3 print:hidden">
        <h2 className="font-display text-xl font-extrabold text-white">Lịch sử làm bài gần đây</h2>
        {state.attempts.length === 0 ? (
          <p className="text-sm text-purple-200/75">Chưa có bài làm nào.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="text-purple-200 border-b border-white/10">
                  <th className="py-2 pr-3">Ngày</th>
                  <th className="py-2 pr-3">Đề thi</th>
                  <th className="py-2 pr-3">Điểm</th>
                  <th className="py-2 pr-3">Khiên</th>
                  <th className="py-2 pr-3">Thời gian</th>
                  <th className="py-2">Xem lại</th>
                </tr>
              </thead>
              <tbody>
                {state.attempts.slice(0, 12).map((a) => (
                  <tr key={a.id} className="border-b border-white/5">
                    <td className="py-2.5 pr-3 whitespace-nowrap text-purple-200">
                      {new Date(a.createdAt).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="py-2.5 pr-3 font-bold text-white">{a.examTitle}</td>
                    <td className="py-2.5 pr-3 font-black text-sky-300">
                      {a.score}/{a.total} ({a.percentage}%)
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="inline-flex items-center gap-1 text-amber-300 font-black">
                        <Shield className="w-4 h-4 fill-amber-400 text-amber-400" />
                        {a.shields}/5
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-purple-200">{formatTime(a.durationSeconds)}</td>
                    <td className="py-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'result', attemptId: a.id })}
                        className="px-3 py-1 rounded-full bg-white/12 hover:bg-white/25 text-xs font-extrabold cursor-pointer"
                      >
                        Đáp án
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Settings */}
      <section className="glass-panel rounded-3xl p-5 space-y-4 print:hidden">
        <h2 className="font-display text-xl font-extrabold text-white">Cài đặt học tập cho bé</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <label className="space-y-1">
            <span className="text-xs font-bold text-purple-200">Tên của bé</span>
            <input
              value={state.profile.childName}
              onChange={(e) => onUpdateProfile({ childName: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-white text-indigo-950 font-bold"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-bold text-purple-200">Mục tiêu mỗi ngày (phút)</span>
            <input
              type="number"
              min={5}
              max={120}
              value={state.profile.dailyGoalMinutes}
              onChange={(e) => onUpdateProfile({ dailyGoalMinutes: Number(e.target.value) || 20 })}
              className="w-full px-3 py-2 rounded-xl bg-white text-indigo-950 font-bold"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-bold text-purple-200">Tốc độ giọng đọc mặc định</span>
            <select
              value={state.profile.audioRate}
              onChange={(e) => onUpdateProfile({ audioRate: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl bg-white text-indigo-950 font-bold"
            >
              <option value={0.78}>Chậm (0.8x)</option>
              <option value={0.92}>Vừa phải chuẩn thi (0.9x)</option>
              <option value={1.08}>Nhanh (1.1x)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-xs font-bold text-purple-200">Khóa PIN Phụ huynh (để trống = tắt)</span>
            <input
              type="password"
              maxLength={6}
              value={state.profile.parentPin}
              onChange={(e) => onUpdateProfile({ parentPin: e.target.value })}
              placeholder="Ví dụ: 1234"
              className="w-full px-3 py-2 rounded-xl bg-white text-indigo-950 font-bold"
            />
          </label>
        </div>

        <div className="pt-3 border-t border-white/10 flex flex-wrap justify-between items-center gap-3">
          <p className="text-xs text-slate-400">
            Dữ liệu lưu tự động trên trình duyệt máy này — không gửi đi đâu, không quảng cáo.
          </p>
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-rose-300">Xóa toàn bộ tiến độ?</span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold cursor-pointer"
              >
                Xác nhận xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold cursor-pointer"
              >
                Hủy
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/25 text-rose-200 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <RotateCcw className="w-3.5 h-3.5" /> Đặt lại dữ liệu
            </button>
          )}
        </div>
      </section>

      {/* Printable A4 Weekly Parent Progress Report */}
      <section className="print-certificate hidden print:block bg-white text-slate-900 rounded-2xl p-8 border-2 border-slate-300 space-y-6">
        <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-700">
              Flyers Quest · Cambridge A2 Flyers
            </p>
            <h1 className="text-2xl font-black text-slate-900 mt-1">
              BÁO CÁO TIẾN ĐỘ TUẦN CHO PHỤ HUYNH
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Học sinh: <strong className="text-slate-900">{state.profile.childName}</strong> · Giai đoạn:{' '}
              {weekStartStr} – {todayStr}
            </p>
          </div>
          <div className="text-right text-xs text-slate-600">
            <p className="font-bold text-slate-900">Ngày in: {todayStr}</p>
            <p>Chuỗi học: {state.streakDays} ngày liên tiếp</p>
            <p>Lộ trình 30 ngày: {completedPlanCount}/{STUDY_PLAN_30.length} ngày</p>
          </div>
        </div>

        {/* Weekly KPI Summary */}
        <div className="grid grid-cols-4 gap-3 text-center">
          <div className="border border-slate-300 rounded-xl p-3">
            <p className="text-2xl font-black text-slate-900">{weeklyAttempts.length}</p>
            <p className="text-[11px] font-bold text-slate-600 uppercase mt-0.5">Bài làm 7 ngày</p>
          </div>
          <div className="border border-slate-300 rounded-xl p-3">
            <p className="text-2xl font-black text-slate-900">{weeklyAvgPct}%</p>
            <p className="text-[11px] font-bold text-slate-600 uppercase mt-0.5">Điểm TB tuần</p>
          </div>
          <div className="border border-slate-300 rounded-xl p-3">
            <p className="text-2xl font-black text-amber-700">{weeklyShields}</p>
            <p className="text-[11px] font-bold text-slate-600 uppercase mt-0.5">Khiên tuần này</p>
          </div>
          <div className="border border-slate-300 rounded-xl p-3">
            <p className="text-2xl font-black text-emerald-700">{weeklyMinutes} phút</p>
            <p className="text-[11px] font-bold text-slate-600 uppercase mt-0.5">Thời gian luyện</p>
          </div>
        </div>

        {/* Vocab & Skill Mastery */}
        <div className="grid grid-cols-2 gap-5">
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-2">
              Năng lực theo kỹ năng (Tích lũy)
            </h2>
            <table className="w-full text-xs border border-slate-300">
              <thead className="bg-slate-100">
                <tr>
                  <th className="text-left p-2 border-b border-slate-300">Kỹ năng</th>
                  <th className="text-right p-2 border-b border-slate-300">Kết quả</th>
                  <th className="text-right p-2 border-b border-slate-300">Tỷ lệ</th>
                </tr>
              </thead>
              <tbody>
                {skillCards.map((sc) => {
                  const b = buckets[sc.key];
                  const pct = b.total > 0 ? Math.round((b.score / b.total) * 100) : 0;
                  return (
                    <tr key={sc.key} className="border-b border-slate-200">
                      <td className="p-2 font-bold">{sc.label}</td>
                      <td className="p-2 text-right tabular-nums">
                        {b.total > 0 ? `${b.score}/${b.total}` : '—'}
                      </td>
                      <td className="p-2 text-right font-black tabular-nums">
                        {b.total > 0 ? `${pct}%` : 'Chưa luyện'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-2">
              Từ vựng & Huy hiệu
            </h2>
            <div className="border border-slate-300 rounded-xl p-3 space-y-2 text-xs">
              <p>
                Từ vựng đã thuộc: <strong>{state.masteredVocabIds.length}/{FLYERS_VOCAB.length}</strong> từ
              </p>
              <p>
                Từ cần ôn lại hôm nay (Leitner): <strong>{dueVocabCount}</strong> từ
              </p>
              <p>
                Huy hiệu đã mở khóa: <strong>{unlockedBadgeCount}/{BADGE_DEFS.length}</strong>
              </p>
              {unlockedBadgeCount > 0 && (
                <p className="text-slate-700">
                  {badgeStates
                    .filter((b) => b.isUnlocked)
                    .map((b) => `${b.icon} ${b.titleVi}`)
                    .join(' · ')}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Last 7 Days Attempt Log */}
        <div>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-2">
            Chi tiết bài làm trong 7 ngày gần nhất
          </h2>
          {weeklyAttempts.length === 0 ? (
            <p className="text-xs text-slate-600 italic border border-slate-200 rounded-xl p-3">
              Chưa có bài thi nào trong 7 ngày qua. Phụ huynh có thể cùng bé chọn 1 bài trong Lộ trình 15–20 phút/ngày.
            </p>
          ) : (
            <table className="w-full text-xs border border-slate-300">
              <thead className="bg-slate-100">
                <tr>
                  <th className="text-left p-2 border-b border-slate-300">Ngày</th>
                  <th className="text-left p-2 border-b border-slate-300">Đề thi</th>
                  <th className="text-right p-2 border-b border-slate-300">Điểm</th>
                  <th className="text-right p-2 border-b border-slate-300">Khiên</th>
                  <th className="text-right p-2 border-b border-slate-300">Thời gian</th>
                </tr>
              </thead>
              <tbody>
                {weeklyAttempts.slice(0, 15).map((a) => (
                  <tr key={a.id} className="border-b border-slate-200">
                    <td className="p-2 whitespace-nowrap">{new Date(a.createdAt).toLocaleDateString('vi-VN')}</td>
                    <td className="p-2 font-bold">{a.examTitle}</td>
                    <td className="p-2 text-right tabular-nums">
                      {a.score}/{a.total} ({a.percentage}%)
                    </td>
                    <td className="p-2 text-right font-bold tabular-nums">{a.shields}/5</td>
                    <td className="p-2 text-right tabular-nums">{formatTime(a.durationSeconds)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Weak Part Guidance */}
        <div className="border border-amber-400 bg-amber-50 rounded-xl p-4">
          <h2 className="text-xs font-black uppercase tracking-wider text-amber-900 mb-1.5">
            Gợi ý trọng tâm ôn tập tuần tới
          </h2>
          {weakParts.length === 0 ? (
            <p className="text-xs text-amber-900">
              Khuyến khích bé hoàn thành ít nhất 3 bài ngắn mỗi tuần (15–20 phút/ngày) để hệ thống phân tích chính xác Part cần cải thiện.
            </p>
          ) : (
            <ul className="list-disc pl-5 text-xs text-amber-950 space-y-1">
              {weakParts.slice(0, 3).map((wp) => (
                <li key={wp.tag}>
                  <strong>{wp.tag}</strong> ({wp.pct}%): {wp.titleVi}
                </li>
              ))}
            </ul>
          )}
          {unresolvedCount > 0 && (
            <p className="text-xs text-amber-900 mt-2">
              Hiện còn <strong>{unresolvedCount}</strong> câu hay sai cần ôn lại trong mục Sổ tay lỗi sai.
            </p>
          )}
        </div>

        {/* Footer Signature Row */}
        <div className="pt-4 border-t border-slate-300 flex justify-between text-xs text-slate-600">
          <span>Chữ ký phụ huynh: ________________________</span>
          <span>Nhận xét / Khen thưởng tuần này: ________________________</span>
        </div>
      </section>
    </main>
  );
};
