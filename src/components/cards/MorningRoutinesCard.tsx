import React from "react";
import { interpolate } from "remotion";

interface CardProps {
  localFrame: number;
}

interface Commuter {
  x: number;
  baseY: number;
  speed: number;
  scale: number;
  opacity: number;
  dir: 1 | -1;
}

const COMMUTERS: Commuter[] = [
  { x: 75, baseY: 140, speed: 7.5, scale: 0.62, opacity: 0.72, dir: 1 },
  { x: 138, baseY: 95, speed: 9.0, scale: 0.56, opacity: 0.66, dir: -1 },
  { x: 205, baseY: 165, speed: 6.8, scale: 0.68, opacity: 0.78, dir: 1 },
  { x: 280, baseY: 120, speed: 8.2, scale: 0.6, opacity: 0.7, dir: -1 },
  { x: 350, baseY: 155, speed: 7.2, scale: 0.65, opacity: 0.74, dir: 1 },
  { x: 420, baseY: 110, speed: 8.6, scale: 0.58, opacity: 0.68, dir: -1 },
  { x: 60, baseY: 280, speed: 10.5, scale: 0.82, opacity: 0.82, dir: 1 },
  { x: 128, baseY: 255, speed: 9.4, scale: 0.78, opacity: 0.76, dir: -1 },
  { x: 192, baseY: 315, speed: 11.2, scale: 0.88, opacity: 0.84, dir: 1 },
  { x: 262, baseY: 270, speed: 8.8, scale: 0.8, opacity: 0.75, dir: -1 },
  { x: 328, baseY: 305, speed: 10.2, scale: 0.86, opacity: 0.82, dir: 1 },
  { x: 398, baseY: 265, speed: 9.8, scale: 0.8, opacity: 0.78, dir: -1 },
  { x: 455, baseY: 330, speed: 11.5, scale: 0.9, opacity: 0.84, dir: 1 },
  { x: 92, baseY: 430, speed: 13.0, scale: 1.02, opacity: 0.86, dir: 1 },
  { x: 168, baseY: 460, speed: 12.2, scale: 1.08, opacity: 0.82, dir: -1 },
  { x: 342, baseY: 445, speed: 12.8, scale: 1.04, opacity: 0.86, dir: 1 },
  { x: 422, baseY: 475, speed: 13.5, scale: 1.12, opacity: 0.88, dir: -1 },
  { x: 52, baseY: 560, speed: 14.5, scale: 1.18, opacity: 0.9, dir: 1 },
  { x: 452, baseY: 575, speed: 15.0, scale: 1.22, opacity: 0.9, dir: -1 },
];

/**
 * Scene 4 Card: Moody cyan-teal morning commuter crowd rushing in long-exposure
 * motion blur around a single sharp, still silhouette in a trench coat.
 */
export const MorningRoutinesCard: React.FC<CardProps> = ({ localFrame }) => {
  const zoom = interpolate(localFrame, [0, 36], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "linear-gradient(180deg, #06141a 0%, #0d2e38 45%, #164954 78%, #07191f 100%)",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "50% 62%",
        }}
      >
        <svg width="510" height="700" viewBox="0 0 510 700" fill="none">
          <defs>
            {/* Cool cyan-teal atmospheric corridor floor glow */}
            <radialGradient id="commute-floor-glow" cx="50%" cy="56%" r="58%">
              <stop offset="0%" stopColor="#65c2c7" stopOpacity="0.62" />
              <stop offset="48%" stopColor="#1e6875" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#051318" stopOpacity="0" />
            </radialGradient>

            {/* Long-exposure vertical motion blur for rushing commuters */}
            <filter id="commuter-motion-blur" x="-30%" y="-40%" width="160%" height="180%">
              <feGaussianBlur stdDeviation="2.5 14" />
            </filter>

            <linearGradient id="side-vignette" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#030b0e" stopOpacity="0.88" />
              <stop offset="22%" stopColor="#030b0e" stopOpacity="0" />
              <stop offset="78%" stopColor="#030b0e" stopOpacity="0" />
              <stop offset="100%" stopColor="#030b0e" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          {/* Perspective subway concourse lines */}
          <g stroke="#50a3ad" strokeOpacity="0.22" strokeWidth="2">
            <line x1="255" y1="-40" x2="10" y2="700" />
            <line x1="255" y1="-40" x2="120" y2="700" />
            <line x1="255" y1="-40" x2="255" y2="700" />
            <line x1="255" y1="-40" x2="390" y2="700" />
            <line x1="255" y1="-40" x2="500" y2="700" />
          </g>

          {/* Cool cyan floor reflection pool */}
          <ellipse cx="255" cy="410" rx="230" ry="310" fill="url(#commute-floor-glow)" />

          {/* Rushing blurred commuters */}
          <g filter="url(#commuter-motion-blur)">
            {COMMUTERS.map((c, idx) => {
              const rawY = c.baseY + localFrame * c.speed * c.dir;
              const wrappedY = ((rawY % 760) + 760) % 760 - 40;
              return (
                <g
                  key={idx}
                  transform={`translate(${c.x}, ${wrappedY}) scale(${c.scale})`}
                  opacity={c.opacity}
                >
                  {/* Motion-streaked head & coat */}
                  <ellipse cx="0" cy="-38" rx="9" ry="12" fill="#050e12" />
                  <path
                    d="M -18 -20 C -20 12 -16 42 -12 68 L 12 68 C 16 42 20 12 18 -20 C 12 -26 -12 -26 -18 -20 Z"
                    fill="#040b0e"
                  />
                  {/* Shadow streak */}
                  <ellipse cx="0" cy="76" rx="16" ry="7" fill="#02080a" opacity="0.6" />
                </g>
              );
            })}
          </g>

          {/* Side corridor architectural shadows */}
          <rect x="0" y="0" width="510" height="700" fill="url(#side-vignette)" />

          {/* Hero Still Figure in Long Trench Coat (lower center, sharp & calm) */}
          <g transform="translate(255, 562)">
            {/* Subtle backlit cyan rim glow behind the lone figure */}
            <ellipse cx="0" cy="24" rx="54" ry="86" fill="#7be0e5" opacity="0.2" />
            {/* Cast shadow on floor */}
            <ellipse cx="0" cy="112" rx="34" ry="11" fill="#020709" opacity="0.85" />
            {/* Legs */}
            <rect x="-12" y="64" width="9" height="48" rx="4" fill="#050a0d" />
            <rect x="3" y="64" width="9" height="48" rx="4" fill="#050a0d" />
            {/* Trench coat torso */}
            <path
              d="M -26 -24 C -30 8 -28 46 -22 76 L 22 76 C 28 46 30 8 26 -24 C 19 -33 12 -36 0 -36 C -12 -36 -19 -33 -26 -24 Z"
              fill="#070d10"
            />
            {/* Crisp cool rim highlight on shoulders */}
            <path
              d="M -24 -24 C -16 -34 16 -34 24 -24"
              stroke="#67b8c2"
              strokeWidth="1.8"
              strokeOpacity="0.6"
              fill="none"
            />
            {/* Head */}
            <circle cx="0" cy="-50" r="13.5" fill="#070d10" />
          </g>
        </svg>
      </div>
    </div>
  );
};
