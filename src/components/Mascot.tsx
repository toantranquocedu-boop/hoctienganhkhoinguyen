import React, { useState } from 'react';
import miloImg from '../assets/images/milo_fox_mascot_1798552119501.jpg';

interface MascotProps {
  mood?: 'idle' | 'happy' | 'cheer' | 'think';
  hatId?: string;
  size?: number;
  className?: string;
}

/**
 * Illustrated storybook Milo the Space Fox medallion with unlockable hat overlays
 * and a clean vector fallback if the image ever fails to load.
 */
export const Mascot: React.FC<MascotProps> = ({
  mood = 'idle',
  hatId = 'none',
  size = 84,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const ringClass =
    mood === 'cheer'
      ? 'ring-2 ring-amber-300 shadow-[0_8px_24px_rgba(245,158,11,0.42)]'
      : mood === 'think'
      ? 'ring-2 ring-sky-300/80 shadow-[0_8px_22px_rgba(56,189,248,0.32)]'
      : 'ring-2 ring-amber-200/75 shadow-[0_8px_22px_rgba(2,6,23,0.5)]';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label="Milo the space fox mascot"
    >
      {/* Circular illustrated portrait frame */}
      <div
        className={`w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#1a274f] to-[#0c1429] ${ringClass} relative`}
      >
        {!imgFailed ? (
          <img
            src={miloImg}
            alt="Milo the space fox explorer"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top scale-[1.06]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-500/30 via-indigo-900 to-slate-950">
            <svg viewBox="0 0 64 64" className="w-3/4 h-3/4" aria-hidden="true">
              <polygon points="16,28 12,10 28,20" fill="#F97316" />
              <polygon points="48,28 52,10 36,20" fill="#F97316" />
              <circle cx="32" cy="36" r="18" fill="#FB923C" />
              <path d="M18 39 Q32 52 46 39 Q32 43 18 39 Z" fill="#FFFBEB" />
              <circle cx="25" cy="33" r="2.8" fill="#0F172A" />
              <circle cx="39" cy="33" r="2.8" fill="#0F172A" />
              <ellipse cx="32" cy="38" rx="3" ry="2" fill="#0F172A" />
            </svg>
          </div>
        )}
        {/* Subtle inner glass rim highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" />
      </div>

      {/* Unlockable Hat / Accessory Overlays positioned cleanly above frame */}
      {hatId === 'crown' && (
        <svg
          viewBox="0 0 48 28"
          className="pointer-events-none absolute -top-[18%] left-1/2 -translate-x-1/2 w-[54%] drop-shadow-[0_3px_6px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <path
            d="M6 24 L10 7 L19 16 L24 4 L29 16 L38 7 L42 24 Z"
            fill="#FBBF24"
            stroke="#78350F"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="14" r="2.5" fill="#F43F5E" />
          <circle cx="13" cy="16" r="2" fill="#38BDF8" />
          <circle cx="35" cy="16" r="2" fill="#10B981" />
        </svg>
      )}

      {hatId === 'grad-cap' && (
        <svg
          viewBox="0 0 56 30"
          className="pointer-events-none absolute -top-[20%] left-1/2 -translate-x-1/2 w-[62%] drop-shadow-[0_3px_6px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <polygon points="28,3 52,13 28,22 4,13" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.6" />
          <rect x="16" y="17" width="24" height="7" rx="3" fill="#0F172A" />
          <path d="M49 13 L49 25" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="49" cy="26" r="2.5" fill="#FBBF24" />
        </svg>
      )}

      {hatId === 'wizard' && (
        <svg
          viewBox="0 0 56 36"
          className="pointer-events-none absolute -top-[28%] left-1/2 -translate-x-1/2 w-[60%] drop-shadow-[0_4px_8px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <ellipse cx="28" cy="29" rx="24" ry="5.5" fill="#4338CA" stroke="#C7D2FE" strokeWidth="1.5" />
          <path d="M13 28 L29 3 L43 28 Z" fill="#4F46E5" stroke="#C7D2FE" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M27 14 l1.8 3.6 4 .5-2.9 2.7.7 3.9-3.6-1.9-3.6 1.9.7-3.9-2.9-2.7 4-.5z" fill="#FDE047" />
        </svg>
      )}

      {hatId === 'headphone' && (
        <svg
          viewBox="0 0 64 40"
          className="pointer-events-none absolute -top-[10%] left-1/2 -translate-x-1/2 w-[108%] drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)]"
          aria-hidden="true"
        >
          <path d="M8 32 C8 8 56 8 56 32" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="2" y="24" width="9" height="16" rx="4.5" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.5" />
          <rect x="53" y="24" width="9" height="16" rx="4.5" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.5" />
        </svg>
      )}

      {hatId === 'star-pin' && (
        <svg
          viewBox="0 0 28 28"
          className="pointer-events-none absolute -top-[8%] -right-[4%] w-[30%] drop-shadow-[0_2px_6px_rgba(245,158,11,0.75)]"
          aria-hidden="true"
        >
          <path
            d="M14 2 l3.4 7 7.6 1.1-5.5 5.3 1.3 7.6L14 19.4 7.2 23l1.3-7.6L3 10.1 10.6 9z"
            fill="#FBBF24"
            stroke="#78350F"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
};
