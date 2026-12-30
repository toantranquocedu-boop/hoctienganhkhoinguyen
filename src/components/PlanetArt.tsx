import React, { useState } from 'react';
import type { SkillCategory } from '../types';

import listeningArt from '../assets/images/world_listening_diorama_1798552120956.jpg';
import readingArt from '../assets/images/world_reading_diorama_1798552121033.jpg';
import speakingArt from '../assets/images/world_speaking_diorama_1798552122466.jpg';
import mockArt from '../assets/images/world_mock_diorama_1798552124738.jpg';
import vocabArt from '../assets/images/world_vocab_diorama_1798552122689.jpg';

interface PlanetArtProps {
  worldId: SkillCategory;
  size?: number;
  variant?: 'orb' | 'scene';
  className?: string;
}

const WORLD_MEDIA: Partial<
  Record<
    SkillCategory,
    {
      src: string;
      alt: string;
      cropScale?: string;
      fallbackGradient: string;
    }
  >
> = {
  listening: {
    src: listeningArt,
    alt: 'Listening Planet celestial observatory diorama',
    cropScale: 'scale-[1.11]',
    fallbackGradient: 'from-sky-900 via-indigo-950 to-slate-950',
  },
  'reading-writing': {
    src: readingArt,
    alt: 'Reading and Writing enchanted floating library diorama',
    cropScale: 'scale-[1.03]',
    fallbackGradient: 'from-violet-950 via-indigo-950 to-slate-950',
  },
  speaking: {
    src: speakingArt,
    alt: 'Speaking Arena treetop broadcast amphitheater diorama',
    cropScale: 'scale-[1.03]',
    fallbackGradient: 'from-rose-950 via-slate-900 to-slate-950',
  },
  mock: {
    src: mockArt,
    alt: 'Full Mock Exams golden Cambridge astronomical academy diorama',
    cropScale: 'scale-[1.03]',
    fallbackGradient: 'from-amber-950 via-indigo-950 to-slate-950',
  },
  vocabulary: {
    src: vocabArt,
    alt: 'Vocabulary Kingdom emerald botanical greenhouse diorama',
    cropScale: 'scale-[1.03]',
    fallbackGradient: 'from-emerald-950 via-teal-950 to-slate-950',
  },
};

/**
 * Rich, layered storybook twilight illustration for Movers Bridge (6th world),
 * harmonized with the exact painterly indigo-and-amber aesthetic of the 5 diorama illustrations.
 */
const MoversBridgeArt: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 640 360"
    preserveAspectRatio="xMidYMid slice"
    className={`w-full h-full block ${className}`}
    role="img"
    aria-label="Movers Bridge dawn stepping-stone observatory island"
  >
    <defs>
      <linearGradient id="mvSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#090F24" />
        <stop offset="48%" stopColor="#1B2852" />
        <stop offset="78%" stopColor="#7C3F58" />
        <stop offset="100%" stopColor="#E68A47" />
      </linearGradient>
      <radialGradient id="mvSun" cx="50%" cy="68%" r="45%">
        <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
        <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="mvStone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F3DFC1" />
        <stop offset="55%" stopColor="#C89F74" />
        <stop offset="100%" stopColor="#7A563E" />
      </linearGradient>
      <linearGradient id="mvRock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5C4456" />
        <stop offset="60%" stopColor="#35273B" />
        <stop offset="100%" stopColor="#1A1529" />
      </linearGradient>
      <linearGradient id="mvCloud" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FBD3A8" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#262A53" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id="mvGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="50%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <filter id="mvGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Twilight-to-dawn sky */}
    <rect width="640" height="360" fill="url(#mvSky)" />
    <rect width="640" height="360" fill="url(#mvSun)" />

    {/* Distant stars & crescent moon */}
    {[
      [74, 42, 1.8],
      [142, 68, 1.3],
      [212, 34, 2.2],
      [290, 52, 1.4],
      [392, 36, 1.9],
      [464, 62, 1.4],
      [554, 46, 2.1],
      [592, 92, 1.3],
      [52, 114, 1.5],
      [340, 26, 1.3],
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#FEF9C3" opacity={0.85 - (i % 3) * 0.2} />
    ))}
    <path
      d="M526 56 A18 18 0 1 0 546 78 A14 14 0 1 1 526 56 Z"
      fill="#FEF3C7"
      filter="url(#mvGlow)"
    />

    {/* Back fluffy dawn clouds */}
    <g fill="url(#mvCloud)" opacity="0.72">
      <ellipse cx="90" cy="284" rx="130" ry="42" />
      <ellipse cx="195" cy="296" rx="110" ry="38" />
      <ellipse cx="535" cy="282" rx="145" ry="46" />
      <ellipse cx="420" cy="304" rx="120" ry="38" />
    </g>

    {/* Astrolabe golden launch arc */}
    <ellipse
      cx="320"
      cy="210"
      rx="238"
      ry="52"
      fill="none"
      stroke="url(#mvGold)"
      strokeWidth="2.5"
      opacity="0.45"
      transform="rotate(-7 320 210)"
    />

    {/* Left floating stepping-stone islet */}
    <g transform="translate(88, 212)">
      <path d="M0 18 Q36 8 76 18 L56 62 Q36 74 20 56 Z" fill="url(#mvRock)" />
      <ellipse cx="38" cy="18" rx="40" ry="12" fill="#3F7A54" />
      <ellipse cx="38" cy="15" rx="33" ry="8" fill="#63A36B" />
      {/* Tiny glowing lantern post */}
      <rect x="44" y="-12" width="3.5" height="26" fill="#47332C" />
      <circle cx="45.8" cy="-14" r="6" fill="#FDE047" filter="url(#mvGlow)" />
      <circle cx="45.8" cy="-14" r="3" fill="#FFFBEB" />
    </g>

    {/* Right floating stepping-stone islet */}
    <g transform="translate(476, 198)">
      <path d="M0 18 Q42 6 82 20 L62 66 Q40 80 18 60 Z" fill="url(#mvRock)" />
      <ellipse cx="41" cy="18" rx="42" ry="13" fill="#3F7A54" />
      <ellipse cx="41" cy="15" rx="34" ry="8.5" fill="#63A36B" />
      {/* Stylized pine tree */}
      <polygon points="56,-22 44,10 68,10" fill="#1E4D3B" />
      <polygon points="56,-34 47,-6 65,-6" fill="#2E6B52" />
      {/* Lantern */}
      <rect x="22" y="-10" width="3.5" height="24" fill="#47332C" />
      <circle cx="23.8" cy="-12" r="5.5" fill="#FDE047" filter="url(#mvGlow)" />
    </g>

    {/* Main Center Island: Movers Launchpad & Arched Stone Bridge */}
    <g transform="translate(174, 152)">
      {/* Floating rocky underside */}
      <path
        d="M14 74 Q146 52 278 74 L244 134 Q190 162 146 154 Q100 164 46 132 Z"
        fill="url(#mvRock)"
      />
      <path
        d="M62 84 L96 146 L146 152 L192 142 L228 84 Z"
        fill="#241A2E"
        opacity="0.55"
      />

      {/* Lush terraced turf */}
      <ellipse cx="146" cy="74" rx="136" ry="30" fill="#2D6A4F" />
      <ellipse cx="146" cy="69" rx="124" ry="24" fill="#4D8B5B" />

      {/* Warm cobblestone courtyard */}
      <ellipse cx="146" cy="68" rx="88" ry="17" fill="url(#mvStone)" />

      {/* Left & Right sandstone bridge towers */}
      <rect x="44" y="18" width="36" height="52" rx="4" fill="url(#mvStone)" stroke="#6B4A35" strokeWidth="1.5" />
      <polygon points="40,20 62,-8 84,20" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.5" />
      <rect x="55" y="36" width="14" height="22" rx="7" fill="#FDE047" filter="url(#mvGlow)" />

      <rect x="212" y="18" width="36" height="52" rx="4" fill="url(#mvStone)" stroke="#6B4A35" strokeWidth="1.5" />
      <polygon points="208,20 230,-8 252,20" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.5" />
      <rect x="223" y="36" width="14" height="22" rx="7" fill="#FDE047" filter="url(#mvGlow)" />

      {/* Connecting stone arch bridge */}
      <path
        d="M78 44 Q146 16 214 44 L214 66 Q146 38 78 66 Z"
        fill="url(#mvStone)"
        stroke="#6B4A35"
        strokeWidth="1.5"
      />
      {/* Warm glowing archway */}
      <path d="M126 66 Q146 42 166 66 Z" fill="#FDBA74" opacity="0.55" />

      {/* Vintage Brass & Cream Storybook Rocket on Launch Pedestal */}
      <g transform="translate(146, 16)">
        {/* Exhaust glow */}
        <ellipse cx="0" cy="40" rx="22" ry="7" fill="#FDE047" opacity="0.7" filter="url(#mvGlow)" />
        {/* Fins */}
        <path d="M-16 24 L-30 42 L-14 36 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
        <path d="M16 24 L30 42 L14 36 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
        {/* Hull */}
        <path
          d="M0 -54 C16 -32 20 -6 18 32 L-18 32 C-20 -6 -16 -32 0 -54 Z"
          fill="#FFFBEB"
          stroke="#78350F"
          strokeWidth="1.8"
        />
        {/* Nose cone */}
        <path d="M0 -54 C10 -40 14 -26 15 -16 L-15 -16 C-14 -26 -10 -40 0 -54 Z" fill="#EA580C" />
        {/* Brass trim bands */}
        <rect x="-17" y="16" width="34" height="6" rx="2" fill="url(#mvGold)" />
        {/* Glowing porthole */}
        <circle cx="0" cy="-2" r="9.5" fill="#38BDF8" stroke="url(#mvGold)" strokeWidth="3" />
        <circle cx="-3" cy="-5" r="2.6" fill="#FFFFFF" opacity="0.85" />
      </g>

      {/* Wooden rope bridges to side islets */}
      <path d="M-32 76 Q14 90 52 72" fill="none" stroke="#9A6B46" strokeWidth="4" strokeLinecap="round" />
      <path d="M240 72 Q278 88 318 66" fill="none" stroke="#9A6B46" strokeWidth="4" strokeLinecap="round" />
    </g>

    {/* Foreground soft clouds */}
    <g fill="url(#mvCloud)" opacity="0.62">
      <ellipse cx="54" cy="342" rx="140" ry="38" />
      <ellipse cx="586" cy="346" rx="150" ry="42" />
    </g>
  </svg>
);

/**
 * Displays high-fidelity illustrated world dioramas in either panoramic 'scene' mode
 * or circular celestial 'orb' medallion mode, with resilient fallback styling.
 */
export const PlanetArt: React.FC<PlanetArtProps> = ({
  worldId,
  size = 184,
  variant = 'orb',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const media = WORLD_MEDIA[worldId];

  if (variant === 'scene') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${
          media?.fallbackGradient || 'from-amber-950 via-indigo-950 to-slate-950'
        } ${className}`}
      >
        {media && !failed ? (
          <img
            src={media.src}
            alt={media.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
              media.cropScale || 'scale-[1.03]'
            }`}
          />
        ) : (
          <MoversBridgeArt />
        )}
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full overflow-hidden ring-2 ring-white/25 shadow-[0_18px_38px_rgba(2,6,23,0.6)] bg-gradient-to-br ${
        media?.fallbackGradient || 'from-amber-950 via-indigo-950 to-slate-950'
      } ${className}`}
    >
      {media && !failed ? (
        <img
          src={media.src}
          alt={media.alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${media.cropScale || 'scale-[1.05]'}`}
        />
      ) : (
        <MoversBridgeArt />
      )}
      {/* Subtle lens rim sheen */}
      <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25 bg-gradient-to-b from-white/10 via-transparent to-black/30" />
    </div>
  );
};
