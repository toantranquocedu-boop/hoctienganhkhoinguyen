import React from 'react';

interface MascotProps {
  mood?: 'idle' | 'happy' | 'cheer' | 'think';
  hatId?: string;
  size?: number;
  className?: string;
}

export const Mascot: React.FC<MascotProps> = ({
  mood = 'idle',
  hatId = 'none',
  size = 84,
  className = '',
}) => {
  const isHappy = mood === 'happy' || mood === 'cheer';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      aria-label="Milo the space fox mascot"
    >
      <defs>
        <linearGradient id="miloCape" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF5E5B" />
          <stop offset="100%" stopColor="#D6324A" />
        </linearGradient>
        <linearGradient id="miloFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB84D" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id="miloVisor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* Flowing cape */}
      <path
        d={
          mood === 'cheer'
            ? 'M34 68 C16 74 10 92 24 102 C36 96 42 86 48 82 Z'
            : 'M38 72 C20 82 18 98 30 106 C42 100 48 88 52 84 Z'
        }
        fill="url(#miloCape)"
      />
      <path
        d="M82 72 C100 82 102 98 90 106 C78 100 72 88 68 84 Z"
        fill="url(#miloCape)"
      />

      {/* Body suit */}
      <ellipse cx="60" cy="88" rx="23" ry="19" fill="#EEF2FF" stroke="#312E81" strokeWidth="2.5" />
      <rect x="49" y="80" width="22" height="15" rx="6" fill="#38BDF8" opacity="0.9" />
      {/* Tiny star emblem on chest */}
      <path
        d="M60 82 l2 4 4.5.5-3.2 3 .8 4.4-4.1-2.2-4.1 2.2.8-4.4-3.2-3 4.5-.5z"
        fill="#FFB830"
      />

      {/* Space boots */}
      <ellipse cx="48" cy="106" rx="9" ry="6" fill="#312E81" />
      <ellipse cx="72" cy="106" rx="9" ry="6" fill="#312E81" />

      {/* Arms */}
      {mood === 'cheer' ? (
        <>
          <path d="M39 80 Q24 62 28 50" stroke="#EEF2FF" strokeWidth="11" strokeLinecap="round" fill="none" />
          <circle cx="28" cy="49" r="6" fill="#F97316" />
          <path d="M81 80 Q96 62 92 50" stroke="#EEF2FF" strokeWidth="11" strokeLinecap="round" fill="none" />
          <circle cx="92" cy="49" r="6" fill="#F97316" />
        </>
      ) : (
        <>
          <path d="M39 82 Q29 88 30 96" stroke="#EEF2FF" strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx="30" cy="97" r="5.5" fill="#F97316" />
          <path d="M81 82 Q91 88 90 96" stroke="#EEF2FF" strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx="90" cy="97" r="5.5" fill="#F97316" />
        </>
      )}

      {/* Fox Ears */}
      <polygon points="36,42 28,16 50,30" fill="url(#miloFur)" stroke="#7C2D12" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="37,37 33,22 46,31" fill="#FFF7ED" />
      <polygon points="84,42 92,16 70,30" fill="url(#miloFur)" stroke="#7C2D12" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="83,37 87,22 74,31" fill="#FFF7ED" />

      {/* Head */}
      <ellipse cx="60" cy="52" rx="28" ry="25" fill="url(#miloFur)" stroke="#7C2D12" strokeWidth="2.5" />
      {/* Cream cheeks */}
      <path d="M35 55 Q46 74 60 72 Q74 74 85 55 Q72 60 60 54 Q48 60 35 55 Z" fill="#FFFBEB" />

      {/* Eyes */}
      {isHappy ? (
        <>
          <path d="M44 50 Q50 43 55 50" fill="none" stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M65 50 Q70 43 76 50" fill="none" stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="49" cy="49" r="5" fill="#1E1B4B" />
          <circle cx="47.5" cy="47.2" r="1.8" fill="#FFFFFF" />
          <circle cx="71" cy="49" r="5" fill="#1E1B4B" />
          <circle cx="69.5" cy="47.2" r="1.8" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx="42" cy="56" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.55" />
      <ellipse cx="78" cy="56" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.55" />

      {/* Nose & smile */}
      <ellipse cx="60" cy="55" rx="3.5" ry="2.6" fill="#312E81" />
      <path
        d={isHappy ? 'M52 60 Q60 68 68 60' : 'M55 60 Q60 65 65 60'}
        fill={isHappy ? '#FB7185' : 'none'}
        stroke="#312E81"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Transparent astronaut helmet glass */}
      <circle cx="60" cy="52" r="32" fill="url(#miloVisor)" stroke="#E0F2FE" strokeWidth="2.5" />
      <path d="M38 35 Q45 27 56 26" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

      {/* Unlockable Hats & Accessories */}
      {hatId === 'star-pin' && (
        <path
          d="M60 15 l3 6 6.5.8-4.7 4.5 1.1 6.5-5.9-3.1-5.9 3.1 1.1-6.5-4.7-4.5 6.5-.8z"
          fill="#FFB830"
          stroke="#92400E"
          strokeWidth="1.5"
        />
      )}
      {hatId === 'crown' && (
        <g transform="translate(0,-3)">
          <path
            d="M42 25 L46 9 L55 18 L60 7 L65 18 L74 9 L78 25 Z"
            fill="#FFD447"
            stroke="#92400E"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="14" r="2.2" fill="#FF5E5B" />
          <circle cx="48" cy="16" r="1.8" fill="#38BDF8" />
          <circle cx="72" cy="16" r="1.8" fill="#34D399" />
        </g>
      )}
      {hatId === 'grad-cap' && (
        <g transform="translate(0,-2)">
          <polygon points="60,4 86,16 60,26 34,16" fill="#1E1B4B" stroke="#6366F1" strokeWidth="1.8" />
          <rect x="46" y="20" width="28" height="8" rx="3" fill="#312E81" />
          <path d="M84 16 L84 30" stroke="#FFB830" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="84" cy="31" r="2.8" fill="#FFB830" />
        </g>
      )}
      {hatId === 'wizard' && (
        <g transform="translate(0,-2)">
          <ellipse cx="60" cy="24" rx="26" ry="6" fill="#5B21B6" stroke="#C4B5FD" strokeWidth="1.5" />
          <path d="M44 23 L62 1 L76 23 Z" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="1.5" />
          <circle cx="58" cy="15" r="2.5" fill="#FFB830" />
          <circle cx="66" cy="18" r="1.6" fill="#38BDF8" />
        </g>
      )}
      {hatId === 'headphone' && (
        <g>
          <path d="M27 50 Q27 16 60 16 Q93 16 93 50" fill="none" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="20" y="42" width="11" height="22" rx="5.5" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="1.8" />
          <rect x="89" y="42" width="11" height="22" rx="5.5" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="1.8" />
        </g>
      )}
    </svg>
  );
};
