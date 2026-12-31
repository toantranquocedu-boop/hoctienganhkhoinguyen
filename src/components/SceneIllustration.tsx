import React from 'react';

interface SceneProps {
  sceneKey: string;
  /** Used for interactive Listening Part 5 colouring */
  colourMap?: Record<string, string>;
  onSelectObject?: (objId: string) => void;
  selectedObjectId?: string;
}

const COLOUR_HEX: Record<string, string> = {
  red: '#EF4444',
  blue: '#3B82F6',
  green: '#22C55E',
  yellow: '#FACC15',
  orange: '#F97316',
  purple: '#A855F7',
  pink: '#EC4899',
  brown: '#92400E',
};

/** Clean vector duck helper (no raw emojis) */
const VectorDuck: React.FC<{ x: number; y: number; scale?: number; flip?: boolean }> = ({
  x,
  y,
  scale = 1,
  flip = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    <ellipse cx="0" cy="6" rx="11" ry="4" fill="#0284C7" opacity="0.28" />
    <path d="M-10 3 Q-8 -4 2 -4 Q10 -4 11 2 Q9 7 -2 7 Q-11 7 -10 3 Z" fill="#FDE047" stroke="#A16207" strokeWidth="1.2" />
    <path d="M-4 1 Q2 -1 6 2 Q2 4 -4 3 Z" fill="#FACC15" />
    <circle cx="8" cy="-5" r="5.5" fill="#FDE047" stroke="#A16207" strokeWidth="1.2" />
    <path d="M13 -5 L18 -3.5 L13 -2 Z" fill="#F97316" stroke="#9A3412" strokeWidth="0.9" strokeLinejoin="round" />
    <circle cx="9.5" cy="-6" r="1.2" fill="#0F172A" />
  </g>
);

/** Clean vector penguin helper */
const VectorPenguin: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="8" ry="2.5" fill="#0369A1" opacity="0.3" />
    <ellipse cx="-3" cy="12.5" rx="3.2" ry="1.8" fill="#F97316" />
    <ellipse cx="3" cy="12.5" rx="3.2" ry="1.8" fill="#F97316" />
    <ellipse cx="0" cy="3" rx="8" ry="11" fill="#1E293B" />
    <ellipse cx="0" cy="4.5" rx="5" ry="7.8" fill="#F8FAFC" />
    <circle cx="0" cy="-7" r="6" fill="#1E293B" />
    <circle cx="-2.2" cy="-7.8" r="1.4" fill="#FFFFFF" />
    <circle cx="2.2" cy="-7.8" r="1.4" fill="#FFFFFF" />
    <circle cx="-2" cy="-7.8" r="0.7" fill="#0F172A" />
    <circle cx="2" cy="-7.8" r="0.7" fill="#0F172A" />
    <polygon points="-2,-5 2,-5 0,-2.5" fill="#F59E0B" />
  </g>
);

/** Clean storybook mini-option icon renderer for Listening Part 4 (zero raw emojis) */
const MiniOptionArt: React.FC<{ sceneKey: string }> = ({ sceneKey }) => {
  const configs: Record<string, { bg: string; border: string; svg: React.ReactNode }> = {
    'weather-sun': {
      bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
      border: '#F59E0B33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <circle cx="32" cy="22" r="10" fill="#F59E0B" />
          <circle cx="32" cy="22" r="7.5" fill="#FDE047" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="32"
              y1="6"
              x2="32"
              y2="10"
              stroke="#EA580C"
              strokeWidth="2.4"
              strokeLinecap="round"
              transform={`rotate(${deg} 32 22)`}
            />
          ))}
        </svg>
      ),
    },
    'weather-fog': {
      bg: 'linear-gradient(135deg, #E2E8F0 0%, #CBD5E1 100%)',
      border: '#64748B33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M18 24 A8 8 0 0 1 25 11 A10 10 0 0 1 43 13 A7 7 0 0 1 46 24 Z" fill="#94A3B8" />
          <line x1="14" y1="30" x2="48" y2="30" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="20" y1="35" x2="44" y2="35" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="26" y1="24" x2="24" y2="28" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="24" x2="34" y2="28" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    'weather-storm': {
      bg: 'linear-gradient(135deg, #CBD5E1 0%, #94A3B8 100%)',
      border: '#33415533',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M16 24 A8 8 0 0 1 24 10 A11 11 0 0 1 44 12 A7.5 7.5 0 0 1 48 24 Z" fill="#334155" />
          <polygon points="34,20 26,31 32,31 29,40 40,28 33,28" fill="#FACC15" stroke="#B45309" strokeWidth="0.8" />
          <line x1="20" y1="28" x2="17" y2="35" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="44" y1="28" x2="41" y2="35" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
    'trans-taxi': {
      bg: 'linear-gradient(135deg, #FEF9C3 0%, #FDE047 100%)',
      border: '#CA8A0433',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="25" y="9" width="14" height="5" rx="1.5" fill="#1E293B" />
          <path d="M14 26 L19 15 L45 15 L50 26 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
          <rect x="10" y="23" width="44" height="11" rx="4" fill="#EAB308" stroke="#854D0E" strokeWidth="1.5" />
          <rect x="20" y="17" width="10" height="6" rx="1" fill="#E0F2FE" />
          <rect x="33" y="17" width="10" height="6" rx="1" fill="#E0F2FE" />
          <circle cx="20" cy="34" r="4.5" fill="#1E293B" />
          <circle cx="44" cy="34" r="4.5" fill="#1E293B" />
          <circle cx="20" cy="34" r="1.8" fill="#E2E8F0" />
          <circle cx="44" cy="34" r="1.8" fill="#E2E8F0" />
        </svg>
      ),
    },
    'trans-bus': {
      bg: 'linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%)',
      border: '#DC262633',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="10" y="11" width="44" height="23" rx="5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <rect x="15" y="15" width="9" height="8" rx="1.5" fill="#E0F2FE" />
          <rect x="27" y="15" width="10" height="8" rx="1.5" fill="#E0F2FE" />
          <rect x="40" y="15" width="9" height="8" rx="1.5" fill="#E0F2FE" />
          <line x1="11" y1="27" x2="53" y2="27" stroke="#FCA5A5" strokeWidth="2" />
          <circle cx="20" cy="34" r="4.5" fill="#1E293B" />
          <circle cx="44" cy="34" r="4.5" fill="#1E293B" />
        </svg>
      ),
    },
    'trans-train': {
      bg: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
      border: '#2563EB33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M10 31 L54 31 L50 16 Q48 12 40 12 L12 12 Q10 12 10 16 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.5" />
          <path d="M36 15 L47 15 L49 22 L36 22 Z" fill="#BAE6FD" />
          <rect x="15" y="15" width="8" height="7" rx="1.5" fill="#E0F2FE" />
          <rect x="25" y="15" width="8" height="7" rx="1.5" fill="#E0F2FE" />
          <line x1="10" y1="26" x2="52" y2="26" stroke="#FDE047" strokeWidth="2.4" />
          <line x1="8" y1="36" x2="56" y2="36" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ),
    },
    'subj-maths': {
      bg: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)',
      border: '#7C3AED33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="14" y="8" width="36" height="28" rx="5" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.6" />
          <path d="M22 17 H30 M26 13 V21" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 17 H44" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 27 L29 33 M29 27 L22 33" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M36 28 H44 M36 32 H44" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
    'subj-geo': {
      bg: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)',
      border: '#16A34A33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <circle cx="32" cy="21" r="13" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" />
          <path d="M24 14 Q29 12 31 18 Q27 22 23 20 Z" fill="#22C55E" />
          <path d="M34 15 Q42 15 42 23 Q37 28 33 24 Z" fill="#16A34A" />
          <path d="M26 25 Q30 27 29 31 Q25 30 24 27 Z" fill="#22C55E" />
          <path d="M22 38 H42 M32 34 V38" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
    'subj-hist': {
      bg: 'linear-gradient(135deg, #FFEDD5 0%, #FED7AA 100%)',
      border: '#EA580C33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M18 10 H44 V34 H18 Z" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.6" />
          <ellipse cx="18" cy="10" rx="3" ry="3" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
          <ellipse cx="44" cy="34" rx="3" ry="3" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
          <line x1="24" y1="16" x2="39" y2="16" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="22" x2="39" y2="22" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="28" x2="34" y2="28" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    'shop-dino': {
      bg: 'linear-gradient(135deg, #DCFCE7 0%, #A7F3D0 100%)',
      border: '#05966933',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M16 32 Q22 24 28 24 L36 12 Q39 8 46 10 Q49 12 46 16 L40 18 L40 32 H34 V26 H28 V32 H22 V28 Q17 32 16 32 Z" fill="#10B981" stroke="#065F46" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="42.5" cy="12.5" r="1.2" fill="#0F172A" />
        </svg>
      ),
    },
    'shop-rocket': {
      bg: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)',
      border: '#0284C733',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <g transform="rotate(35 32 22)">
            <path d="M32 7 Q38 14 38 28 L26 28 Q26 14 32 7 Z" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
            <path d="M32 7 Q36 12 37 16 L27 16 Q28 12 32 7 Z" fill="#EF4444" />
            <circle cx="32" cy="21" r="3" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.2" />
            <polygon points="26,24 21,31 26,29" fill="#EF4444" />
            <polygon points="38,24 43,31 38,29" fill="#EF4444" />
            <path d="M29 29 Q32 36 35 29 Z" fill="#F59E0B" />
          </g>
        </svg>
      ),
    },
    'hobby-drum': {
      bg: 'linear-gradient(135deg, #FEE2E2 0%, #FECDD3 100%)',
      border: '#E11D4833',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="18" y="18" width="28" height="17" rx="3" fill="#E11D48" stroke="#881337" strokeWidth="1.5" />
          <ellipse cx="32" cy="18" rx="14" ry="4.5" fill="#FFFBEB" stroke="#92400E" strokeWidth="1.4" />
          <path d="M20 22 L26 33 L32 22 L38 33 L44 22" fill="none" stroke="#FDE047" strokeWidth="1.8" />
          <line x1="16" y1="8" x2="29" y2="17" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="48" y1="8" x2="35" y2="17" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
    'hobby-chess': {
      bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
      border: '#D9770633',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M22 36 H42 L39 30 H25 Z" fill="#334155" />
          <path d="M26 30 Q26 22 30 18 Q26 16 26 12 Q29 8 36 10 Q40 13 38 19 L35 20 Q36 25 38 30 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1.2" />
          <circle cx="31.5" cy="12.5" r="1.2" fill="#FDE047" />
        </svg>
      ),
    },
    'hobby-ski': {
      bg: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)',
      border: '#0284C733',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <polygon points="8,36 26,12 42,36" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
          <polygon points="28,36 44,16 58,36" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.4" />
          <line x1="16" y1="34" x2="48" y2="24" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="30" cy="19" r="3.5" fill="#F97316" />
          <line x1="30" y1="22" x2="26" y2="30" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ),
    },
    'food-soup': {
      bg: 'linear-gradient(135deg, #FFEDD5 0%, #FED7AA 100%)',
      border: '#EA580C33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M16 21 H48 Q46 35 32 35 Q18 35 16 21 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="1.5" />
          <ellipse cx="32" cy="21" rx="16" ry="4" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.2" />
          <path d="M25 15 Q24 11 26 9 M32 14 Q31 10 33 8 M39 15 Q38 11 40 9" fill="none" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        </svg>
      ),
    },
    'food-salad': {
      bg: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)',
      border: '#16A34A33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <circle cx="25" cy="20" r="6" fill="#22C55E" />
          <circle cx="33" cy="17" r="6.5" fill="#16A34A" />
          <circle cx="40" cy="20" r="5.5" fill="#4ADE80" />
          <circle cx="29" cy="19" r="2.5" fill="#EF4444" />
          <circle cx="37" cy="20" r="2.2" fill="#FACC15" />
          <path d="M16 22 H48 Q46 35 32 35 Q18 35 16 22 Z" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.5" />
        </svg>
      ),
    },
    'food-pasta': {
      bg: 'linear-gradient(135deg, #FEF9C3 0%, #FDE68A 100%)',
      border: '#CA8A0433',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <ellipse cx="32" cy="29" rx="18" ry="6" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
          <path d="M20 27 Q26 17 32 23 Q38 17 44 27 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.4" />
          <circle cx="30" cy="22" r="3" fill="#DC2626" />
          <circle cx="36" cy="24" r="2.6" fill="#DC2626" />
          <circle cx="33" cy="19" r="2" fill="#16A34A" />
        </svg>
      ),
    },
    'place-castle': {
      bg: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)',
      border: '#7C3AED33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="16" y="18" width="32" height="18" fill="#A78BFA" stroke="#5B21B6" strokeWidth="1.4" />
          <rect x="14" y="12" width="9" height="24" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="1.4" />
          <rect x="41" y="12" width="9" height="24" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="1.4" />
          <polygon points="13,12 18.5,5 24,12" fill="#F59E0B" />
          <polygon points="40,12 45.5,5 51,12" fill="#F59E0B" />
          <path d="M28 36 V26 A4 4 0 0 1 36 26 V36 Z" fill="#3B0764" />
        </svg>
      ),
    },
    'place-museum': {
      bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
      border: '#D9770633',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <polygon points="12,17 32,7 52,17" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
          <rect x="14" y="17" width="36" height="17" fill="#FFFBEB" stroke="#92400E" strokeWidth="1.4" />
          {[19, 27, 35, 43].map((x) => (
            <rect key={x} x={x} y="19" width="3" height="13" fill="#D97706" />
          ))}
          <rect x="11" y="34" width="42" height="4" rx="1" fill="#92400E" />
        </svg>
      ),
    },
    'place-theatre': {
      bg: 'linear-gradient(135deg, #FCE7F3 0%, #FBCFE8 100%)',
      border: '#DB277733',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="12" y="9" width="40" height="26" rx="4" fill="#881337" stroke="#4C0519" strokeWidth="1.5" />
          <path d="M12 9 Q22 20 15 35 L12 35 Z" fill="#E11D48" />
          <path d="M52 9 Q42 20 49 35 L52 35 Z" fill="#E11D48" />
          <path d="M12 9 Q32 17 52 9 Z" fill="#F43F5E" />
          <circle cx="32" cy="25" r="5" fill="#FDE047" opacity="0.85" />
        </svg>
      ),
    },
    'weather-snow': {
      bg: 'linear-gradient(135deg, #E0F2FE 0%, #DBEAFE 100%)',
      border: '#38BDF833',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M17 22 A7.5 7.5 0 0 1 24 10 A10 10 0 0 1 42 12 A7 7 0 0 1 46 22 Z" fill="#94A3B8" />
          {[22, 32, 42].map((cx) => (
            <g key={cx} stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round">
              <line x1={cx} y1="27" x2={cx} y2="35" />
              <line x1={cx - 3.5} y1="31" x2={cx + 3.5} y2="31" />
              <line x1={cx - 2.4} y1="28.6" x2={cx + 2.4} y2="33.4" />
              <line x1={cx + 2.4} y1="28.6" x2={cx - 2.4} y2="33.4" />
            </g>
          ))}
        </svg>
      ),
    },
    'weather-wind': {
      bg: 'linear-gradient(135deg, #ECFDF5 0%, #CFFAFE 100%)',
      border: '#06B6D433',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M12 16 H40 Q46 16 46 11 Q46 7 41 7" fill="none" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M10 24 H48 Q54 24 54 29 Q54 34 48 34" fill="none" stroke="#0EA5E9" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M16 32 H34" fill="none" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ),
    },
    'sport-tennis': {
      bg: 'linear-gradient(135deg, #ECFCCB 0%, #D9F99D 100%)',
      border: '#65A30D33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <ellipse cx="28" cy="18" rx="9" ry="12" fill="none" stroke="#15803D" strokeWidth="2.4" transform="rotate(-24 28 18)" />
          <line x1="34" y1="27" x2="43" y2="37" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="46" cy="16" r="5" fill="#BEF264" stroke="#4D7C0F" strokeWidth="1.4" />
        </svg>
      ),
    },
    'sport-golf': {
      bg: 'linear-gradient(135deg, #DCFCE7 0%, #A7F3D0 100%)',
      border: '#05966933',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <ellipse cx="32" cy="35" rx="22" ry="5" fill="#22C55E" />
          <line x1="36" y1="10" x2="36" y2="34" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="36,10 51,15 36,20" fill="#EF4444" />
          <circle cx="24" cy="31" r="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
        </svg>
      ),
    },
    'sport-volleyball': {
      bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
      border: '#D9770633',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <circle cx="32" cy="22" r="13" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <path d="M21 15 Q32 22 43 15" fill="none" stroke="#F59E0B" strokeWidth="2" />
          <path d="M21 29 Q32 22 43 29" fill="none" stroke="#0284C7" strokeWidth="2" />
          <path d="M32 9 Q28 22 32 35" fill="none" stroke="#0284C7" strokeWidth="1.8" />
        </svg>
      ),
    },
    'gift-scarf': {
      bg: 'linear-gradient(135deg, #FCE7F3 0%, #FBCFE8 100%)',
      border: '#DB277733',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="18" y="13" width="28" height="10" rx="5" fill="#E11D48" stroke="#881337" strokeWidth="1.4" />
          <rect x="34" y="18" width="10" height="18" rx="3" fill="#F43F5E" stroke="#881337" strokeWidth="1.4" />
          <line x1="23" y1="13" x2="23" y2="23" stroke="#FDE047" strokeWidth="2.4" />
          <line x1="39" y1="25" x2="39" y2="33" stroke="#FDE047" strokeWidth="2.4" />
        </svg>
      ),
    },
    'gift-watch': {
      bg: 'linear-gradient(135deg, #E0E7FF 0%, #C7D2FE 100%)',
      border: '#4F46E533',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="27" y="5" width="10" height="34" rx="3" fill="#334155" />
          <circle cx="32" cy="22" r="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.2" />
          <line x1="32" y1="22" x2="32" y2="16" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="22" x2="37" y2="22" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    'gift-compass': {
      bg: 'linear-gradient(135deg, #FEF9C3 0%, #FDE047 100%)',
      border: '#CA8A0433',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <circle cx="32" cy="22" r="13" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.2" />
          <polygon points="32,12 36,22 32,25 28,22" fill="#EF4444" />
          <polygon points="32,32 36,22 32,19 28,22" fill="#1E293B" />
          <circle cx="32" cy="22" r="2" fill="#FDE047" />
        </svg>
      ),
    },
    'pet-rabbit': {
      bg: 'linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 100%)',
      border: '#9333EA33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <ellipse cx="27" cy="13" rx="3.2" ry="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
          <ellipse cx="37" cy="13" rx="3.2" ry="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
          <circle cx="32" cy="26" r="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="28.5" cy="24.5" r="1.5" fill="#0F172A" />
          <circle cx="35.5" cy="24.5" r="1.5" fill="#0F172A" />
          <polygon points="30.5,28 33.5,28 32,30" fill="#F472B6" />
        </svg>
      ),
    },
    'pet-parrot': {
      bg: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)',
      border: '#16A34A33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <ellipse cx="32" cy="24" rx="9" ry="12" fill="#22C55E" stroke="#15803D" strokeWidth="1.4" />
          <path d="M32 16 Q42 18 39 29 Q33 27 32 16 Z" fill="#EF4444" />
          <circle cx="29" cy="17" r="1.6" fill="#0F172A" />
          <path d="M23 19 Q18 19 20 24 L25 22 Z" fill="#F59E0B" />
        </svg>
      ),
    },
    'pet-tortoise': {
      bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
      border: '#B4530933',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <path d="M18 30 A14 13 0 0 1 46 30 Z" fill="#15803D" stroke="#14532D" strokeWidth="1.5" />
          <circle cx="48" cy="26" r="4.5" fill="#4ADE80" stroke="#14532D" strokeWidth="1.3" />
          <circle cx="49.5" cy="25" r="1" fill="#0F172A" />
          <rect x="22" y="30" width="5" height="5" rx="2" fill="#4ADE80" />
          <rect x="37" y="30" width="5" height="5" rx="2" fill="#4ADE80" />
        </svg>
      ),
    },
    'place-library': {
      bg: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
      border: '#2563EB33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="14" y="10" width="36" height="25" rx="3" fill="#FFFBEB" stroke="#1E3A8A" strokeWidth="1.5" />
          <rect x="18" y="14" width="6" height="17" rx="1" fill="#EF4444" />
          <rect x="26" y="16" width="6" height="15" rx="1" fill="#2563EB" />
          <rect x="34" y="13" width="6" height="18" rx="1" fill="#10B981" />
          <rect x="42" y="17" width="5" height="14" rx="1" fill="#F59E0B" />
        </svg>
      ),
    },
    'place-stadium': {
      bg: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)',
      border: '#15803D33',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <ellipse cx="32" cy="26" rx="21" ry="11" fill="#22C55E" stroke="#166534" strokeWidth="1.8" />
          <ellipse cx="32" cy="26" rx="14" ry="7" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="32" y1="19" x2="32" y2="33" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="32" cy="26" r="2.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      ),
    },
    'place-aquarium': {
      bg: 'linear-gradient(135deg, #CFFAFE 0%, #A5F3FC 100%)',
      border: '#0891B233',
      svg: (
        <svg viewBox="0 0 64 44" className="w-16 h-11">
          <rect x="12" y="10" width="40" height="25" rx="5" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.6" />
          <ellipse cx="31" cy="22" rx="8" ry="4.5" fill="#F97316" />
          <polygon points="39,22 45,17 45,27" fill="#F97316" />
          <circle cx="27" cy="21" r="1.2" fill="#0F172A" />
          <circle cx="21" cy="17" r="2" fill="#E0F2FE" opacity="0.8" />
          <circle cx="24" cy="14" r="1.4" fill="#E0F2FE" opacity="0.8" />
        </svg>
      ),
    },
  };

  const item = configs[sceneKey];
  if (!item) return null;

  return (
    <div
      className="w-full h-16 rounded-xl flex items-center justify-center border"
      style={{ background: item.bg, borderColor: item.border }}
    >
      {item.svg}
    </div>
  );
};

const CAMBRIDGE_SCENE_IMAGES: Record<string, { src: string; alt: string; caption?: string }> = {
  'park-picnic': {
    src: '/assets/scenes/park-picnic.jpg',
    alt: 'Sunny Park school picnic illustration (Cambridge Flyers Listening Part 1)',
    caption: 'Sunny Park — Listen carefully and match each person',
  },
  'zoo-map': {
    src: '/assets/scenes/zoo-map.jpg',
    alt: 'City Zoo panoramic map illustration (Cambridge Flyers Listening Part 1)',
    caption: 'City Zoo — Listen carefully and match each person',
  },
  'harbour-town': {
    src: '/assets/scenes/harbour-town.jpg',
    alt: 'Harbour Town seaside illustration (Cambridge Flyers Listening Part 1)',
    caption: 'Harbour Town — Listen carefully and match each person',
  },
  'comic-beach': {
    src: '/assets/scenes/comic-beach.jpg',
    alt: 'Three-panel beach sandcastle comic story (Cambridge Flyers Part 7 / Speaking Part 3)',
    caption: 'Picture 1 → Picture 2 → Picture 3',
  },
  'comic-puppy': {
    src: '/assets/scenes/comic-puppy.jpg',
    alt: 'Three-panel lost puppy comic story (Cambridge Flyers Part 7 / Speaking Part 3)',
    caption: 'Picture 1 → Picture 2 → Picture 3',
  },
  'comic-camping': {
    src: '/assets/scenes/comic-camping.jpg',
    alt: 'Three-panel camping trip comic story (Cambridge Flyers Part 7 / Speaking Part 3)',
    caption: 'Picture 1 → Picture 2 → Picture 3',
  },
};

export const SceneIllustration: React.FC<SceneProps> = ({
  sceneKey,
  colourMap = {},
  onSelectObject,
  selectedObjectId,
}) => {
  const illustrated = CAMBRIDGE_SCENE_IMAGES[sceneKey];
  if (illustrated) {
    return (
      <figure className="w-full rounded-2xl overflow-hidden border-2 border-amber-200/80 bg-[#FDFBF5] shadow-md">
        <img
          src={illustrated.src}
          alt={illustrated.alt}
          className="block w-full h-auto object-cover"
          loading="eager"
        />
        {illustrated.caption && (
          <figcaption className="px-3 py-1.5 text-[11px] font-bold text-slate-600 text-center bg-[#F8F3E6] border-t border-amber-200/60">
            {illustrated.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  /* ---------------- 1. LISTENING PART 5: SPACE LAB COLOURING ---------------- */
  if (sceneKey === 'colour-lab') {
    const fillFor = (id: string, fallback = '#F8FAFC') =>
      colourMap[id] && COLOUR_HEX[colourMap[id]] ? COLOUR_HEX[colourMap[id]] : fallback;
    const strokeFor = (id: string) => (selectedObjectId === id ? '#0284C7' : '#334155');
    const sw = (id: string) => (selectedObjectId === id ? 3.5 : 2);

    return (
      <svg
        viewBox="0 0 440 270"
        className="block w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
      >
        <defs>
          <linearGradient id="labWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id="labFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="labPoster" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>

        {/* Observatory studio room walls & paneled floor */}
        <rect width="440" height="196" fill="url(#labWall)" />
        <rect y="196" width="440" height="74" fill="url(#labFloor)" />
        <line x1="0" y1="196" x2="440" y2="196" stroke="#64748B" strokeWidth="2" />
        {/* Subtle wall wainscot line */}
        <line x1="0" y1="145" x2="440" y2="145" stroke="#CBD5E1" strokeWidth="1.5" />

        {/* Wall Astronomy Poster with interactive PLANET */}
        <rect x="34" y="22" width="132" height="102" rx="10" fill="url(#labPoster)" stroke="#475569" strokeWidth="3" />
        <circle cx="52" cy="40" r="1.8" fill="#FEF08A" />
        <circle cx="146" cy="36" r="2.2" fill="#FFFFFF" />
        <circle cx="150" cy="86" r="1.5" fill="#93C5FD" />
        <circle cx="54" cy="96" r="1.6" fill="#FFFFFF" />

        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('planet')}
        >
          <ellipse
            cx="100"
            cy="72"
            rx="40"
            ry="10"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="3.5"
            transform="rotate(-14 100 72)"
          />
          <circle
            cx="100"
            cy="72"
            r="23"
            fill={fillFor('planet', '#F1F5F9')}
            stroke={strokeFor('planet')}
            strokeWidth={sw('planet')}
          />
          <ellipse cx="92" cy="64" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.35" transform="rotate(-25 92 64)" />
          <text x="100" y="114" textAnchor="middle" fontSize="10" fill="#F8FAFC" fontWeight="800" letterSpacing="0.8">
            PLANET
          </text>
        </g>

        {/* Arched Observatory Window */}
        <rect x="296" y="22" width="106" height="88" rx="10" fill="#BAE6FD" stroke="#475569" strokeWidth="3" />
        <path d="M298 92 Q332 76 364 88 T400 84 L400 108 L298 108 Z" fill="#93C5FD" opacity="0.6" />
        <circle cx="378" cy="42" r="10" fill="#FEF08A" />
        <line x1="349" y1="22" x2="349" y2="110" stroke="#475569" strokeWidth="2.5" />
        <line x1="296" y1="66" x2="402" y2="66" stroke="#475569" strokeWidth="2.5" />

        {/* Wooden Workbench Desk */}
        <rect x="158" y="152" width="144" height="14" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2" />
        <rect x="170" y="166" width="12" height="58" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
        <rect x="278" y="166" width="12" height="58" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />

        {/* Interactive ROCKET model on desk */}
        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('rocket')}
        >
          <ellipse cx="230" cy="151" rx="26" ry="4" fill="#78350F" opacity="0.22" />
          <polygon
            points="210,126 196,148 212,143"
            fill={fillFor('rocket', '#E2E8F0')}
            stroke={strokeFor('rocket')}
            strokeWidth={sw('rocket')}
            strokeLinejoin="round"
          />
          <polygon
            points="250,126 264,148 248,143"
            fill={fillFor('rocket', '#E2E8F0')}
            stroke={strokeFor('rocket')}
            strokeWidth={sw('rocket')}
            strokeLinejoin="round"
          />
          <path
            d="M230 66 Q252 94 250 144 L210 144 Q208 94 230 66 Z"
            fill={fillFor('rocket', '#FFFFFF')}
            stroke={strokeFor('rocket')}
            strokeWidth={sw('rocket')}
          />
          <circle cx="230" cy="108" r="9" fill="#BAE6FD" stroke="#334155" strokeWidth="2" />
          <circle cx="227" cy="105" r="2.5" fill="#FFFFFF" opacity="0.8" />
          <rect x="196" y="172" width="68" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="230" y="183.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            ROCKET
          </text>
        </g>

        {/* Storage Crate & Interactive HELMET on floor */}
        <rect x="26" y="180" width="56" height="48" rx="5" fill="#D6B28D" stroke="#78350F" strokeWidth="2" />
        <line x1="26" y1="204" x2="82" y2="204" stroke="#92400E" strokeWidth="1.8" />

        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('helmet')}
        >
          <ellipse cx="122" cy="236" rx="26" ry="5" fill="#475569" opacity="0.25" />
          <circle
            cx="122"
            cy="210"
            r="26"
            fill={fillFor('helmet', '#FFFFFF')}
            stroke={strokeFor('helmet')}
            strokeWidth={sw('helmet')}
          />
          <rect x="104" y="198" width="36" height="19" rx="9" fill="#BAE6FD" stroke="#334155" strokeWidth="2" />
          <path d="M111 203 H122" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <rect x="90" y="242" width="64" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="122" y="253.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            HELMET
          </text>
        </g>

        {/* Lab Chair & Interactive BACKPACK */}
        <rect x="332" y="138" width="64" height="48" rx="6" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        <rect x="326" y="186" width="76" height="11" rx="4" fill="#64748B" stroke="#334155" strokeWidth="2" />
        <line x1="336" y1="197" x2="336" y2="234" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        <line x1="392" y1="197" x2="392" y2="234" stroke="#334155" strokeWidth="4" strokeLinecap="round" />

        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('backpack')}
        >
          <path d="M354 136 Q364 122 374 136" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <rect
            x="340"
            y="136"
            width="48"
            height="50"
            rx="14"
            fill={fillFor('backpack', '#FFFFFF')}
            stroke={strokeFor('backpack')}
            strokeWidth={sw('backpack')}
          />
          <rect
            x="350"
            y="158"
            width="28"
            height="18"
            rx="5"
            fill="#FFFFFF"
            opacity="0.45"
            stroke="#334155"
            strokeWidth="1.8"
          />
          <rect x="328" y="242" width="72" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="364" y="253.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            RUCKSACK
          </text>
        </g>
      </svg>
    );
  }

  /* ---------------- 2. LISTENING PART 5: KITCHEN COLOURING ---------------- */
  if (sceneKey === 'colour-kitchen') {
    const fillFor = (id: string, fallback = '#FFFFFF') =>
      colourMap[id] && COLOUR_HEX[colourMap[id]] ? COLOUR_HEX[colourMap[id]] : fallback;
    const strokeFor = (id: string) => (selectedObjectId === id ? '#0284C7' : '#334155');
    const sw = (id: string) => (selectedObjectId === id ? 3.5 : 2);

    return (
      <svg
        viewBox="0 0 440 270"
        className="block w-full h-auto rounded-2xl border border-amber-200 shadow-sm"
      >
        <rect width="440" height="186" fill="#FFFBEB" />
        {/* Subtle tile backsplash */}
        <rect x="130" y="106" width="210" height="40" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="1" />
        <rect y="186" width="440" height="84" fill="#E2E8F0" />
        <line x1="0" y1="186" x2="440" y2="186" stroke="#94A3B8" strokeWidth="2" />

        {/* Kitchen Window */}
        <rect x="176" y="20" width="104" height="76" rx="8" fill="#BAE6FD" stroke="#64748B" strokeWidth="3" />
        <circle cx="256" cy="40" r="10" fill="#FDE047" />
        <path d="M178 78 Q210 66 244 78 T278 74 L278 94 L178 94 Z" fill="#86EFAC" />
        <line x1="228" y1="20" x2="228" y2="96" stroke="#64748B" strokeWidth="2.5" />
        <line x1="176" y1="58" x2="280" y2="58" stroke="#64748B" strokeWidth="2.5" />

        {/* Kitchen Counter */}
        <rect x="134" y="146" width="198" height="14" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2" />
        <rect x="142" y="160" width="182" height="72" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
        <line x1="233" y1="160" x2="233" y2="232" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="222" cy="196" r="3" fill="#64748B" />
        <circle cx="244" cy="196" r="3" fill="#64748B" />

        {/* Interactive FRIDGE */}
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('fridge')}>
          <rect
            x="24"
            y="38"
            width="88"
            height="188"
            rx="12"
            fill={fillFor('fridge', '#FFFFFF')}
            stroke={strokeFor('fridge')}
            strokeWidth={sw('fridge')}
          />
          <line x1="24" y1="104" x2="112" y2="104" stroke="#475569" strokeWidth="2" />
          <rect x="94" y="68" width="5" height="24" rx="2.5" fill="#475569" />
          <rect x="94" y="120" width="5" height="36" rx="2.5" fill="#475569" />
          <rect x="38" y="236" width="60" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="68" y="247.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            FRIDGE
          </text>
        </g>

        {/* Interactive CLOCK */}
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('clock')}>
          <circle
            cx="368"
            cy="60"
            r="30"
            fill={fillFor('clock', '#FFFFFF')}
            stroke={strokeFor('clock')}
            strokeWidth={sw('clock')}
          />
          <circle cx="368" cy="60" r="24" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
          <line x1="368" y1="60" x2="368" y2="42" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <line x1="368" y1="60" x2="383" y2="65" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="368" cy="60" r="2.5" fill="#1E293B" />
          <rect x="340" y="98" width="56" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="368" y="109.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            CLOCK
          </text>
        </g>

        {/* Interactive BOWL */}
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('bowl')}>
          <path
            d="M158 122 L218 122 Q212 146 188 146 Q164 146 158 122 Z"
            fill={fillFor('bowl', '#FFFFFF')}
            stroke={strokeFor('bowl')}
            strokeWidth={sw('bowl')}
          />
          <rect x="162" y="168" width="52" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="188" y="179.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            BOWL
          </text>
        </g>

        {/* Interactive KETTLE */}
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('kettle')}>
          <path d="M258 110 Q276 94 294 110" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <polygon
            points="300,124 316,112 308,134"
            fill={fillFor('kettle', '#E2E8F0')}
            stroke={strokeFor('kettle')}
            strokeWidth="1.8"
          />
          <path
            d="M250 146 Q250 108 276 108 Q302 108 302 146 Z"
            fill={fillFor('kettle', '#FFFFFF')}
            stroke={strokeFor('kettle')}
            strokeWidth={sw('kettle')}
          />
          <rect x="248" y="168" width="56" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="276" y="179.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            KETTLE
          </text>
        </g>

        {/* Interactive TOWEL */}
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('towel')}>
          <line x1="344" y1="142" x2="404" y2="142" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <rect
            x="352"
            y="144"
            width="44"
            height="74"
            rx="6"
            fill={fillFor('towel', '#FFFFFF')}
            stroke={strokeFor('towel')}
            strokeWidth={sw('towel')}
          />
          <line x1="356" y1="202" x2="392" y2="202" stroke="#94A3B8" strokeWidth="2.5" />
          <rect x="346" y="226" width="56" height="16" rx="8" fill="#1E293B" opacity="0.88" />
          <text x="374" y="237.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
            TOWEL
          </text>
        </g>
      </svg>
    );
  }

  /* ---------------- 3. PARK PICNIC (Listening #1 Part 1 — ZERO EMOJIS) ---------------- */
  if (sceneKey === 'park-picnic') {
    return (
      <svg
        viewBox="0 0 440 250"
        className="block w-full h-auto rounded-2xl border border-sky-200 shadow-sm"
      >
        <defs>
          <linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id="pkGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#4ADE80" />
          </linearGradient>
        </defs>

        {/* Sky, sun, soft clouds */}
        <rect width="440" height="132" fill="url(#pkSky)" />
        <circle cx="386" cy="38" r="22" fill="#FDE047" />
        <circle cx="386" cy="38" r="29" fill="#FEF08A" opacity="0.35" />
        <g fill="#FFFFFF" opacity="0.9">
          <ellipse cx="90" cy="40" rx="28" ry="11" />
          <ellipse cx="108" cy="35" rx="20" ry="10" />
          <ellipse cx="242" cy="32" rx="34" ry="12" />
          <ellipse cx="264" cy="28" rx="22" ry="10" />
        </g>

        {/* Distant rolling hill & main park meadow */}
        <path d="M0 120 Q120 92 250 116 T440 106 L440 160 L0 160 Z" fill="#A7F3D0" />
        <path d="M0 132 Q150 108 300 130 T440 118 L440 250 L0 250 Z" fill="url(#pkGrass)" />

        {/* Winding park pathway */}
        <path d="M0 205 Q130 180 230 225 T440 215" fill="none" stroke="#FDE68A" strokeWidth="18" opacity="0.65" />

        {/* Trees */}
        <g>
          <rect x="34" y="92" width="12" height="44" rx="3" fill="#78350F" />
          <circle cx="40" cy="80" r="26" fill="#16A34A" />
          <circle cx="28" cy="86" r="17" fill="#22C55E" />
          <circle cx="52" cy="88" r="16" fill="#15803D" />
        </g>

        {/* Pond & illustrated ducks */}
        <ellipse cx="348" cy="196" rx="70" ry="30" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
        <ellipse cx="342" cy="192" rx="56" ry="20" fill="#7DD3FC" opacity="0.45" />
        <VectorDuck x={324} y={194} scale={0.95} />
        <VectorDuck x={364} y={204} scale={0.8} flip />

        {/* Girl flying yellow kite */}
        <line x1="112" y1="146" x2="152" y2="56" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 3" />
        <polygon points="152,32 170,52 152,72 134,52" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        <line x1="152" y1="32" x2="152" y2="72" stroke="#B45309" strokeWidth="1.2" />
        <line x1="134" y1="52" x2="170" y2="52" stroke="#B45309" strokeWidth="1.2" />
        <g transform="translate(106, 134)">
          {/* Purple rucksack matching audio script */}
          <rect x="-14" y="10" width="9" height="16" rx="3.5" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.2" />
          <rect x="-8" y="10" width="16" height="22" rx="6" fill="#EC4899" />
          <circle cx="0" cy="0" r="8.5" fill="#FED7AA" />
          <path d="M-8 0 Q-8 -10 0 -10 Q8 -10 8 0 Z" fill="#7C2D12" />
        </g>

        {/* Tom riding bicycle (Example) */}
        <g transform="translate(56, 180)">
          <circle cx="-14" cy="14" r="10" fill="none" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="14" cy="14" r="10" fill="none" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M-14 14 L0 2 L14 14 M0 2 L-5 -6 M8 2 L12 -4" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="-8" y="-16" width="14" height="17" rx="5" fill="#2563EB" />
          <circle cx="-1" cy="-24" r="7.5" fill="#FED7AA" />
          <path d="M-9 -25 Q-1 -34 7 -25 Z" fill="#EF4444" />
        </g>
        <rect x="26" y="206" width="60" height="16" rx="8" fill="#1E293B" opacity="0.9" />
        <text x="56" y="217" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="800">
          Tom (Ex.)
        </text>

        {/* Artist painting a mountain at wooden easel */}
        <g transform="translate(166, 152)">
          <line x1="0" y1="-6" x2="-10" y2="28" stroke="#92400E" strokeWidth="2.5" />
          <line x1="16" y1="-6" x2="26" y2="28" stroke="#92400E" strokeWidth="2.5" />
          <rect x="-4" y="-8" width="24" height="20" rx="2" fill="#FFFDF8" stroke="#78350F" strokeWidth="2" />
          <polygon points="-2,10 6,-2 14,10" fill="#64748B" />
          <polygon points="8,10 14,1 18,10" fill="#475569" />
          <polygon points="3.5,2 6,-2 8.5,2" fill="#FFFFFF" />
          <circle cx="15" cy="-3.5" r="2" fill="#FACC15" />
          {/* Painter */}
          <rect x="-24" y="4" width="14" height="22" rx="5" fill="#8B5CF6" />
          <circle cx="-17" cy="-4" r="7.5" fill="#FED7AA" />
        </g>

        {/* Boy eating sandwich on pink picnic blanket */}
        <polygon points="204,196 276,188 286,226 196,232" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
        <line x1="216" y1="194" x2="210" y2="230" stroke="#FBCFE8" strokeWidth="1.5" opacity="0.7" />
        <line x1="244" y1="191" x2="244" y2="228" stroke="#FBCFE8" strokeWidth="1.5" opacity="0.7" />
        <g transform="translate(230, 194)">
          <rect x="-8" y="4" width="16" height="18" rx="5" fill="#0EA5E9" />
          <circle cx="0" cy="-4" r="8" fill="#FED7AA" />
          <path d="M-8 -5 Q0 -14 8 -5 Z" fill="#1E293B" />
          {/* Sandwich triangle */}
          <polygon points="10,12 24,12 17,2" fill="#FEF08A" stroke="#B45309" strokeWidth="1.4" />
          <line x1="12" y1="9" x2="22" y2="9" stroke="#22C55E" strokeWidth="2" />
        </g>

        {/* Woman taking photo near pond */}
        <g transform="translate(362, 146)">
          <rect x="-8" y="6" width="16" height="24" rx="6" fill="#059669" />
          <circle cx="0" cy="-3" r="8" fill="#FED7AA" />
          <path d="M-8 -3 Q-9 -12 0 -12 Q9 -12 8 -3 Z" fill="#451A03" />
          {/* Camera */}
          <rect x="-22" y="2" width="14" height="10" rx="2.5" fill="#1E293B" />
          <circle cx="-15" cy="7" r="3" fill="#38BDF8" />
        </g>
      </svg>
    );
  }

  /* ---------------- 4. ZOO MAP (Listening #3 Part 1 — ZERO EMOJIS) ---------------- */
  if (sceneKey === 'zoo-map') {
    return (
      <svg
        viewBox="0 0 440 250"
        className="block w-full h-auto rounded-2xl border border-emerald-200 shadow-sm"
      >
        <rect width="440" height="250" fill="#DCFCE7" />
        {/* Winding sandy zoo trail */}
        <path d="M0 132 Q210 108 440 138" fill="none" stroke="#FDE68A" strokeWidth="30" strokeLinecap="round" />
        <path d="M0 132 Q210 108 440 138" fill="none" stroke="#FEF3C7" strokeWidth="22" strokeLinecap="round" />

        {/* Penguin Pool */}
        <ellipse cx="96" cy="64" rx="68" ry="36" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
        <ellipse cx="86" cy="58" rx="48" ry="20" fill="#7DD3FC" opacity="0.45" />
        <VectorPenguin x={76} y={62} scale={1.05} />
        <VectorPenguin x={112} y={66} scale={0.92} />
        {/* Man watching penguins */}
        <g transform="translate(174, 62)">
          <rect x="-7" y="4" width="14" height="22" rx="5" fill="#2563EB" />
          <circle cx="0" cy="-4" r="7.5" fill="#FED7AA" />
          <path d="M-7 -5 Q0 -13 7 -5 Z" fill="#334155" />
        </g>
        <rect x="60" y="96" width="72" height="15" rx="7.5" fill="#0C4A6E" />
        <text x="96" y="106.5" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="800">
          PENGUINS
        </text>

        {/* Giraffe & Acacia Tree */}
        <g transform="translate(308, 70)">
          {/* Giraffe */}
          <rect x="-18" y="8" width="24" height="14" rx="6" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <rect x="-16" y="20" width="4" height="14" fill="#D97706" />
          <rect x="0" y="20" width="4" height="14" fill="#D97706" />
          <path d="M0 12 L10 -24 L18 -22 L8 14 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <ellipse cx="17" cy="-24" rx="7" ry="4.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="-8" cy="14" r="2.2" fill="#92400E" />
          <circle cx="-1" cy="16" r="2" fill="#92400E" />
          <circle cx="6" cy="-6" r="1.8" fill="#92400E" />
          {/* Tree */}
          <rect x="52" y="-12" width="10" height="44" rx="2" fill="#78350F" />
          <ellipse cx="57" cy="-20" rx="28" ry="15" fill="#16A34A" />
          <ellipse cx="44" cy="-16" rx="16" ry="10" fill="#22C55E" />
        </g>
        <rect x="292" y="104" width="66" height="15" rx="7.5" fill="#14532D" />
        <text x="325" y="114.5" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="800">
          GIRAFFE
        </text>

        {/* Elephant Paddock */}
        <rect x="22" y="160" width="136" height="68" rx="16" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2.5" />
        <g transform="translate(88, 198)">
          <ellipse cx="0" cy="0" rx="26" ry="18" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
          <rect x="-16" y="12" width="8" height="14" rx="3" fill="#64748B" />
          <rect x="6" y="12" width="8" height="14" rx="3" fill="#64748B" />
          <circle cx="24" cy="-4" r="13" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
          <ellipse cx="14" cy="-5" rx="7" ry="11" fill="#CBD5E1" stroke="#475569" strokeWidth="1.4" />
          <path d="M34 -2 Q44 4 40 16" fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="28" cy="-7" r="1.8" fill="#0F172A" />
        </g>

        {/* Girl with camera on path */}
        <g transform="translate(214, 134)">
          <rect x="-7" y="4" width="14" height="22" rx="5" fill="#EC4899" />
          <circle cx="0" cy="-4" r="7.5" fill="#FED7AA" />
          <path d="M-8 -4 Q0 -14 8 -4 Z" fill="#451A03" />
          <rect x="8" y="4" width="13" height="9" rx="2" fill="#1E293B" />
          <circle cx="14.5" cy="8.5" r="2.6" fill="#38BDF8" />
        </g>

        {/* Zoo Café Pavilion */}
        <rect x="284" y="158" width="130" height="72" rx="12" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" />
        <path d="M278 166 L349 144 L420 166 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
        <text x="349" y="182" textAnchor="middle" fontSize="11" fill="#92400E" fontWeight="900">
          ZOO CAFÉ
        </text>
        {/* Illustrated Ice Cream Cone & Coffee Cup */}
        <polygon points="318,204 328,204 323,222" fill="#D97706" />
        <circle cx="323" cy="200" r="6.5" fill="#F472B6" />
        <rect x="360" y="202" width="18" height="16" rx="3" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
        <path d="M378 206 Q385 206 385 211 Q385 216 378 216" fill="none" stroke="#78350F" strokeWidth="2" />
      </svg>
    );
  }

  /* ---------------- 5. BEDROOM SPOT THE DIFFERENCE (Speaking #2 Part 1) ---------------- */
  if (sceneKey === 'diff-room-left' || sceneKey === 'diff-room-right') {
    const isLeft = sceneKey === 'diff-room-left';
    return (
      <svg
        viewBox="0 0 290 195"
        className="w-full h-auto rounded-2xl border border-indigo-200 bg-white shadow-sm"
      >
        {/* Room walls & wooden floor */}
        <rect width="290" height="138" fill="#F5F3FF" />
        <rect y="138" width="290" height="57" fill="#E2E8F0" />
        <line x1="0" y1="138" x2="290" y2="138" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Window: sunny day (A) vs crescent moon night (B) */}
        <rect
          x="196"
          y="24"
          width="74"
          height="68"
          rx="6"
          fill={isLeft ? '#BAE6FD' : '#0F172A'}
          stroke="#475569"
          strokeWidth="3"
        />
        {isLeft ? (
          <>
            <circle cx="234" cy="52" r="12" fill="#FACC15" />
            <ellipse cx="216" cy="68" rx="14" ry="6" fill="#FFFFFF" opacity="0.9" />
          </>
        ) : (
          <>
            <path d="M236 42 A12 12 0 1 0 250 58 A9 9 0 1 1 236 42 Z" fill="#FDE047" />
            <circle cx="212" cy="40" r="1.8" fill="#FFFFFF" />
            <circle cx="256" cy="42" r="1.5" fill="#FDE047" />
            <circle cx="218" cy="70" r="1.5" fill="#FFFFFF" />
          </>
        )}
        <line x1="233" y1="24" x2="233" y2="92" stroke="#475569" strokeWidth="2" />
        <line x1="196" y1="58" x2="270" y2="58" stroke="#475569" strokeWidth="2" />

        {/* Wall Poster 1: Rocket */}
        <rect x="24" y="34" width="46" height="54" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <path d="M47 44 Q54 54 54 70 L40 70 Q40 54 47 44 Z" fill="#EF4444" />
        <circle cx="47" cy="59" r="3.5" fill="#38BDF8" />

        {/* Wall Poster 2 (only in B): Ringed Planet */}
        {!isLeft && (
          <g>
            <rect x="80" y="34" width="46" height="54" rx="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <ellipse cx="103" cy="61" rx="16" ry="4.5" fill="none" stroke="#F59E0B" strokeWidth="2" transform="rotate(-18 103 61)" />
            <circle cx="103" cy="61" r="9" fill="#6366F1" />
          </g>
        )}

        {/* Wall Clock (3:00 vs 9:00) */}
        <circle cx="160" cy="48" r="17" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
        <line x1="160" y1="48" x2="160" y2="36" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        <line
          x1="160"
          y1="48"
          x2={isLeft ? '170' : '150'}
          y2="48"
          stroke="#0F172A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Bed (Purple in A, Green in B) */}
        <rect x="18" y="96" width="12" height="64" rx="3" fill="#78350F" />
        <rect
          x="26"
          y="112"
          width="126"
          height="42"
          rx="8"
          fill={isLeft ? '#8B5CF6' : '#10B981'}
          stroke="#334155"
          strokeWidth="2"
        />
        <rect x="32" y="100" width="34" height="16" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />

        {/* Nightstand & Lamp (Red vs Yellow) */}
        <rect x="168" y="120" width="38" height="38" rx="4" fill="#D6B28D" stroke="#78350F" strokeWidth="2" />
        <rect x="184" y="110" width="6" height="10" fill="#475569" />
        <polygon
          points="174,112 200,112 194,92 180,92"
          fill={isLeft ? '#EF4444' : '#FACC15'}
          stroke="#334155"
          strokeWidth="1.6"
        />

        {/* Vector Cat (on bed in A, on floor in B) */}
        <g transform={isLeft ? 'translate(104, 108)' : 'translate(238, 158)'}>
          <ellipse cx="0" cy="4" rx="13" ry="8" fill="#F97316" stroke="#7C2D12" strokeWidth="1.4" />
          <circle cx="-10" cy="-2" r="7.5" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.4" />
          <polygon points="-16,-7 -15,-14 -10,-9" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.2" />
          <polygon points="-4,-7 -5,-14 -10,-9" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.2" />
          <circle cx="-12.5" cy="-3" r="1.2" fill="#0F172A" />
          <circle cx="-7.5" cy="-3" r="1.2" fill="#0F172A" />
          <path d="M12 4 Q20 -4 16 -10" fill="none" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Clean corner label */}
        <rect x="10" y="10" width="70" height="18" rx="6" fill={isLeft ? '#1E3A8A' : '#9F1239'} />
        <text x="45" y="22.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
          {isLeft ? 'PICTURE A' : 'PICTURE B'}
        </text>
      </svg>
    );
  }

  /* ---------------- 6. CAMPING SPOT THE DIFFERENCE (Speaking #1 Part 1) ---------------- */
  if (sceneKey === 'diff-left' || sceneKey === 'diff-right') {
    const isLeft = sceneKey === 'diff-left';
    return (
      <svg
        viewBox="0 0 290 195"
        className="w-full h-auto rounded-2xl border border-indigo-200 bg-white shadow-sm"
      >
        <rect width="290" height="114" fill={isLeft ? '#BAE6FD' : '#CBD5E1'} />
        {isLeft ? (
          <g>
            <circle cx="62" cy="44" r="20" fill="#FACC15" />
            <circle cx="62" cy="44" r="26" fill="#FEF08A" opacity="0.35" />
          </g>
        ) : (
          <g>
            <path d="M36 52 A14 14 0 0 1 48 30 A18 18 0 0 1 82 34 A12 12 0 0 1 88 52 Z" fill="#64748B" />
            <line x1="46" y1="60" x2="41" y2="75" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="62" y1="60" x2="57" y2="75" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="78" y1="60" x2="73" y2="75" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        )}

        {/* Rolling meadow */}
        <path d="M0 108 Q105 80 205 106 T290 98 L290 195 L0 195 Z" fill="#86EFAC" />

        {/* Camping Tent (Green in A, Orange in B) */}
        <polygon
          points="42,152 88,82 134,152"
          fill={isLeft ? '#16A34A' : '#F97316'}
          stroke="#1E293B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon points="88,82 103,152 73,152" fill={isLeft ? '#14532D' : '#9A3412'} />

        {/* Pond with 2 ducks (A) vs 3 ducks (B) */}
        <ellipse cx="208" cy="150" rx="64" ry="25" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        <VectorDuck x={176} y={148} scale={0.85} />
        <VectorDuck x={208} y={156} scale={0.85} flip />
        {!isLeft && <VectorDuck x={238} y={146} scale={0.8} />}

        <rect x="10" y="10" width="70" height="18" rx="6" fill={isLeft ? '#1E3A8A' : '#9F1239'} />
        <text x="45" y="22.5" textAnchor="middle" fontSize="9.5" fill="#FFFFFF" fontWeight="800">
          {isLeft ? 'PICTURE A' : 'PICTURE B'}
        </text>
      </svg>
    );
  }

  /* ---------------- 7. 3-PANEL COMIC: LOST PUPPY ---------------- */
  if (sceneKey === 'comic-puppy') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Panel 1 */}
        <div className="rounded-2xl overflow-hidden border border-emerald-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="88" fill="#BAE6FD" />
            <circle cx="186" cy="24" r="14" fill="#FDE047" />
            <rect y="88" width="220" height="57" fill="#86EFAC" />
            <ellipse cx="44" cy="86" rx="34" ry="18" fill="#22C55E" />
            <rect x="24" y="66" width="84" height="10" rx="3" fill="#B45309" />
            <rect x="24" y="80" width="84" height="12" rx="3" fill="#92400E" />
            <rect x="32" y="76" width="6" height="34" fill="#78350F" />
            <rect x="94" y="76" width="6" height="34" fill="#78350F" />
            {/* Sad golden puppy */}
            <ellipse cx="152" cy="112" rx="20" ry="13" fill="#D97706" />
            <circle cx="138" cy="94" r="14" fill="#F59E0B" />
            <ellipse cx="127" cy="98" rx="5.5" ry="10" fill="#92400E" transform="rotate(14 127 98)" />
            <ellipse cx="149" cy="98" rx="5.5" ry="10" fill="#92400E" transform="rotate(-14 149 98)" />
            <circle cx="134" cy="92" r="2" fill="#0F172A" />
            <circle cx="142" cy="92" r="2" fill="#0F172A" />
            <circle cx="138" cy="97" r="2.6" fill="#0F172A" />
            <path d="M134 103 Q138 100 142 103" fill="none" stroke="#0F172A" strokeWidth="1.5" />
            <rect x="129" y="105" width="18" height="4.5" rx="2" fill="#EF4444" />
            <circle cx="138" cy="112" r="3.5" fill="#FDE047" stroke="#92400E" strokeWidth="0.8" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#047857" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">1</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-emerald-950 bg-emerald-50">
            Lost puppy in the park
          </div>
        </div>

        {/* Panel 2 */}
        <div className="rounded-2xl overflow-hidden border border-sky-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="88" fill="#E0F2FE" />
            <rect y="88" width="220" height="57" fill="#86EFAC" />
            <ellipse cx="52" cy="24" rx="24" ry="10" fill="#FFFFFF" opacity="0.9" />
            {/* Kind girl calling */}
            <rect x="74" y="68" width="28" height="44" rx="10" fill="#EC4899" />
            <circle cx="88" cy="52" r="15" fill="#FED7AA" />
            <path d="M72 52 Q72 34 88 34 Q104 34 104 52 L101 44 Q88 38 75 44 Z" fill="#451A03" />
            <circle cx="83" cy="52" r="1.9" fill="#0F172A" />
            <circle cx="93" cy="52" r="1.9" fill="#0F172A" />
            <path d="M83 58 Q88 63 93 58" fill="none" stroke="#9F1239" strokeWidth="1.6" />
            <rect x="100" y="44" width="10" height="17" rx="2.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
            <path d="M114 42 Q122 36 122 48" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M119 38 Q129 30 129 52" fill="none" stroke="#0284C7" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
            {/* Sitting puppy */}
            <ellipse cx="148" cy="110" rx="17" ry="12" fill="#D97706" />
            <circle cx="139" cy="94" r="12" fill="#F59E0B" />
            <rect x="131" y="103" width="16" height="4" rx="2" fill="#EF4444" />
            <circle cx="139" cy="109" r="3" fill="#FDE047" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#0369A1" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">2</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-sky-950 bg-sky-50">
            Calling the phone number
          </div>
        </div>

        {/* Panel 3 */}
        <div className="rounded-2xl overflow-hidden border border-amber-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="88" fill="#FEF3C7" />
            <circle cx="192" cy="24" r="14" fill="#F59E0B" />
            <rect y="88" width="220" height="57" fill="#86EFAC" />
            {/* Happy owner boy */}
            <rect x="60" y="66" width="30" height="48" rx="10" fill="#2563EB" />
            <circle cx="75" cy="50" r="15" fill="#FED7AA" />
            <path d="M60 46 Q75 30 90 46 Z" fill="#1E1B4B" />
            <circle cx="70" cy="49" r="1.9" fill="#0F172A" />
            <circle cx="80" cy="49" r="1.9" fill="#0F172A" />
            <path d="M68 56 Q75 63 82 56" fill="none" stroke="#0F172A" strokeWidth="1.8" />
            {/* Puppy jumping up */}
            <ellipse cx="102" cy="84" rx="14" ry="10" fill="#F59E0B" transform="rotate(-18 102 84)" />
            <circle cx="109" cy="70" r="10.5" fill="#FBBF24" />
            <circle cx="106" cy="68" r="1.6" fill="#0F172A" />
            <circle cx="113" cy="68" r="1.6" fill="#0F172A" />
            {/* Girl waving */}
            <rect x="150" y="72" width="25" height="40" rx="9" fill="#EC4899" />
            <circle cx="162" cy="56" r="13.5" fill="#FED7AA" />
            <path d="M149 56 Q162 40 175 56 Z" fill="#451A03" />
            {/* Heart above reunion */}
            <path d="M122 44 C122 40 116 39 116 44 C116 48 122 52 122 52 C122 52 128 48 128 44 C128 39 122 40 122 44 Z" fill="#F43F5E" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#B45309" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">3</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-amber-950 bg-amber-50">
            Happy reunion!
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- 8. 3-PANEL COMIC: MILO'S BEACH ADVENTURE ---------------- */
  if (sceneKey === 'comic-beach') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Panel 1 */}
        <div className="rounded-2xl overflow-hidden border border-sky-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="72" fill="#7DD3FC" />
            <circle cx="186" cy="24" r="15" fill="#FDE047" />
            <rect y="72" width="220" height="22" fill="#0EA5E9" />
            <path d="M0 94 Q110 82 220 96 L220 145 L0 145 Z" fill="#FDE68A" />
            {/* Sandcastle */}
            <rect x="116" y="74" width="60" height="46" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
            <rect x="116" y="64" width="14" height="14" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
            <rect x="139" y="54" width="14" height="24" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
            <rect x="162" y="64" width="14" height="14" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
            <polygon points="146,54 146,38 164,45 146,52" fill="#EF4444" />
            <rect x="139" y="96" width="14" height="24" rx="7" fill="#78350F" />
            {/* Fox Milo */}
            <rect x="50" y="86" width="26" height="34" rx="9" fill="#0284C7" />
            <circle cx="63" cy="68" r="15" fill="#F97316" />
            <polygon points="50,58 46,40 60,53" fill="#F97316" />
            <polygon points="76,58 80,40 66,53" fill="#F97316" />
            <circle cx="58" cy="68" r="2" fill="#0F172A" />
            <circle cx="68" cy="68" r="2" fill="#0F172A" />
            <path d="M58 75 Q63 79 68 75" fill="none" stroke="#0F172A" strokeWidth="1.6" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#0284C7" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">1</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-sky-950 bg-sky-50">
            Building a sandcastle
          </div>
        </div>

        {/* Panel 2 */}
        <div className="rounded-2xl overflow-hidden border border-blue-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="72" fill="#BAE6FD" />
            <path d="M0 94 Q110 82 220 96 L220 145 L0 145 Z" fill="#FDE68A" />
            {/* Crashing wave */}
            <path d="M120 124 Q124 38 192 42 Q216 44 220 74 L220 128 Z" fill="#0284C7" />
            <path d="M112 110 Q118 46 172 48 Q186 52 178 68 Q154 64 136 110 Z" fill="#38BDF8" />
            <circle cx="120" cy="70" r="5" fill="#FFFFFF" />
            <circle cx="136" cy="54" r="4" fill="#FFFFFF" />
            <circle cx="108" cy="82" r="4.5" fill="#FFFFFF" />
            <rect x="116" y="98" width="38" height="22" rx="3" fill="#D97706" />
            {/* Surprised Fox Milo */}
            <rect x="44" y="86" width="26" height="34" rx="9" fill="#0284C7" />
            <circle cx="57" cy="68" r="15" fill="#F97316" />
            <polygon points="44,58 40,40 54,53" fill="#F97316" />
            <polygon points="70,58 74,40 60,53" fill="#F97316" />
            <circle cx="52" cy="67" r="2.4" fill="#0F172A" />
            <circle cx="62" cy="67" r="2.4" fill="#0F172A" />
            <ellipse cx="57" cy="76" rx="3.2" ry="4.2" fill="#0F172A" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#1D4ED8" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">2</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-blue-950 bg-blue-50">
            A big wave hits!
          </div>
        </div>

        {/* Panel 3 */}
        <div className="rounded-2xl overflow-hidden border border-amber-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="72" fill="#FEF3C7" />
            <circle cx="188" cy="24" r="15" fill="#FBBF24" />
            <rect y="72" width="220" height="20" fill="#38BDF8" />
            <path d="M0 92 Q110 82 220 96 L220 145 L0 145 Z" fill="#FDE68A" />
            {/* Upgraded Sandcastle with shiny shell crown */}
            <rect x="98" y="68" width="66" height="50" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="1.6" />
            <rect x="122" y="48" width="18" height="22" fill="#FBBF24" stroke="#92400E" strokeWidth="1.2" />
            <circle cx="131" cy="40" r="8.5" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.6" />
            <rect x="122" y="94" width="18" height="24" rx="9" fill="#78350F" />
            {/* Happy Fox Milo */}
            <rect x="42" y="86" width="26" height="34" rx="9" fill="#0284C7" />
            <circle cx="55" cy="68" r="15" fill="#F97316" />
            <polygon points="42,58 38,40 52,53" fill="#F97316" />
            <polygon points="68,58 72,40 58,53" fill="#F97316" />
            <path d="M49 67 Q52 63 55 67" fill="none" stroke="#0F172A" strokeWidth="2" />
            <path d="M58 67 Q61 63 64 67" fill="none" stroke="#0F172A" strokeWidth="2" />
            <path d="M50 75 Q55 80 60 75" fill="none" stroke="#0F172A" strokeWidth="1.8" />
            {/* Friendly Red Crab */}
            <ellipse cx="186" cy="114" rx="14" ry="9" fill="#EF4444" stroke="#991B1B" strokeWidth="1.4" />
            <circle cx="172" cy="102" r="5" fill="#DC2626" />
            <circle cx="200" cy="102" r="5" fill="#DC2626" />
            <circle cx="181" cy="110" r="1.8" fill="#0F172A" />
            <circle cx="191" cy="110" r="1.8" fill="#0F172A" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#D97706" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">3</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-amber-950 bg-amber-50">
            New castle together!
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- 9. LISTENING #4 PART 1: SEASIDE HARBOUR TOWN ---------------- */
  if (sceneKey === 'harbour-town') {
    return (
      <svg
        viewBox="0 0 460 270"
        className="block w-full h-auto rounded-2xl border border-sky-200 shadow-sm"
      >
        <defs>
          <linearGradient id="harbourSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id="harbourSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0369A1" />
          </linearGradient>
        </defs>

        {/* Sky & Sun */}
        <rect width="460" height="130" fill="url(#harbourSky)" />
        <circle cx="408" cy="36" r="20" fill="#FDE047" />
        <g fill="#FFFFFF" opacity="0.9">
          <ellipse cx="90" cy="32" rx="22" ry="9" />
          <ellipse cx="106" cy="29" rx="16" ry="8" />
          <ellipse cx="268" cy="28" rx="24" ry="9" />
        </g>

        {/* Sea */}
        <rect y="122" width="460" height="86" fill="url(#harbourSea)" />
        <path d="M16 144 Q46 138 76 144 M150 156 Q180 150 210 156 M290 140 Q320 134 350 140" fill="none" stroke="#7DD3FC" strokeWidth="2" opacity="0.55" strokeLinecap="round" />

        {/* Striped Lighthouse on rocky island (far left) */}
        <path d="M12 128 Q46 110 82 128 Z" fill="#64748B" />
        <rect x="34" y="48" width="24" height="72" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        <rect x="34" y="64" width="24" height="14" fill="#EF4444" />
        <rect x="34" y="92" width="24" height="14" fill="#EF4444" />
        <rect x="31" y="42" width="30" height="8" rx="2" fill="#334155" />
        <rect x="37" y="31" width="18" height="12" fill="#FEF08A" stroke="#334155" strokeWidth="1.4" />
        <polygon points="33,31 46,18 59,31" fill="#DC2626" />

        {/* Red Sailing Boat with Holly (yellow raincoat) waving */}
        <g transform="translate(154, 134)">
          <path d="M-32 10 L36 10 L26 24 L-22 24 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="2" y1="10" x2="2" y2="-40" stroke="#78350F" strokeWidth="3" />
          <polygon points="4,-38 30,4 4,4" fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="1.2" />
          {/* Holly in yellow raincoat */}
          <rect x="-18" y="-12" width="14" height="20" rx="5" fill="#FACC15" stroke="#A16207" strokeWidth="1.2" />
          <circle cx="-11" cy="-19" r="7" fill="#FED7AA" />
          <path d="M-18 -21 Q-11 -30 -4 -21 Z" fill="#78350F" />
          <line x1="-4" y1="-8" x2="6" y2="-18" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Stone Harbour Promenade & Wooden Pier */}
        <rect y="182" width="460" height="88" fill="#E2E8F0" />
        <rect y="182" width="460" height="8" fill="#94A3B8" />

        {/* Harbour Cafe on right */}
        <rect x="342" y="108" width="106" height="80" rx="6" fill="#FFFBEB" stroke="#92400E" strokeWidth="2" />
        <path d="M336 112 L395 88 L454 112 Z" fill="#0284C7" />
        <rect x="354" y="114" width="82" height="16" rx="4" fill="#0F172A" />
        <text x="395" y="125" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="900">HARBOUR CAFE</text>
        <rect x="360" y="138" width="28" height="26" rx="3" fill="#BAE6FD" stroke="#64748B" strokeWidth="1.4" />
        <rect x="404" y="140" width="26" height="48" rx="3" fill="#78350F" />

        {/* Example: JACK sitting on harbour wall fishing */}
        <g transform="translate(86, 174)">
          <rect x="-8" y="4" width="16" height="22" rx="5" fill="#16A34A" />
          <circle cx="0" cy="-4" r="7.5" fill="#FED7AA" />
          <path d="M-7 -6 Q0 -15 7 -6 Z" fill="#92400E" />
          <line x1="6" y1="10" x2="36" y2="-10" stroke="#78350F" strokeWidth="2" />
          <line x1="36" y1="-10" x2="40" y2="12" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" />
        </g>

        {/* Q2: OLIVER taking a photo of the lighthouse with a black camera */}
        <g transform="translate(132, 206)">
          <rect x="-9" y="4" width="18" height="26" rx="6" fill="#2563EB" />
          <rect x="-8" y="30" width="6" height="16" rx="2" fill="#1E293B" />
          <rect x="2" y="30" width="6" height="16" rx="2" fill="#1E293B" />
          <circle cx="0" cy="-5" r="8" fill="#FED7AA" />
          <path d="M-8 -7 Q0 -16 8 -7 Z" fill="#1E1B4B" />
          {/* Camera */}
          <rect x="-15" y="-2" width="12" height="8" rx="2" fill="#0F172A" />
          <circle cx="-9" cy="2" r="2.2" fill="#38BDF8" />
        </g>

        {/* Q4: GEORGE pulling a blue suitcase along the pier */}
        <g transform="translate(216, 206)">
          <rect x="-9" y="4" width="18" height="26" rx="6" fill="#EA580C" />
          <rect x="-7" y="30" width="5" height="16" rx="2" fill="#334155" />
          <rect x="2" y="30" width="5" height="16" rx="2" fill="#334155" />
          <circle cx="0" cy="-5" r="8" fill="#FED7AA" />
          <path d="M-8 -7 Q0 -16 8 -7 Z" fill="#78350F" />
          {/* Blue Suitcase */}
          <line x1="-10" y1="20" x2="-22" y2="28" stroke="#475569" strokeWidth="2" />
          <rect x="-34" y="24" width="18" height="22" rx="3" fill="#0284C7" stroke="#075985" strokeWidth="1.4" />
          <circle cx="-30" cy="47" r="2.5" fill="#0F172A" />
          <circle cx="-20" cy="47" r="2.5" fill="#0F172A" />
        </g>

        {/* Q5: DAISY wearing a purple hat feeding 2 white seagulls */}
        <g transform="translate(292, 206)">
          <rect x="-8" y="4" width="16" height="26" rx="6" fill="#EC4899" />
          <rect x="-6" y="30" width="5" height="15" rx="2" fill="#475569" />
          <rect x="1" y="30" width="5" height="15" rx="2" fill="#475569" />
          <circle cx="0" cy="-5" r="8" fill="#FED7AA" />
          {/* Purple sun hat */}
          <ellipse cx="0" cy="-12" rx="13" ry="3.5" fill="#9333EA" />
          <path d="M-7 -12 Q0 -22 7 -12 Z" fill="#A855F7" />
          {/* Two white seagulls */}
          <g transform="translate(-26, 38)">
            <ellipse cx="0" cy="0" rx="7" ry="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="6" cy="-4" r="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <polygon points="9,-4 13,-3 9,-2" fill="#F59E0B" />
          </g>
          <g transform="translate(22, 41)">
            <ellipse cx="0" cy="0" rx="7" ry="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="-6" cy="-4" r="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
            <polygon points="-9,-4 -13,-3 -9,-2" fill="#F59E0B" />
          </g>
        </g>

        {/* Q3: SOPHIA sitting outside the harbour cafe eating an ice cream */}
        <g transform="translate(384, 212)">
          {/* Small cafe table */}
          <rect x="-20" y="16" width="32" height="5" rx="2" fill="#B45309" />
          <line x1="-4" y1="21" x2="-4" y2="38" stroke="#78350F" strokeWidth="3" />
          {/* Sophia */}
          <rect x="6" y="2" width="16" height="24" rx="6" fill="#14B8A6" />
          <circle cx="14" cy="-7" r="8" fill="#FED7AA" />
          <path d="M6 -9 Q14 -19 22 -9 Z" fill="#451A03" />
          {/* Ice cream cone */}
          <polygon points="0,4 5,15 10,4" fill="#F59E0B" />
          <circle cx="5" cy="1" r="4.5" fill="#F472B6" />
        </g>

        {/* Distractor boy reading a map on far left promenade */}
        <g transform="translate(38, 210)">
          <rect x="-8" y="4" width="16" height="24" rx="5" fill="#64748B" />
          <circle cx="0" cy="-4" r="7.5" fill="#FED7AA" />
          <path d="M-7 -6 Q0 -15 7 -6 Z" fill="#334155" />
          <rect x="5" y="6" width="12" height="10" rx="1" fill="#FEF3C7" stroke="#92400E" strokeWidth="1" />
        </g>
      </svg>
    );
  }

  /* ---------------- 10. LISTENING #4 PART 5: CLASSROOM COLOURING ---------------- */
  if (sceneKey === 'colour-classroom') {
    const fillFor = (id: string, fallback = '#F8FAFC') =>
      colourMap[id] && COLOUR_HEX[colourMap[id]] ? COLOUR_HEX[colourMap[id]] : fallback;
    const strokeFor = (id: string) => (selectedObjectId === id ? '#0284C7' : '#334155');
    const sw = (id: string) => (selectedObjectId === id ? 3.5 : 2);

    return (
      <svg
        viewBox="0 0 440 270"
        className="block w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
      >
        {/* Classroom Wall & Wooden Floor */}
        <rect width="440" height="195" fill="#FEFCE8" />
        <rect y="195" width="440" height="75" fill="#E7E5E4" />
        <line x1="0" y1="195" x2="440" y2="195" stroke="#A8A29E" strokeWidth="2" />

        {/* Green Chalkboard */}
        <rect x="112" y="20" width="210" height="86" rx="8" fill="#166534" stroke="#78350F" strokeWidth="5" />
        <text x="217" y="54" textAnchor="middle" fill="#DCFCE7" fontSize="14" fontWeight="800">
          CLASS 5B • SCIENCE
        </text>
        <line x1="145" y1="68" x2="288" y2="68" stroke="#86EFAC" strokeWidth="2" strokeDasharray="5 4" />
        <text x="217" y="88" textAnchor="middle" fill="#BBF7D0" fontSize="11" fontWeight="700">
          London • Geography &amp; Space
        </text>

        {/* Object 1: WALL CLOCK (clickable) */}
        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('clock')}
        >
          <circle
            cx="58"
            cy="56"
            r="26"
            fill={fillFor('clock', '#FFFFFF')}
            stroke={strokeFor('clock')}
            strokeWidth={sw('clock')}
          />
          <circle cx="58" cy="56" r="19" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <line x1="58" y1="56" x2="58" y2="43" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="58" y1="56" x2="69" y2="56" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          <text x="58" y="96" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">
            CLOCK
          </text>
        </g>

        {/* Object 2: CEILING PROJECTOR (clickable) */}
        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('projector')}
        >
          <line x1="378" y1="0" x2="378" y2="30" stroke="#475569" strokeWidth="4" />
          <rect
            x="344"
            y="30"
            width="68"
            height="28"
            rx="6"
            fill={fillFor('projector', '#E2E8F0')}
            stroke={strokeFor('projector')}
            strokeWidth={sw('projector')}
          />
          <circle cx="358" cy="44" r="7" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="376" y="38" width="26" height="4" rx="2" fill="#94A3B8" />
          <rect x="376" y="46" width="26" height="4" rx="2" fill="#94A3B8" />
          <text x="378" y="72" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">
            PROJECTOR
          </text>
        </g>

        {/* Object 3: BOOKSHELF (clickable) */}
        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('bookshelf')}
        >
          <rect
            x="20"
            y="114"
            width="76"
            height="108"
            rx="6"
            fill={fillFor('bookshelf', '#E2E8F0')}
            stroke={strokeFor('bookshelf')}
            strokeWidth={sw('bookshelf')}
          />
          <line x1="24" y1="150" x2="92" y2="150" stroke="#475569" strokeWidth="2.5" />
          <line x1="24" y1="186" x2="92" y2="186" stroke="#475569" strokeWidth="2.5" />
          {/* Little books */}
          <rect x="28" y="124" width="10" height="24" rx="1.5" fill="#94A3B8" />
          <rect x="40" y="128" width="10" height="20" rx="1.5" fill="#CBD5E1" />
          <rect x="52" y="122" width="11" height="26" rx="1.5" fill="#94A3B8" />
          <rect x="32" y="160" width="11" height="24" rx="1.5" fill="#CBD5E1" />
          <rect x="45" y="164" width="12" height="20" rx="1.5" fill="#94A3B8" />
          <text x="58" y="237" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">
            BOOKSHELF
          </text>
        </g>

        {/* Teacher's Desk */}
        <rect x="136" y="176" width="188" height="16" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
        <rect x="148" y="192" width="12" height="50" fill="#B45309" />
        <rect x="300" y="192" width="12" height="50" fill="#B45309" />

        {/* Object 4: GLOBE on Desk (clickable) */}
        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('globe')}
        >
          <path d="M180 176 H212 M196 164 V176" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
          <circle
            cx="196"
            cy="142"
            r="22"
            fill={fillFor('globe', '#F8FAFC')}
            stroke={strokeFor('globe')}
            strokeWidth={sw('globe')}
          />
          <path d="M184 134 Q192 130 196 138 Q191 146 184 143 Z" fill="#94A3B8" opacity="0.55" />
          <path d="M201 136 Q211 138 209 149 Q202 154 198 147 Z" fill="#94A3B8" opacity="0.55" />
          <text x="196" y="214" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">
            GLOBE
          </text>
        </g>

        {/* Object 5: RUCKSACK beside Desk (clickable) */}
        <g
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelectObject?.('rucksack')}
        >
          <path d="M364 166 Q380 150 396 166" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <rect
            x="352"
            y="166"
            width="56"
            height="64"
            rx="16"
            fill={fillFor('rucksack', '#F8FAFC')}
            stroke={strokeFor('rucksack')}
            strokeWidth={sw('rucksack')}
          />
          <rect x="364" y="196" width="32" height="22" rx="6" fill="#FFFFFF" opacity="0.55" stroke="#334155" strokeWidth="1.5" />
          <line x1="368" y1="204" x2="392" y2="204" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <text x="380" y="246" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">
            RUCKSACK
          </text>
        </g>
      </svg>
    );
  }

  /* ---------------- 11. 3-PANEL COMIC: FOREST CAMPING ADVENTURE ---------------- */
  if (sceneKey === 'comic-camping') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Panel 1: Pitching the tent by the lake */}
        <div className="rounded-2xl overflow-hidden border border-emerald-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="78" fill="#BAE6FD" />
            <circle cx="188" cy="24" r="14" fill="#FDE047" />
            <polygon points="10,78 44,32 78,78" fill="#15803D" />
            <polygon points="148,78 178,38 208,78" fill="#166534" />
            <rect y="78" width="220" height="67" fill="#86EFAC" />
            <ellipse cx="176" cy="116" rx="46" ry="18" fill="#38BDF8" />
            {/* Orange tent */}
            <polygon points="56,120 96,68 136,120" fill="#F97316" stroke="#9A3412" strokeWidth="1.6" />
            <polygon points="84,120 96,92 108,120" fill="#7C2D12" />
            {/* Child pitching tent */}
            <rect x="28" y="92" width="18" height="26" rx="6" fill="#2563EB" />
            <circle cx="37" cy="81" r="9" fill="#FED7AA" />
            <path d="M28 79 Q37 69 46 79 Z" fill="#1E1B4B" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#15803D" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">1</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-emerald-950 bg-emerald-50">
            Putting up the tent
          </div>
        </div>

        {/* Panel 2: Sudden rainstorm */}
        <div className="rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="78" fill="#94A3B8" />
            <path d="M36 42 A14 14 0 0 1 54 22 A18 18 0 0 1 88 26 A12 12 0 0 1 94 42 Z" fill="#475569" />
            <path d="M120 40 A14 14 0 0 1 138 20 A18 18 0 0 1 174 24 A12 12 0 0 1 180 40 Z" fill="#334155" />
            {[36, 62, 88, 114, 140, 166, 190].map((x) => (
              <line key={x} x1={x} y1="48" x2={x - 7} y2="70" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
            ))}
            <rect y="78" width="220" height="67" fill="#4ADE80" />
            {/* Tent glowing warmly inside with torch */}
            <polygon points="62,124 110,66 158,124" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.6" />
            <polygon points="94,124 110,92 126,124" fill="#FEF08A" />
            {/* Two smiling children peeking from inside tent */}
            <circle cx="105" cy="112" r="6" fill="#FED7AA" />
            <circle cx="116" cy="112" r="6" fill="#FED7AA" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#334155" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">2</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-slate-900 bg-slate-100">
            Suddenly, it rained!
          </div>
        </div>

        {/* Panel 3: Rainbow & warm campfire */}
        <div className="rounded-2xl overflow-hidden border border-amber-200 bg-white shadow-sm">
          <svg viewBox="0 0 220 145" className="w-full h-auto block">
            <rect width="220" height="78" fill="#FEF3C7" />
            {/* Rainbow */}
            <path d="M26 78 A84 64 0 0 1 194 78" fill="none" stroke="#EF4444" strokeWidth="4" />
            <path d="M32 78 A78 58 0 0 1 188 78" fill="none" stroke="#F59E0B" strokeWidth="4" />
            <path d="M38 78 A72 52 0 0 1 182 78" fill="none" stroke="#22C55E" strokeWidth="4" />
            <path d="M44 78 A66 46 0 0 1 176 78" fill="none" stroke="#3B82F6" strokeWidth="4" />
            <rect y="78" width="220" height="67" fill="#86EFAC" />
            {/* Campfire */}
            <line x1="94" y1="126" x2="126" y2="116" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
            <line x1="94" y1="116" x2="126" y2="126" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
            <path d="M110 92 Q122 108 110 120 Q98 108 110 92 Z" fill="#F97316" />
            <path d="M110 100 Q116 110 110 118 Q104 110 110 100 Z" fill="#FDE047" />
            {/* Happy kids sitting on logs */}
            <rect x="44" y="96" width="18" height="26" rx="6" fill="#2563EB" />
            <circle cx="53" cy="84" r="9" fill="#FED7AA" />
            <rect x="158" y="96" width="18" height="26" rx="6" fill="#EC4899" />
            <circle cx="167" cy="84" r="9" fill="#FED7AA" />
            <rect x="8" y="8" width="22" height="22" rx="7" fill="#D97706" />
            <text x="19" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">3</text>
          </svg>
          <div className="px-2.5 py-2 text-center text-xs font-extrabold text-amber-950 bg-amber-50">
            Campfire &amp; rainbow!
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- 12. SPEAKING #3 PART 1: FIND THE DIFFERENCES (PARK) ---------------- */
  if (sceneKey === 'diff-park-left' || sceneKey === 'diff-park-right') {
    const isRight = sceneKey === 'diff-park-right';
    return (
      <svg
        viewBox="0 0 360 225"
        className="block w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
      >
        {/* Diff 4: Sunny sky (left) vs Cloudy sky (right) */}
        <rect width="360" height="122" fill={isRight ? '#CBD5E1' : '#7DD3FC'} />
        {isRight ? (
          <g fill="#94A3B8">
            <ellipse cx="290" cy="40" rx="28" ry="12" />
            <ellipse cx="312" cy="36" rx="20" ry="11" />
            <ellipse cx="272" cy="44" rx="18" ry="10" />
          </g>
        ) : (
          <circle cx="304" cy="38" r="22" fill="#FDE047" />
        )}

        {/* Park Lawn & Path */}
        <rect y="122" width="360" height="103" fill="#86EFAC" />
        <path d="M0 176 Q180 162 360 180 L360 205 Q180 190 0 204 Z" fill="#FDE68A" />

        {/* Diff 1: Clock Tower 3:00 (left) vs 5:00 (right) */}
        <rect x="34" y="42" width="52" height="92" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
        <polygon points="28,42 60,16 92,42" fill="#B45309" />
        <circle cx="60" cy="74" r="18" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
        <line x1="60" y1="74" x2="60" y2="61" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        {isRight ? (
          <line x1="60" y1="74" x2="67" y2="84" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
        ) : (
          <line x1="60" y1="74" x2="72" y2="74" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
        )}

        {/* Diff 2: Red bench (left) vs Blue bench (right) */}
        <g transform="translate(132, 128)">
          <rect x="0" y="0" width="82" height="14" rx="3" fill={isRight ? '#2563EB' : '#EF4444'} stroke="#1E293B" strokeWidth="1.4" />
          <rect x="0" y="18" width="82" height="10" rx="3" fill={isRight ? '#3B82F6' : '#DC2626'} stroke="#1E293B" strokeWidth="1.4" />
          <line x1="10" y1="28" x2="10" y2="42" stroke="#1E293B" strokeWidth="3.5" />
          <line x1="72" y1="28" x2="72" y2="42" stroke="#1E293B" strokeWidth="3.5" />
        </g>

        {/* Diff 5: Brown Dog (left) vs White Cat (right) beside bench */}
        {isRight ? (
          <g transform="translate(238, 154)">
            <ellipse cx="0" cy="8" rx="13" ry="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
            <circle cx="-11" cy="-2" r="7.5" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
            <polygon points="-17,-7 -15,-15 -10,-9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
            <polygon points="-6,-7 -7,-15 -12,-9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
            <circle cx="-13.5" cy="-3" r="1.2" fill="#0F172A" />
            <circle cx="-8.5" cy="-3" r="1.2" fill="#0F172A" />
            <path d="M12 6 Q22 -6 18 10" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ) : (
          <g transform="translate(238, 152)">
            <ellipse cx="0" cy="8" rx="15" ry="9" fill="#92400E" />
            <circle cx="-13" cy="-2" r="8.5" fill="#B45309" />
            <ellipse cx="-18" cy="1" rx="3" ry="6" fill="#78350F" />
            <circle cx="-15" cy="-4" r="1.4" fill="#0F172A" />
            <circle cx="-9" cy="-4" r="1.4" fill="#0F172A" />
            <rect x="-10" y="14" width="4" height="9" rx="1.5" fill="#78350F" />
            <rect x="6" y="14" width="4" height="9" rx="1.5" fill="#78350F" />
          </g>
        )}

        {/* Diff 3: 1 bicycle (left) vs 2 bicycles (right) */}
        <g transform="translate(292, 166)">
          <circle cx="-12" cy="12" r="9" fill="none" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="14" cy="12" r="9" fill="none" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M-12 12 L0 0 L14 12 M0 0 L0 12 M-4 0 H6" fill="none" stroke="#EAB308" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        {isRight && (
          <g transform="translate(326, 150) scale(0.85)">
            <circle cx="-12" cy="12" r="9" fill="none" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="14" cy="12" r="9" fill="none" stroke="#0F172A" strokeWidth="2.2" />
            <path d="M-12 12 L0 0 L14 12 M0 0 L0 12 M-4 0 H6" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        <rect x="10" y="10" width="66" height="22" rx="8" fill="#0F172A" opacity="0.82" />
        <text x="43" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
          {isRight ? 'Picture B' : 'Picture A'}
        </text>
      </svg>
    );
  }

  /* ---------------- 13. LISTENING PART 4 MINI OPTION ART ---------------- */
  return <MiniOptionArt sceneKey={sceneKey} />;
};
