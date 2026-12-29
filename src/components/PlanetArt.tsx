import React from 'react';
import type { SkillCategory } from '../types';

interface PlanetArtProps {
  worldId: SkillCategory;
  size?: number;
}

/**
 * Glossy multi-layer 3D-shaded planets with proper back-ring / sphere / front-ring depth,
 * specular glass highlights, atmospheric rim glows, and orbiting satellites.
 */
export const PlanetArt: React.FC<PlanetArtProps> = ({ worldId, size = 184 }) => {
  switch (worldId) {
    case 'listening':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" className="drop-shadow-[0_22px_34px_rgba(14,165,233,0.48)]">
          <defs>
            <radialGradient id="pl3dListen" cx="32%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="28%" stopColor="#38BDF8" />
              <stop offset="68%" stopColor="#0369A1" />
              <stop offset="100%" stopColor="#082F49" />
            </radialGradient>
            <linearGradient id="ringListen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.15" />
              <stop offset="35%" stopColor="#BAE6FD" stopOpacity="0.92" />
              <stop offset="70%" stopColor="#FFB830" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="hpBand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE082" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="hpCup" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF8A80" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
            <clipPath id="clipListen"><circle cx="100" cy="100" r="58" /></clipPath>
          </defs>
          {/* Back ring arc */}
          <path d="M16 106 A86 22 -14 0 1 184 94" fill="none" stroke="url(#ringListen)" strokeWidth="11" strokeLinecap="round" opacity="0.55" />
          {/* Ambient halo */}
          <circle cx="100" cy="100" r="66" fill="#38BDF8" opacity="0.16" />
          {/* 3D Planet Sphere */}
          <circle cx="100" cy="100" r="58" fill="url(#pl3dListen)" />
          {/* Swirling cloud bands clipped to sphere */}
          <g clipPath="url(#clipListen)" opacity="0.32">
            <ellipse cx="86" cy="78" rx="56" ry="12" fill="#E0F2FE" transform="rotate(-14 86 78)" />
            <ellipse cx="114" cy="126" rx="50" ry="10" fill="#7DD3FC" transform="rotate(-14 114 126)" />
            <circle cx="128" cy="112" r="11" fill="#0C4A6E" opacity="0.5" />
          </g>
          {/* Rim + Specular gloss */}
          <path d="M56 68 Q78 44 116 48" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
          <ellipse cx="70" cy="68" rx="14" ry="7" fill="#FFFFFF" opacity="0.5" transform="rotate(-32 70 68)" />
          {/* Front ring arc overlapping planet */}
          <path d="M184 94 A86 22 -14 0 1 16 106" fill="none" stroke="url(#ringListen)" strokeWidth="11" strokeLinecap="round" />
          {/* Glossy 3D Headphones */}
          <path d="M44 96 C44 40 156 40 156 96" fill="none" stroke="url(#hpBand)" strokeWidth="12" strokeLinecap="round" />
          <path d="M54 84 C58 50 142 50 146 84" fill="none" stroke="#FFFBEB" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          <rect x="30" y="82" width="22" height="42" rx="11" fill="url(#hpCup)" stroke="#FFFBEB" strokeWidth="3" />
          <rect x="34" y="89" width="6" height="20" rx="3" fill="#FFF" opacity="0.38" />
          <rect x="148" y="82" width="22" height="42" rx="11" fill="url(#hpCup)" stroke="#FFFBEB" strokeWidth="3" />
          <rect x="152" y="89" width="6" height="20" rx="3" fill="#FFF" opacity="0.38" />
          {/* Floating sound equalizer badge */}
          <g transform="translate(80, 92)">
            <rect x="0" y="8" width="6" height="16" rx="3" fill="#FFFBEB" />
            <rect x="11" y="0" width="6" height="28" rx="3" fill="#FFE082" />
            <rect x="22" y="6" width="6" height="20" rx="3" fill="#FFFBEB" />
            <rect x="33" y="10" width="6" height="12" rx="3" fill="#BAE6FD" />
          </g>
          {/* Floating satellite note & moon */}
          <circle cx="164" cy="40" r="8" fill="#FFD447" />
          <circle cx="161" cy="37" r="2.5" fill="#FFF" opacity="0.8" />
          <text x="26" y="48" fontSize="22" fill="#BAE6FD" fontWeight="900">♪</text>
        </svg>
      );

    case 'reading-writing':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" className="drop-shadow-[0_22px_34px_rgba(139,92,246,0.52)]">
          <defs>
            <radialGradient id="pl3dRW" cx="32%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#F5F3FF" />
              <stop offset="28%" stopColor="#A78BFA" />
              <stop offset="68%" stopColor="#6D28D9" />
              <stop offset="100%" stopColor="#2E1065" />
            </radialGradient>
            <linearGradient id="ringRW" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F472B6" stopOpacity="0.15" />
              <stop offset="40%" stopColor="#FBCFE8" stopOpacity="0.92" />
              <stop offset="75%" stopColor="#C4B5FD" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F472B6" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path d="M14 96 A88 22 14 0 1 186 108" fill="none" stroke="url(#ringRW)" strokeWidth="11" opacity="0.5" />
          <circle cx="100" cy="100" r="66" fill="#A78BFA" opacity="0.18" />
          <circle cx="100" cy="100" r="58" fill="url(#pl3dRW)" />
          <ellipse cx="70" cy="68" rx="15" ry="7" fill="#FFFFFF" opacity="0.48" transform="rotate(-30 70 68)" />
          <circle cx="136" cy="126" r="10" fill="#4C1D95" opacity="0.45" />
          <path d="M186 108 A88 22 14 0 1 14 96" fill="none" stroke="url(#ringRW)" strokeWidth="11" />
          {/* 3D Open Hardcover Storybook */}
          <g transform="translate(52, 74)">
            <path d="M0 10 L48 22 L48 60 L0 48 Z" fill="#4C1D95" />
            <path d="M96 10 L48 22 L48 60 L96 48 Z" fill="#3B0764" />
            <path d="M4 6 L48 18 L48 54 L4 42 Z" fill="#FFFDF8" stroke="#E9D5FF" strokeWidth="1.5" />
            <path d="M92 6 L48 18 L48 54 L92 42 Z" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="1.5" />
            <line x1="14" y1="18" x2="39" y2="25" stroke="#8B5CF6" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="14" y1="27" x2="39" y2="34" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
            <line x1="57" y1="25" x2="82" y2="18" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="57" y1="34" x2="82" y2="27" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Floating 3D Pencil */}
          <g transform="rotate(-34 140 54)">
            <rect x="131" y="20" width="18" height="48" rx="4" fill="#FFB830" stroke="#78350F" strokeWidth="2.2" />
            <rect x="134" y="24" width="5" height="40" rx="2" fill="#FEF08A" opacity="0.65" />
            <rect x="131" y="14" width="18" height="8" rx="3" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
            <polygon points="131,68 149,68 140,86" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />
            <polygon points="136,78 144,78 140,86" fill="#1E1B4B" />
          </g>
          <path d="M40 48 l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#FDE047" />
        </svg>
      );

    case 'speaking':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" className="drop-shadow-[0_22px_34px_rgba(244,63,94,0.5)]">
          <defs>
            <radialGradient id="pl3dSpeak" cx="32%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="28%" stopColor="#FB7185" />
              <stop offset="68%" stopColor="#BE123C" />
              <stop offset="100%" stopColor="#4C0519" />
            </radialGradient>
            <linearGradient id="micBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>
          <path d="M16 108 A86 20 -16 0 1 184 92" fill="none" stroke="#FDE68A" strokeWidth="9" opacity="0.45" />
          <circle cx="100" cy="100" r="66" fill="#FB7185" opacity="0.18" />
          <circle cx="100" cy="100" r="58" fill="url(#pl3dSpeak)" />
          <ellipse cx="68" cy="68" rx="14" ry="7" fill="#FFFFFF" opacity="0.46" transform="rotate(-30 68 68)" />
          <path d="M184 92 A86 20 -16 0 1 16 108" fill="none" stroke="#FDE68A" strokeWidth="9" opacity="0.92" />
          {/* 3D Studio Mic */}
          <rect x="82" y="64" width="36" height="52" rx="18" fill="url(#micBody)" stroke="#4C0519" strokeWidth="3" />
          <line x1="88" y1="78" x2="112" y2="78" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="88" x2="112" y2="88" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="98" x2="112" y2="98" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <path d="M72 98 C72 128 128 128 128 98" fill="none" stroke="#FFD447" strokeWidth="7" strokeLinecap="round" />
          <line x1="100" y1="123" x2="100" y2="140" stroke="#FFD447" strokeWidth="7" strokeLinecap="round" />
          <rect x="82" y="138" width="36" height="8" rx="4" fill="#FFE082" stroke="#92400E" strokeWidth="1.5" />
          {/* 3D Floating Speech Bubble */}
          <g transform="translate(114, 28)">
            <rect x="0" y="0" width="56" height="34" rx="15" fill="#FFFDF8" stroke="#FFE4E6" strokeWidth="2" />
            <polygon points="10,32 20,32 6,46" fill="#FFFDF8" />
            <circle cx="16" cy="17" r="4" fill="#E11D48" />
            <circle cx="28" cy="17" r="4" fill="#FFB830" />
            <circle cx="40" cy="17" r="4" fill="#38BDF8" />
          </g>
        </svg>
      );

    case 'mock':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" className="drop-shadow-[0_22px_36px_rgba(255,184,48,0.52)]">
          <defs>
            <radialGradient id="pl3dMock" cx="32%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#FEFCE8" />
              <stop offset="30%" stopColor="#FBBF24" />
              <stop offset="70%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
            <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <path d="M12 104 A88 22 -11 0 1 188 96" fill="none" stroke="#FEF08A" strokeWidth="11" opacity="0.48" />
          <circle cx="100" cy="100" r="68" fill="#FFB830" opacity="0.2" />
          <circle cx="100" cy="100" r="59" fill="url(#pl3dMock)" />
          <ellipse cx="70" cy="66" rx="15" ry="7" fill="#FFFFFF" opacity="0.52" transform="rotate(-32 70 66)" />
          <path d="M188 96 A88 22 -11 0 1 12 104" fill="none" stroke="#FEF08A" strokeWidth="11" />
          {/* 3D Champion Shield + Star */}
          <path d="M100 50 L138 64 L132 108 L100 138 L68 108 L62 64 Z" fill="#FFFDF8" stroke="#78350F" strokeWidth="4" strokeLinejoin="round" />
          <path d="M100 61 L128 71 L123 104 L100 126 L77 104 L72 71 Z" fill="url(#shieldGrad)" />
          <path d="M100 72 l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#FFD447" stroke="#92400E" strokeWidth="1.5" />
          {/* Crown hovering above */}
          <path d="M78 46 L83 28 L93 38 L100 22 L107 38 L117 28 L122 46 Z" fill="#FFE082" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'vocabulary':
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" className="drop-shadow-[0_22px_34px_rgba(16,185,129,0.5)]">
          <defs>
            <radialGradient id="pl3dVocab" cx="32%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#ECFDF5" />
              <stop offset="30%" stopColor="#34D399" />
              <stop offset="70%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064E3B" />
            </radialGradient>
          </defs>
          <path d="M14 96 A86 21 15 0 1 186 106" fill="none" stroke="#6EE7B7" strokeWidth="10" opacity="0.45" />
          <circle cx="100" cy="100" r="66" fill="#34D399" opacity="0.18" />
          <circle cx="100" cy="100" r="58" fill="url(#pl3dVocab)" />
          <ellipse cx="70" cy="68" rx="14" ry="7" fill="#FFFFFF" opacity="0.48" transform="rotate(-30 70 68)" />
          <path d="M186 106 A86 21 15 0 1 14 96" fill="none" stroke="#6EE7B7" strokeWidth="10" />
          {/* 3D Floating Word Cubes */}
          <g transform="rotate(-12 72 98)">
            <rect x="48" y="72" width="44" height="44" rx="11" fill="#065F46" />
            <rect x="48" y="66" width="44" height="44" rx="11" fill="#FFFDF8" stroke="#10B981" strokeWidth="2.5" />
            <text x="70" y="96" textAnchor="middle" fill="#047857" fontWeight="900" fontSize="26" fontFamily="Baloo 2">A</text>
          </g>
          <g transform="rotate(10 124 106)">
            <rect x="102" y="80" width="44" height="44" rx="11" fill="#92400E" />
            <rect x="102" y="74" width="44" height="44" rx="11" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="124" y="104" textAnchor="middle" fill="#92400E" fontWeight="900" fontSize="26" fontFamily="Baloo 2">Z</text>
          </g>
          <circle cx="104" cy="46" r="10" fill="#FFD447" stroke="#FFF" strokeWidth="2" />
        </svg>
      );

    case 'movers':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 200 200" className="drop-shadow-[0_22px_34px_rgba(249,115,22,0.5)]">
          <defs>
            <radialGradient id="pl3dMovers" cx="32%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="30%" stopColor="#FB923C" />
              <stop offset="70%" stopColor="#C2410C" />
              <stop offset="100%" stopColor="#431407" />
            </radialGradient>
          </defs>
          <path d="M16 106 A84 20 -10 0 1 184 96" fill="none" stroke="#FED7AA" strokeWidth="10" opacity="0.45" />
          <circle cx="100" cy="100" r="66" fill="#FB923C" opacity="0.18" />
          <circle cx="100" cy="100" r="57" fill="url(#pl3dMovers)" />
          <ellipse cx="70" cy="68" rx="14" ry="7" fill="#FFFFFF" opacity="0.48" transform="rotate(-30 70 68)" />
          <path d="M184 96 A84 20 -10 0 1 16 106" fill="none" stroke="#FED7AA" strokeWidth="10" />
          {/* 3D Toy Rocket blasting off */}
          <g transform="rotate(26 100 94)">
            <path d="M100 42 Q120 68 120 112 L80 112 Q80 68 100 42 Z" fill="#FFFDF8" stroke="#7C2D12" strokeWidth="3" />
            <path d="M100 42 Q112 58 115 76 L85 76 Q88 58 100 42 Z" fill="#FF5E5B" />
            <circle cx="100" cy="84" r="11" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="3" />
            <circle cx="96" cy="80" r="3" fill="#FFF" opacity="0.85" />
            <polygon points="80,96 64,120 80,112" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <polygon points="120,96 136,120 120,112" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <path d="M88 114 Q100 142 112 114 Z" fill="#FDE047" />
            <path d="M93 114 Q100 130 107 114 Z" fill="#F97316" />
          </g>
        </svg>
      );
  }
};
