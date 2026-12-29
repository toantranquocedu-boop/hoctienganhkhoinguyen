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

export const SceneIllustration: React.FC<SceneProps> = ({
  sceneKey,
  colourMap = {},
  onSelectObject,
  selectedObjectId,
}) => {
  // Interactive Listening Part 5 Space Lab colouring scene
  if (sceneKey === 'colour-lab') {
    const fillFor = (id: string, fallback = '#F1F5F9') =>
      colourMap[id] && COLOUR_HEX[colourMap[id]] ? COLOUR_HEX[colourMap[id]] : fallback;

    const strokeFor = (id: string) =>
      selectedObjectId === id ? '#0EA5E9' : '#334155';

    return (
      <svg viewBox="0 0 420 260" className="w-full max-h-[248px] h-auto rounded-2xl border-2 border-slate-200 bg-white shadow-inner">
        {/* Room walls & floor */}
        <rect x="0" y="0" width="420" height="190" fill="#F8FAFC" />
        <rect x="0" y="190" width="420" height="70" fill="#E2E8F0" />
        <line x1="0" y1="190" x2="420" y2="190" stroke="#94A3B8" strokeWidth="2" />

        {/* Wall Poster with interactive PLANET */}
        <rect x="44" y="28" width="118" height="92" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="3" />
        <circle cx="64" cy="48" r="2" fill="#FFF" />
        <circle cx="142" cy="44" r="2.5" fill="#FDE047" />
        <circle cx="136" cy="96" r="1.8" fill="#FFF" />
        <g
          className="cursor-pointer transition-transform hover:opacity-90"
          onClick={() => onSelectObject?.('planet')}
        >
          <ellipse cx="102" cy="76" rx="34" ry="8" fill="none" stroke="#CBD5E1" strokeWidth="3" transform="rotate(-14 102 76)" />
          <circle
            cx="102"
            cy="75"
            r="22"
            fill={fillFor('planet', '#E2E8F0')}
            stroke={strokeFor('planet')}
            strokeWidth={selectedObjectId === 'planet' ? 4 : 2.5}
          />
          <text x="102" y="114" textAnchor="middle" fontSize="10" fill="#F8FAFC" fontWeight="700">
            PLANET
          </text>
        </g>

        {/* Window */}
        <rect x="285" y="26" width="96" height="84" rx="6" fill="#E0F2FE" stroke="#64748B" strokeWidth="3" />
        <line x1="333" y1="26" x2="333" y2="110" stroke="#64748B" strokeWidth="2.5" />
        <line x1="285" y1="68" x2="381" y2="68" stroke="#64748B" strokeWidth="2.5" />

        {/* Desk with interactive ROCKET */}
        <rect x="150" y="148" width="140" height="12" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <rect x="162" y="160" width="10" height="58" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        <rect x="268" y="160" width="10" height="58" fill="#94A3B8" stroke="#475569" strokeWidth="2" />

        <g
          className="cursor-pointer transition-transform hover:opacity-90"
          onClick={() => onSelectObject?.('rocket')}
        >
          <path
            d="M220 72 Q238 96 238 138 L202 138 Q202 96 220 72 Z"
            fill={fillFor('rocket', '#F1F5F9')}
            stroke={strokeFor('rocket')}
            strokeWidth={selectedObjectId === 'rocket' ? 4 : 2.5}
          />
          <circle cx="220" cy="108" r="7" fill="#BAE6FD" stroke="#334155" strokeWidth="2" />
          <polygon points="202,126 190,146 202,140" fill={fillFor('rocket', '#CBD5E1')} stroke="#334155" strokeWidth="2" />
          <polygon points="238,126 250,146 238,140" fill={fillFor('rocket', '#CBD5E1')} stroke="#334155" strokeWidth="2" />
          <text x="220" y="176" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">
            ROCKET
          </text>
        </g>

        {/* Box & interactive HELMET on floor */}
        <rect x="34" y="178" width="54" height="44" rx="4" fill="#D6D3D1" stroke="#57534E" strokeWidth="2" />
        <g
          className="cursor-pointer transition-transform hover:opacity-90"
          onClick={() => onSelectObject?.('helmet')}
        >
          <circle
            cx="120"
            cy="208"
            r="24"
            fill={fillFor('helmet', '#F8FAFC')}
            stroke={strokeFor('helmet')}
            strokeWidth={selectedObjectId === 'helmet' ? 4 : 2.5}
          />
          <rect x="104" y="198" width="32" height="16" rx="8" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
          <text x="120" y="246" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">
            HELMET
          </text>
        </g>

        {/* Chair & interactive BACKPACK */}
        <rect x="320" y="140" width="60" height="42" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        <rect x="316" y="182" width="68" height="10" rx="3" fill="#64748B" stroke="#334155" strokeWidth="2" />
        <line x1="324" y1="192" x2="324" y2="226" stroke="#334155" strokeWidth="4" />
        <line x1="376" y1="192" x2="376" y2="226" stroke="#334155" strokeWidth="4" />

        <g
          className="cursor-pointer transition-transform hover:opacity-90"
          onClick={() => onSelectObject?.('backpack')}
        >
          <rect
            x="328"
            y="138"
            width="44"
            height="44"
            rx="12"
            fill={fillFor('backpack', '#F8FAFC')}
            stroke={strokeFor('backpack')}
            strokeWidth={selectedObjectId === 'backpack' ? 4 : 2.5}
          />
          <rect x="338" y="158" width="24" height="14" rx="4" fill="#FFFFFF" opacity="0.5" stroke="#334155" strokeWidth="1.8" />
          <path d="M342 138 Q350 126 358 138" fill="none" stroke="#334155" strokeWidth="3" />
          <text x="350" y="244" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">
            BACKPACK
          </text>
        </g>
      </svg>
    );
  }

  // Interactive Listening Part 5 Kitchen Colouring Scene
  if (sceneKey === 'colour-kitchen') {
    const fillFor = (id: string, fallback = '#F8FAFC') =>
      colourMap[id] && COLOUR_HEX[colourMap[id]] ? COLOUR_HEX[colourMap[id]] : fallback;
    const strokeFor = (id: string) =>
      selectedObjectId === id ? '#0EA5E9' : '#334155';

    return (
      <svg viewBox="0 0 420 260" className="w-full max-h-[248px] h-auto rounded-2xl border-2 border-amber-200 bg-white shadow-inner">
        <rect x="0" y="0" width="420" height="178" fill="#FEFCE8" />
        <rect x="0" y="178" width="420" height="82" fill="#E2E8F0" />
        <rect x="172" y="24" width="96" height="72" rx="6" fill="#BAE6FD" stroke="#64748B" strokeWidth="3" />
        <line x1="220" y1="24" x2="220" y2="96" stroke="#64748B" strokeWidth="2.5" />
        <rect x="130" y="142" width="188" height="14" rx="3" fill="#D6D3D1" stroke="#475569" strokeWidth="2" />
        <rect x="136" y="156" width="176" height="68" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('fridge')}>
          <rect x="28" y="42" width="84" height="176" rx="10" fill={fillFor('fridge', '#F1F5F9')} stroke={strokeFor('fridge')} strokeWidth={selectedObjectId === 'fridge' ? 4 : 2.5} />
          <line x1="28" y1="104" x2="112" y2="104" stroke="#475569" strokeWidth="2" />
          <line x1="96" y1="74" x2="96" y2="92" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <line x1="96" y1="120" x2="96" y2="152" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <text x="70" y="238" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">FRIDGE</text>
        </g>
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('clock')}>
          <circle cx="350" cy="64" r="28" fill={fillFor('clock', '#FFFFFF')} stroke={strokeFor('clock')} strokeWidth={selectedObjectId === 'clock' ? 4 : 2.5} />
          <line x1="350" y1="64" x2="350" y2="46" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <line x1="350" y1="64" x2="364" y2="68" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <text x="350" y="106" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">CLOCK</text>
        </g>
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('bowl')}>
          <path d="M156 122 L212 122 Q206 144 184 144 Q162 144 156 122 Z" fill={fillFor('bowl', '#F8FAFC')} stroke={strokeFor('bowl')} strokeWidth={selectedObjectId === 'bowl' ? 4 : 2.5} />
          <text x="184" y="172" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">BOWL</text>
        </g>
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('kettle')}>
          <path d="M242 142 Q242 108 266 108 Q290 108 290 142 Z" fill={fillFor('kettle', '#F8FAFC')} stroke={strokeFor('kettle')} strokeWidth={selectedObjectId === 'kettle' ? 4 : 2.5} />
          <path d="M250 108 Q266 94 282 108" fill="none" stroke="#334155" strokeWidth="3" />
          <polygon points="290,122 304,112 296,130" fill={fillFor('kettle', '#CBD5E1')} stroke="#334155" strokeWidth="1.5" />
          <text x="268" y="172" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">KETTLE</text>
        </g>
        <g className="cursor-pointer hover:opacity-90" onClick={() => onSelectObject?.('towel')}>
          <rect x="338" y="144" width="42" height="68" rx="6" fill={fillFor('towel', '#F8FAFC')} stroke={strokeFor('towel')} strokeWidth={selectedObjectId === 'towel' ? 4 : 2.5} />
          <line x1="342" y1="196" x2="376" y2="196" stroke="#94A3B8" strokeWidth="2" />
          <text x="359" y="232" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="700">TOWEL</text>
        </g>
      </svg>
    );
  }

  // Zoo map scene (Listening #3 Part 1)
  if (sceneKey === 'zoo-map') {
    return (
      <svg viewBox="0 0 420 240" className="w-full max-h-[228px] h-auto rounded-2xl border-2 border-emerald-200 shadow-inner">
        <rect x="0" y="0" width="420" height="240" fill="#DCFCE7" />
        <path d="M0 130 Q200 110 420 135" fill="none" stroke="#FDE68A" strokeWidth="26" strokeLinecap="round" />
        <ellipse cx="96" cy="64" rx="64" ry="34" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
        <text x="80" y="70" fontSize="24">🐧</text>
        <text x="116" y="72" fontSize="20">🐧</text>
        <text x="96" y="108" textAnchor="middle" fontSize="10" fill="#0C4A6E" fontWeight="800">PENGUINS</text>
        <text x="304" y="74" fontSize="34">🦒</text>
        <text x="350" y="68" fontSize="26">🌳</text>
        <text x="318" y="100" textAnchor="middle" fontSize="10" fill="#14532D" fontWeight="800">GIRAFFE</text>
        <rect x="24" y="156" width="120" height="62" rx="14" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2" />
        <text x="68" y="198" fontSize="32">🐘</text>
        <rect x="278" y="154" width="114" height="64" rx="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.5" />
        <text x="335" y="182" textAnchor="middle" fontSize="11" fill="#92400E" fontWeight="800">ZOO CAFÉ</text>
        <text x="315" y="206" fontSize="20">🍦</text>
        <text x="348" y="206" fontSize="18">☕</text>
        <text x="180" y="136" fontSize="22">📸</text>
        <text x="220" y="136" fontSize="22">👧</text>
        <text x="148" y="72" fontSize="20">👨</text>
      </svg>
    );
  }

  // Bedroom Spot the Difference (Speaking #2 Part 1)
  if (sceneKey === 'diff-room-left' || sceneKey === 'diff-room-right') {
    const isLeft = sceneKey === 'diff-room-left';
    return (
      <svg viewBox="0 0 280 185" className="w-full h-auto rounded-2xl border-2 border-violet-200 bg-white shadow-sm">
        <rect x="0" y="0" width="280" height="132" fill="#F5F3FF" />
        <rect x="0" y="132" width="280" height="53" fill="#E2E8F0" />
        <rect x="186" y="24" width="70" height="66" rx="5" fill={isLeft ? '#BAE6FD' : '#1E293B'} stroke="#64748B" strokeWidth="3" />
        {isLeft ? <circle cx="222" cy="52" r="10" fill="#FACC15" /> : <text x="210" y="58" fontSize="18">🌙</text>}
        <rect x="26" y="34" width="44" height="50" rx="4" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
        <text x="48" y="64" textAnchor="middle" fontSize="18">🚀</text>
        {!isLeft && (
          <>
            <rect x="82" y="34" width="44" height="50" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <text x="104" y="64" textAnchor="middle" fontSize="18">🪐</text>
          </>
        )}
        <circle cx="156" cy="46" r="16" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
        <line x1="156" y1="46" x2="156" y2="34" stroke="#0F172A" strokeWidth="2" />
        <line x1="156" y1="46" x2={isLeft ? '166' : '145'} y2="46" stroke="#0F172A" strokeWidth="2" />
        <rect x="22" y="106" width="128" height="44" rx="8" fill={isLeft ? '#A78BFA' : '#34D399'} stroke="#334155" strokeWidth="2" />
        <rect x="26" y="96" width="34" height="16" rx="5" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
        <rect x="166" y="114" width="34" height="36" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <polygon points="172,114 194,114 189,94 177,94" fill={isLeft ? '#EF4444' : '#FACC15'} stroke="#334155" strokeWidth="1.5" />
        <text x={isLeft ? '88' : '226'} y={isLeft ? '118' : '164'} fontSize="22">🐱</text>
        <rect x="8" y="8" width="72" height="18" rx="9" fill={isLeft ? '#4F46E5' : '#E11D48'} />
        <text x="44" y="20" textAnchor="middle" fontSize="9.5" fill="#FFF" fontWeight="800">
          {isLeft ? 'PICTURE A' : 'PICTURE B'}
        </text>
      </svg>
    );
  }

  // 3-panel Storybook Comic Strip: Lost Puppy (R&W #3 Part 7 & Speaking #2 Part 3)
  if (sceneKey === 'comic-puppy') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Panel 1: Sad puppy beside park bench */}
        <div className="rounded-2xl overflow-hidden border-2 border-emerald-300 bg-white shadow-md">
          <svg viewBox="0 0 220 140" className="w-full h-auto block">
            <rect width="220" height="86" fill="#BAE6FD" />
            <circle cx="186" cy="24" r="14" fill="#FDE047" />
            <rect y="86" width="220" height="54" fill="#86EFAC" />
            <ellipse cx="48" cy="84" rx="34" ry="20" fill="#22C55E" />
            {/* Park Bench */}
            <rect x="28" y="66" width="84" height="10" rx="3" fill="#B45309" />
            <rect x="28" y="80" width="84" height="12" rx="3" fill="#92400E" />
            <rect x="36" y="76" width="6" height="32" fill="#78350F" />
            <rect x="98" y="76" width="6" height="32" fill="#78350F" />
            {/* Sad puppy */}
            <ellipse cx="148" cy="108" rx="18" ry="12" fill="#D97706" />
            <circle cx="136" cy="92" r="13" fill="#F59E0B" />
            <ellipse cx="126" cy="95" rx="5" ry="9" fill="#92400E" transform="rotate(14 126 95)" />
            <ellipse cx="147" cy="95" rx="5" ry="9" fill="#92400E" transform="rotate(-14 147 95)" />
            <circle cx="132" cy="90" r="2" fill="#1E293B" />
            <circle cx="140" cy="90" r="2" fill="#1E293B" />
            <circle cx="136" cy="95" r="2.5" fill="#1E293B" />
            <path d="M132 100 Q136 97 140 100" fill="none" stroke="#1E293B" strokeWidth="1.5" />
            {/* Red collar + gold tag */}
            <rect x="128" y="102" width="17" height="4" rx="2" fill="#EF4444" />
            <circle cx="136" cy="108" r="3" fill="#FDE047" />
            {/* Panel number */}
            <circle cx="18" cy="18" r="11" fill="#047857" />
            <text x="18" y="22" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">1</text>
          </svg>
          <div className="px-2 py-1.5 text-center text-xs font-extrabold text-emerald-950 bg-emerald-50">
            Lost puppy in the park
          </div>
        </div>

        {/* Panel 2: Kind girl calling the phone number */}
        <div className="rounded-2xl overflow-hidden border-2 border-sky-300 bg-white shadow-md">
          <svg viewBox="0 0 220 140" className="w-full h-auto block">
            <rect width="220" height="86" fill="#E0F2FE" />
            <rect y="86" width="220" height="54" fill="#86EFAC" />
            <circle cx="40" cy="24" r="18" fill="#FFF" opacity="0.85" />
            {/* Girl */}
            <rect x="74" y="68" width="28" height="42" rx="10" fill="#EC4899" />
            <circle cx="88" cy="52" r="15" fill="#FED7AA" />
            <path d="M72 52 Q72 34 88 34 Q104 34 104 52 L102 45 Q88 38 74 45 Z" fill="#451A03" />
            <circle cx="83" cy="52" r="1.8" fill="#1E293B" />
            <circle cx="93" cy="52" r="1.8" fill="#1E293B" />
            <path d="M83 58 Q88 62 93 58" fill="none" stroke="#9F1239" strokeWidth="1.6" />
            {/* Smartphone near ear */}
            <rect x="100" y="44" width="9" height="16" rx="2" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
            {/* Sitting puppy beside her */}
            <ellipse cx="144" cy="108" rx="16" ry="11" fill="#D97706" />
            <circle cx="136" cy="92" r="12" fill="#F59E0B" />
            <rect x="128" y="101" width="16" height="4" rx="2" fill="#EF4444" />
            <circle cx="136" cy="107" r="3" fill="#FDE047" />
            {/* Signal waves */}
            <path d="M114 42 Q122 36 122 48" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
            <circle cx="18" cy="18" r="11" fill="#0369A1" />
            <text x="18" y="22" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">2</text>
          </svg>
          <div className="px-2 py-1.5 text-center text-xs font-extrabold text-sky-950 bg-sky-50">
            Calling the phone number
          </div>
        </div>

        {/* Panel 3: Joyful owner reunites & hugs puppy */}
        <div className="rounded-2xl overflow-hidden border-2 border-amber-300 bg-white shadow-md">
          <svg viewBox="0 0 220 140" className="w-full h-auto block">
            <rect width="220" height="86" fill="#FEF3C7" />
            <circle cx="192" cy="24" r="14" fill="#F59E0B" />
            <rect y="86" width="220" height="54" fill="#86EFAC" />
            {/* Happy Boy */}
            <rect x="64" y="66" width="30" height="46" rx="10" fill="#2563EB" />
            <circle cx="79" cy="50" r="15" fill="#FED7AA" />
            <path d="M64 46 Q79 30 94 46 Z" fill="#1E1B4B" />
            <circle cx="74" cy="49" r="1.8" fill="#1E293B" />
            <circle cx="84" cy="49" r="1.8" fill="#1E293B" />
            <path d="M72 56 Q79 62 86 56" fill="none" stroke="#1E293B" strokeWidth="1.8" />
            {/* Puppy jumping up into hug */}
            <ellipse cx="104" cy="84" rx="13" ry="10" fill="#F59E0B" transform="rotate(-18 104 84)" />
            <circle cx="110" cy="70" r="10" fill="#FBBF24" />
            <circle cx="107" cy="68" r="1.5" fill="#1E293B" />
            <circle cx="114" cy="68" r="1.5" fill="#1E293B" />
            {/* Girl waving */}
            <rect x="150" y="72" width="24" height="38" rx="9" fill="#EC4899" />
            <circle cx="162" cy="56" r="13" fill="#FED7AA" />
            <path d="M149 56 Q162 40 175 56 Z" fill="#451A03" />
            <circle cx="122" cy="44" r="5" fill="#FB7185" />
            <circle cx="132" cy="36" r="3.5" fill="#F43F5E" />
            <circle cx="18" cy="18" r="11" fill="#B45309" />
            <text x="18" y="22" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">3</text>
          </svg>
          <div className="px-2 py-1.5 text-center text-xs font-extrabold text-amber-950 bg-amber-50">
            Happy reunion!
          </div>
        </div>
      </div>
    );
  }

  // Park picnic scene (Listening Part 1)
  if (sceneKey === 'park-picnic') {
    return (
      <svg viewBox="0 0 420 240" className="w-full max-h-[228px] h-auto rounded-2xl border-2 border-sky-200 shadow-inner">
        <rect x="0" y="0" width="420" height="130" fill="#BAE6FD" />
        <circle cx="366" cy="40" r="22" fill="#FDE047" />
        <ellipse cx="90" cy="42" rx="34" ry="14" fill="#FFF" opacity="0.9" />
        <ellipse cx="220" cy="34" rx="42" ry="15" fill="#FFF" opacity="0.85" />
        {/* Rolling park grass */}
        <path d="M0 126 Q140 100 280 122 T420 112 L420 240 L0 240 Z" fill="#86EFAC" />
        {/* Pond & Ducks */}
        <ellipse cx="330" cy="186" rx="68" ry="28" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="2" />
        <text x="322" y="190" fontSize="22">🦆</text>
        {/* Trees */}
        <rect x="44" y="96" width="14" height="44" fill="#78350F" />
        <circle cx="51" cy="86" r="28" fill="#22C55E" />
        {/* Yellow Kite flying */}
        <line x1="92" y1="138" x2="128" y2="56" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 3" />
        <polygon points="128,36 144,54 128,72 112,54" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        {/* Characters with labels */}
        <text x="48" y="176" fontSize="28">🚴</text>
        <rect x="30" y="182" width="54" height="16" rx="8" fill="#1E293B" opacity="0.85" />
        <text x="57" y="193" textAnchor="middle" fontSize="9" fill="#FFF" fontWeight="700">Tom (Ex.)</text>

        <text x="86" y="146" fontSize="24">👧</text>
        <text x="150" y="168" fontSize="26">🎨</text>
        <text x="148" y="192" fontSize="9" fill="#1E293B" fontWeight="800">Painting</text>

        {/* Blanket + Sandwich boy */}
        <polygon points="200,192 268,186 278,220 192,226" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
        <text x="218" y="196" fontSize="22">👦</text>
        <text x="242" y="210" fontSize="18">🥪</text>

        {/* Woman with camera */}
        <text x="348" y="156" fontSize="24">👩</text>
        <text x="372" y="152" fontSize="16">📷</text>
      </svg>
    );
  }

  // Spot the Difference Left & Right (Speaking Part 1)
  if (sceneKey === 'diff-left' || sceneKey === 'diff-right') {
    const isLeft = sceneKey === 'diff-left';
    return (
      <svg viewBox="0 0 280 185" className="w-full h-auto rounded-2xl border-2 border-indigo-200 bg-white shadow-sm">
        {/* Sky */}
        <rect x="0" y="0" width="280" height="110" fill={isLeft ? '#BAE6FD' : '#CBD5E1'} />
        {/* Sun vs Rain cloud */}
        {isLeft ? (
          <circle cx="54" cy="40" r="20" fill="#FACC15" />
        ) : (
          <g>
            <ellipse cx="64" cy="40" rx="28" ry="14" fill="#64748B" />
            <ellipse cx="48" cy="34" rx="18" ry="12" fill="#94A3B8" />
            <line x1="50" y1="58" x2="46" y2="72" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
            <line x1="66" y1="58" x2="62" y2="72" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="58" x2="76" y2="72" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {/* Hills & Ground */}
        <path d="M0 105 Q100 78 200 104 T280 96 L280 185 L0 185 Z" fill="#86EFAC" />
        {/* Tent (green vs orange) */}
        <polygon points="48,144 90,82 132,144" fill={isLeft ? '#16A34A' : '#F97316'} stroke="#1E293B" strokeWidth="2.5" />
        <polygon points="90,82 104,144 76,144" fill={isLeft ? '#14532D' : '#9A3412'} />
        {/* Pond with 2 vs 3 ducks */}
        <ellipse cx="204" cy="144" rx="58" ry="22" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        <text x="168" y="146" fontSize="18">🦆</text>
        <text x="198" y="150" fontSize="18">🦆</text>
        {!isLeft && <text x="226" y="142" fontSize="18">🦆</text>}
        {/* Badge */}
        <rect x="10" y="10" width="74" height="20" rx="10" fill={isLeft ? '#2563EB' : '#E11D48'} />
        <text x="47" y="24" textAnchor="middle" fontSize="10" fill="#FFF" fontWeight="800">
          {isLeft ? 'PICTURE A' : 'PICTURE B'}
        </text>
      </svg>
    );
  }

  // 3-panel Storybook Comic Strip: Milo's Beach Adventure (Writing Part 7 & Speaking Part 3)
  if (sceneKey === 'comic-beach') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Panel 1: Fox building sandcastle */}
        <div className="rounded-2xl overflow-hidden border-2 border-sky-300 bg-white shadow-md">
          <svg viewBox="0 0 220 140" className="w-full h-auto block">
            <rect width="220" height="72" fill="#7DD3FC" />
            <circle cx="186" cy="24" r="16" fill="#FDE047" />
            <rect y="72" width="220" height="22" fill="#0EA5E9" />
            <path d="M0 94 Q110 82 220 96 L220 140 L0 140 Z" fill="#FDE68A" />
            {/* Sandcastle */}
            <rect x="116" y="74" width="60" height="44" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            <rect x="116" y="64" width="14" height="14" fill="#FBBF24" />
            <rect x="139" y="54" width="14" height="24" fill="#FBBF24" />
            <rect x="162" y="64" width="14" height="14" fill="#FBBF24" />
            <polygon points="146,54 146,40 162,46 146,52" fill="#EF4444" />
            <rect x="139" y="96" width="14" height="22" rx="7" fill="#78350F" />
            {/* Fox kid Milo */}
            <rect x="52" y="84" width="26" height="32" rx="9" fill="#38BDF8" />
            <circle cx="65" cy="68" r="15" fill="#F97316" />
            <polygon points="52,58 48,40 62,53" fill="#F97316" />
            <polygon points="78,58 82,40 68,53" fill="#F97316" />
            <circle cx="60" cy="68" r="2" fill="#1E293B" />
            <circle cx="70" cy="68" r="2" fill="#1E293B" />
            <path d="M60 74 Q65 78 70 74" fill="none" stroke="#1E293B" strokeWidth="1.6" />
            <circle cx="18" cy="18" r="11" fill="#0284C7" />
            <text x="18" y="22" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">1</text>
          </svg>
          <div className="px-2 py-1.5 text-center text-xs font-extrabold text-sky-950 bg-sky-50">
            Building a sandcastle
          </div>
        </div>

        {/* Panel 2: Big wave splashes half the castle */}
        <div className="rounded-2xl overflow-hidden border-2 border-blue-300 bg-white shadow-md">
          <svg viewBox="0 0 220 140" className="w-full h-auto block">
            <rect width="220" height="72" fill="#BAE6FD" />
            <path d="M0 94 Q110 82 220 96 L220 140 L0 140 Z" fill="#FDE68A" />
            {/* Giant crashing wave */}
            <path d="M120 120 Q124 38 190 42 Q216 44 220 74 L220 126 Z" fill="#0284C7" />
            <path d="M112 108 Q118 46 172 48 Q186 52 178 68 Q154 64 136 108 Z" fill="#38BDF8" />
            <circle cx="122" cy="70" r="5" fill="#FFF" />
            <circle cx="136" cy="54" r="4" fill="#FFF" />
            <circle cx="108" cy="82" r="4.5" fill="#FFF" />
            {/* Half castle */}
            <rect x="116" y="96" width="38" height="22" rx="3" fill="#D97706" />
            {/* Surprised Fox Milo */}
            <rect x="46" y="84" width="26" height="32" rx="9" fill="#38BDF8" />
            <circle cx="59" cy="68" r="15" fill="#F97316" />
            <polygon points="46,58 42,40 56,53" fill="#F97316" />
            <polygon points="72,58 76,40 62,53" fill="#F97316" />
            <circle cx="54" cy="67" r="2.5" fill="#1E293B" />
            <circle cx="64" cy="67" r="2.5" fill="#1E293B" />
            <ellipse cx="59" cy="75" rx="3.5" ry="4.5" fill="#1E293B" />
            <circle cx="18" cy="18" r="11" fill="#1D4ED8" />
            <text x="18" y="22" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">2</text>
          </svg>
          <div className="px-2 py-1.5 text-center text-xs font-extrabold text-blue-950 bg-blue-50">
            A big wave hits!
          </div>
        </div>

        {/* Panel 3: Friendly crab brings shiny shell */}
        <div className="rounded-2xl overflow-hidden border-2 border-amber-300 bg-white shadow-md">
          <svg viewBox="0 0 220 140" className="w-full h-auto block">
            <rect width="220" height="72" fill="#FEF3C7" />
            <circle cx="188" cy="24" r="15" fill="#FBBF24" />
            <rect y="72" width="220" height="20" fill="#38BDF8" />
            <path d="M0 92 Q110 82 220 96 L220 140 L0 140 Z" fill="#FDE68A" />
            {/* Upgraded Sandcastle with shiny shell crown */}
            <rect x="98" y="68" width="66" height="48" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            <rect x="122" y="48" width="18" height="22" fill="#FBBF24" />
            <circle cx="131" cy="40" r="8" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.5" />
            <rect x="122" y="92" width="18" height="24" rx="9" fill="#78350F" />
            {/* Happy Fox Milo */}
            <rect x="44" y="84" width="26" height="32" rx="9" fill="#38BDF8" />
            <circle cx="57" cy="68" r="15" fill="#F97316" />
            <polygon points="44,58 40,40 54,53" fill="#F97316" />
            <polygon points="70,58 74,40 60,53" fill="#F97316" />
            <path d="M51 67 Q54 63 57 67" fill="none" stroke="#1E293B" strokeWidth="2" />
            <path d="M60 67 Q63 63 66 67" fill="none" stroke="#1E293B" strokeWidth="2" />
            <path d="M52 74 Q57 79 62 74" fill="none" stroke="#1E293B" strokeWidth="1.8" />
            {/* Cute Red Crab */}
            <ellipse cx="186" cy="112" rx="14" ry="9" fill="#EF4444" />
            <circle cx="172" cy="100" r="5" fill="#DC2626" />
            <circle cx="200" cy="100" r="5" fill="#DC2626" />
            <circle cx="181" cy="108" r="1.8" fill="#1E293B" />
            <circle cx="191" cy="108" r="1.8" fill="#1E293B" />
            <circle cx="18" cy="18" r="11" fill="#D97706" />
            <text x="18" y="22" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">3</text>
          </svg>
          <div className="px-2 py-1.5 text-center text-xs font-extrabold text-amber-950 bg-amber-50">
            New castle together!
          </div>
        </div>
      </div>
    );
  }

  // Mini option cards for Listening Part 4
  const miniMap: Record<string, { bg: string; emoji: string; badge?: string }> = {
    'weather-sun': { bg: '#FEF3C7', emoji: '☀️' },
    'weather-fog': { bg: '#E2E8F0', emoji: '🌫️🌧️' },
    'weather-storm': { bg: '#CBD5E1', emoji: '⛈️' },
    'trans-taxi': { bg: '#FEF9C3', emoji: '🚕' },
    'trans-bus': { bg: '#FEE2E2', emoji: '🚌' },
    'trans-train': { bg: '#DBEAFE', emoji: '🚄' },
    'subj-maths': { bg: '#EDE9FE', emoji: '➗📐' },
    'subj-geo': { bg: '#DCFCE7', emoji: '🌍🗺️' },
    'subj-hist': { bg: '#FFEDD5', emoji: '🏺📜' },
    'shop-dino': { bg: '#DCFCE7', emoji: '🦖' },
    'shop-rocket': { bg: '#E0F2FE', emoji: '🚀' },
    'hobby-drum': { bg: '#FEE2E2', emoji: '🥁' },
    'hobby-chess': { bg: '#FEF3C7', emoji: '♟️' },
    'hobby-ski': { bg: '#E0F2FE', emoji: '⛷️' },
    'food-soup': { bg: '#FFEDD5', emoji: '🍲' },
    'food-salad': { bg: '#DCFCE7', emoji: '🥗' },
    'food-pasta': { bg: '#FEF9C3', emoji: '🍝' },
    'place-castle': { bg: '#EDE9FE', emoji: '🏰' },
    'place-museum': { bg: '#FEF3C7', emoji: '🏛️' },
    'place-theatre': { bg: '#FCE7F3', emoji: '🎭' },
  };

  const mini = miniMap[sceneKey];
  if (mini) {
    return (
      <div
        className="w-full h-16 rounded-xl flex items-center justify-center text-3xl border border-black/5"
        style={{ background: mini.bg }}
      >
        <span>{mini.emoji}</span>
      </div>
    );
  }

  return null;
};
