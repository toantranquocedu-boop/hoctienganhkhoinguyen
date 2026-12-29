import React, { useState } from 'react';
import { Check, Clock, Play, Sparkles, X } from 'lucide-react';
import type { Exam, ExamMode } from '../types';

interface ModeModalProps {
  exam: Exam;
  isVi: boolean;
  onClose: () => void;
  onStart: (mode: ExamMode, partIds: string[]) => void;
}

export const ModeModal: React.FC<ModeModalProps> = ({ exam, isVi, onClose, onStart }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(exam.parts.map((p) => p.id));

  const togglePart = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0620]/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-[28px] bg-[#241655] border-2 border-white/20 shadow-2xl overflow-hidden text-white">
        <div className="px-6 py-4 bg-gradient-to-r from-[#5B35D5] to-[#7C3AED] flex items-start justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[11px] font-black mb-1">
              {exam.badgeTag || exam.level}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
              {isVi ? exam.titleVi : exam.title}
            </h2>
            <p className="text-xs text-purple-100 mt-0.5">{exam.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Option 1: Full Timed Test */}
          <div className="rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/15 border border-amber-400/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-extrabold text-amber-200 flex items-center gap-1.5">
                <Clock className="w-5 h-5" />
                {isVi ? 'Chế độ Thi thử (Bấm giờ)' : 'Mock Test Mode (Timed)'}
              </h3>
              <p className="text-xs text-amber-50/90 mt-1">
                {isVi
                  ? `Làm trọn bộ ${exam.parts.length} phần trong ${exam.recommendedMinutes} phút giống kỳ thi Cambridge thật.`
                  : `Take all ${exam.parts.length} parts in ${exam.recommendedMinutes} minutes under real exam timing.`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStart('test', exam.parts.map((p) => p.id))}
              className="btn-3d btn-3d-gold px-5 py-2.5 rounded-2xl font-display font-extrabold text-sm flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              {isVi ? 'Thi thử ngay' : 'Start Test'}
            </button>
          </div>

          {/* Option 2: Practice Specific Parts */}
          <div className="rounded-2xl bg-white/5 border border-white/15 p-4 space-y-3">
            <div>
              <h3 className="font-display text-lg font-extrabold text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-5 h-5" />
                {isVi ? 'Chế độ Luyện tập (Chọn từng phần)' : 'Practice Mode (Pick parts)'}
              </h3>
              <p className="text-xs text-purple-100/80 mt-0.5">
                {isVi
                  ? 'Thoải mái nghe lại, bật xem lời thoại/gợi ý và chấm giải thích chi tiết từng câu.'
                  : 'Relaxed pacing with transcript toggle and detailed explanations.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
              {exam.parts.map((p) => {
                const checked = selectedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => togglePart(p.id)}
                    className={`text-left px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                        : 'bg-white/5 border-white/10 text-purple-200/75 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        checked ? 'bg-emerald-400 text-emerald-950' : 'bg-white/10'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className="leading-snug line-clamp-2">
                      <span className="text-sky-300">{p.partLabel}:</span> {isVi ? p.titleVi : p.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onStart('practice', selectedIds)}
              className="w-full btn-3d btn-3d-mint py-2.5 rounded-2xl font-display font-extrabold text-sm cursor-pointer"
            >
              {isVi
                ? `Luyện tập ${selectedIds.length} phần đã chọn`
                : `Practice ${selectedIds.length} selected part(s)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
