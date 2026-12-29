import React, { useMemo } from 'react';

interface StarfieldProps {
  customBg?: string;
}

export const Starfield: React.FC<StarfieldProps> = ({ customBg }) => {
  const stars = useMemo(() => {
    return Array.from({ length: 82 }).map((_, i) => {
      const r1 = (((i * 9301 + 49297) % 233280) / 233280);
      const r2 = (((i + 17) * 7919 + 12345) % 233280) / 233280;
      const r3 = (((i + 41) * 4271 + 98765) % 233280) / 233280;
      return {
        id: i,
        left: `${(r1 * 100).toFixed(2)}%`,
        top: `${(r2 * 100).toFixed(2)}%`,
        size: r3 > 0.88 ? 4 : r3 > 0.62 ? 2.6 : 1.5,
        opacity: 0.35 + r3 * 0.65,
        isSparkle: r3 > 0.92,
      };
    });
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      style={{
        background:
          customBg ||
          'radial-gradient(ellipse at 50% 38%, #3c2182 0%, #201150 48%, #0d0726 100%)',
      }}
    >
      {!customBg && (
        <>
          {/* Deep layered galaxy nebulae */}
          <div
            className="absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full opacity-45 blur-3xl"
            style={{ background: 'radial-gradient(circle, #8b5cf6 0%, #5b21b6 40%, transparent 72%)' }}
          />
          <div
            className="absolute top-[18%] -right-28 w-[560px] h-[560px] rounded-full opacity-35 blur-3xl"
            style={{ background: 'radial-gradient(circle, #06b6d4 0%, #0369a1 45%, transparent 72%)' }}
          />
          <div
            className="absolute -bottom-24 left-[15%] w-[520px] h-[360px] rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(circle, #ec4899 0%, #7e22ce 45%, transparent 72%)' }}
          />
          {/* Soft diagonal Milky Way light band */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background:
                'linear-gradient(125deg, transparent 20%, rgba(196,181,253,0.45) 48%, rgba(56,189,248,0.28) 56%, transparent 80%)',
            }}
          />
          {/* Distant subtle ringed planet silhouette in upper-right corner */}
          <svg
            className="absolute top-14 right-[8%] w-24 h-24 opacity-25 hidden md:block"
            viewBox="0 0 120 120"
          >
            <ellipse cx="60" cy="60" rx="48" ry="11" fill="none" stroke="#BAE6FD" strokeWidth="3" transform="rotate(-18 60 60)" />
            <circle cx="60" cy="60" r="24" fill="#6366F1" />
            <circle cx="52" cy="52" r="10" fill="#E0E7FF" opacity="0.35" />
          </svg>
          {/* Distant tiny moon silhouette left */}
          <div
            className="absolute bottom-[28%] left-[7%] w-12 h-12 rounded-full opacity-20 hidden md:block"
            style={{ background: 'radial-gradient(circle at 30% 30%, #f5d0fe, #4c1d95)' }}
          />
        </>
      )}

      {stars.map((s) =>
        s.isSparkle ? (
          <svg
            key={s.id}
            className="absolute"
            style={{ left: s.left, top: s.top, opacity: customBg ? s.opacity * 0.4 : s.opacity }}
            width="14"
            height="14"
            viewBox="0 0 24 24"
          >
            <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill="#FFFBEB" />
          </svg>
        ) : (
          <span
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              opacity: customBg ? s.opacity * 0.35 : s.opacity,
              boxShadow: s.size >= 3 ? '0 0 10px rgba(255,255,255,0.9)' : undefined,
            }}
          />
        )
      )}
    </div>
  );
};
