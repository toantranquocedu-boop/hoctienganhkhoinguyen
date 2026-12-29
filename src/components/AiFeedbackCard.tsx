import React from 'react';
import { Shield, Sparkles } from 'lucide-react';
import type { AiFeedback } from '../types';

interface AiFeedbackCardProps {
  feedback: AiFeedback;
  isVi: boolean;
}

export const AiFeedbackCard: React.FC<AiFeedbackCardProps> = ({ feedback, isVi }) => {
  return (
    <div className="rounded-2xl border-2 border-indigo-300 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-3.5 space-y-3 text-slate-900 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[11px] font-black">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          {feedback.source === 'gemini'
            ? 'AI Gemini Chấm Bài'
            : isVi
            ? 'Nhận xét nhanh (Offline)'
            : 'Quick Local Coach'}
        </span>

        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <Shield
              key={n}
              className={`w-4 h-4 ${
                n <= feedback.shields
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-slate-300 fill-slate-100'
              }`}
            />
          ))}
          <span className="ml-1 text-xs font-black text-indigo-900">
            {feedback.shields}/5 Khiên
          </span>
        </div>
      </div>

      <p className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
        {feedback.summaryVi}
      </p>

      {/* Score bars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {feedback.scores.map((s) => {
          const pct = Math.round((s.value / Math.max(1, s.max)) * 100);
          return (
            <div key={s.label} className="rounded-xl bg-white border border-indigo-100 p-2">
              <div className="flex justify-between text-[11px] font-extrabold text-slate-700 mb-1">
                <span className="truncate">{s.label}</span>
                <span className="text-indigo-700">
                  {s.value}/{s.max}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${pct}%`,
                    background: pct >= 80 ? '#22C55E' : pct >= 55 ? '#F59E0B' : '#EF4444',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Corrections */}
      {feedback.corrections.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-black text-rose-700 uppercase">Gợi ý sửa lỗi nhỏ:</p>
          {feedback.corrections.map((c, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white border border-rose-100 px-2.5 py-1.5 text-xs space-y-0.5"
            >
              <p className="font-bold">
                <span className="text-rose-600 line-through mr-1.5">{c.original}</span>
                <span className="text-emerald-700 font-extrabold">→ {c.better}</span>
              </p>
              <p className="text-[11px] text-slate-600 font-semibold">{c.reasonVi}</p>
            </div>
          ))}
        </div>
      )}

      {/* Upgraded Model Answer */}
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-xs">
        <p className="font-black text-emerald-900 mb-0.5">✨ Phiên bản mẫu đạt 5 Khiên:</p>
        <p className="font-semibold text-emerald-950 italic leading-relaxed">
          “{feedback.improvedAnswer}”
        </p>
      </div>

      <p className="text-xs font-extrabold text-indigo-800">🌟 {feedback.encouragementVi}</p>
    </div>
  );
};
