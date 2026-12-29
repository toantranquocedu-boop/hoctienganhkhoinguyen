import React, { useState } from 'react';
import {
  AlertTriangle,
  Download,
  Lock,
  RotateCcw,
  Shield,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import type { AppRoute, AppState } from '../types';
import { ALL_EXAMS } from '../data/exams-mock';
import {
  exportStateJson,
  getSkillStats,
  importStateJson,
} from '../utils/storage';
import { formatTime } from '../utils/scoring';

interface ParentPageProps {
  state: AppState;
  onNavigate: (route: AppRoute) => void;
  onUpdateProfile: (patch: Partial<AppState['profile']>) => void;
  onImportState: (next: AppState) => void;
  onResetAll: () => void;
  onLaunchWeakPart: (flyersPartTag: string) => void;
}

export const ParentPage: React.FC<ParentPageProps> = ({
  state,
  onNavigate,
  onUpdateProfile,
  onImportState,
  onResetAll,
  onLaunchWeakPart,
}) => {
  const isVi = state.profile.language === 'vi';
  const [pinInput, setPinInput] = useState('');
  const [unlocked, setUnlocked] = useState(!state.profile.parentPin);
  const [pinError, setPinError] = useState(false);
  const [importMsg, setImportMsg] = useState('');

  const { buckets, weakParts } = getSkillStats(state.attempts);
  const totalShields = state.attempts.reduce((s, a) => s + a.shields, 0);
  const avgPct = state.attempts.length
    ? Math.round(state.attempts.reduce((s, a) => s + a.percentage, 0) / state.attempts.length)
    : 0;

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
    <main className="max-w-6xl mx-auto px-4 pt-4 pb-44 space-y-6">
      {/* Header */}
      <section className="glass-panel rounded-[28px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
        <div className="flex gap-2">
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

      {importMsg && <p className="text-sm font-bold text-emerald-300 px-2">{importMsg}</p>}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Bài đã hoàn thành', value: state.attempts.length, icon: '📝' },
          { label: 'Điểm trung bình', value: `${avgPct}%`, icon: '🎯' },
          { label: 'Tổng Khiên tích lũy', value: totalShields, icon: '🛡️' },
          { label: 'Từ vựng đã thuộc', value: state.masteredVocabIds.length, icon: '📚' },
        ].map((k) => (
          <div key={k.label} className="glass-panel rounded-3xl p-4">
            <span className="text-2xl">{k.icon}</span>
            <p className="font-display text-3xl font-extrabold text-white mt-1">{k.value}</p>
            <p className="text-xs font-bold text-purple-200">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Skill Mastery + Weak Part Recommendation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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
          <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-300" />
            Gợi ý ôn tập trọng tâm cho bé
          </h2>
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

      {/* Attempt History */}
      <section className="glass-panel rounded-3xl p-5 space-y-3">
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
      <section className="glass-panel rounded-3xl p-5 space-y-4">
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

        <div className="rounded-2xl bg-indigo-500/15 border border-indigo-400/35 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-extrabold text-base text-white">
                ✨ AI Chấm Writing & Speaking (Tùy chọn — Gemini API)
              </h3>
              <p className="text-xs text-purple-100/80">
                Key chỉ lưu riêng trên trình duyệt máy này. Khi để trống, app vẫn có chế độ chấm nhanh Offline miễn phí!
              </p>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${state.profile.geminiApiKey ? 'bg-emerald-400 text-emerald-950' : 'bg-white/15 text-purple-100'}`}>
              {state.profile.geminiApiKey ? 'ĐÃ BẬT AI GEMINI' : 'Đang dùng Offline'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <label className="space-y-1 sm:col-span-2">
              <span className="text-xs font-bold text-purple-200">Gemini API Key</span>
              <input
                type="password"
                value={state.profile.geminiApiKey || ''}
                onChange={(e) => onUpdateProfile({ geminiApiKey: e.target.value })}
                placeholder="Dán AIza... vào đây (từ aistudio.google.com)"
                className="w-full px-3 py-2 rounded-xl bg-white text-indigo-950 font-bold"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-purple-200">Mô hình AI</span>
              <select
                value={state.profile.geminiModel || 'gemini-2.5-flash'}
                onChange={(e) => onUpdateProfile({ geminiModel: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white text-indigo-950 font-bold"
              >
                <option value="gemini-2.5-flash">gemini-2.5-flash (Nhanh)</option>
                <option value="gemini-2.5-pro">gemini-2.5-pro (Kỹ hơn)</option>
                <option value="gemini-2.0-flash">gemini-2.0-flash</option>
              </select>
            </label>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex flex-wrap justify-between items-center gap-3">
          <p className="text-xs text-purple-200/80">
            Dữ liệu lưu tự động trên trình duyệt máy này — không gửi đi đâu, không quảng cáo.
          </p>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Anh chắc chắn muốn xóa toàn bộ tiến độ để làm lại từ đầu chứ?')) {
                onResetAll();
              }
            }}
            className="px-3.5 py-2 rounded-full bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <RotateCcw className="w-3.5 h-3.5" /> Đặt lại dữ liệu
          </button>
        </div>
      </section>
    </main>
  );
};
