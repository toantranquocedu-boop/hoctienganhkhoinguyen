import React, { useMemo } from 'react';

interface StarfieldProps {
  customBg?: string;
}

export const Starfield: React.FC<StarfieldProps> = ({ customBg }) => {
  const stars = useMemo(() => {
    return Array.from({ length: 74 }).map((_, i) => {
      const r1 = ((i * 9301 + 49297) % 233280) / 233280;
      const r2 = (((i + 17) * 7919 + 12345) % 233280) / 233280;
      const r3 = (((i + 41) * 4271 + 98765) % 233280) / 233280;
      return {
        id: i,
        left: `${(r1 * 100).toFixed(2)}%`,
        top: `${(r2 * 100).toFixed(2)}%`,
        size: r3 > 0.9 ? 3 : r3 > 0.62 ? 2 : 1.25,
        opacity: 0.2 + r3 * 0.55,
        isWarm: r3 > 0.82,
      };
    });
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      style={{
        background:
          customBg ||
          'radial-gradient(ellipse 85% 60% at 50% 0%, #172448 0%, #0d152b 48%, #070b18 100%)',
      }}
    >
      {!customBg && (
        <>
          {/* Subtle atmospheric astronomical depth — restrained, no neon soup */}
          <div
            className="absolute -top-40 left-[12%] w-[640px] h-[420px] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(56, 189, 248, 0.35) 0%, rgba(30, 58, 138, 0.18) 50%, transparent 75%)',
            }}
          />
          <div
            className="absolute bottom-[-140px] right-[6%] w-[560px] h-[380px] rounded-full opacity-20 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, rgba(120, 53, 15, 0.1) 50%, transparent 75%)',
            }}
          />
          {/* Subtle celestial coordinate arc */}
          <svg
            className="absolute top-0 inset-x-0 w-full h-[540px] opacity-[0.07]"
            viewBox="0 0 1440 540"
            preserveAspectRatio="xMidYMin slice"
            aria-hidden="true"
          >
            <circle cx="720" cy="640" r="520" fill="none" stroke="#93C5FD" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="720" cy="640" r="660" fill="none" stroke="#FDE68A" strokeWidth="1" />
          </svg>
        </>
      )}

      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            backgroundColor: s.isWarm ? '#FDE68A' : '#E2E8F0',
            opacity: customBg ? s.opacity * 0.3 : s.opacity,
            boxShadow: s.size >= 3 ? '0 0 8px rgba(253, 230, 138, 0.7)' : undefined,
          }}
        />
      ))}
    </div>
  );
};
