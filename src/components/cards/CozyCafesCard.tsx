import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface CardProps {
  localFrame: number;
}

/**
 * Scene 5 Card: Warm sunlit boutique café interior with woven rattan pendant
 * lamps, curved terracotta banquette booths, cream chairs, and morning sunbeams.
 */
export const CozyCafesCard: React.FC<CardProps> = ({ localFrame }) => {
  const globalFrame = useCurrentFrame();
  const zoom = interpolate(localFrame, [0, 38], [1.02, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lampSway = Math.sin(globalFrame * 0.05) * 1.4;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "linear-gradient(180deg, #b8663b 0%, #8c4827 52%, #59331d 100%)",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "48% 52%",
        }}
      >
        <svg width="510" height="700" viewBox="0 0 510 700" fill="none">
          <defs>
            {/* Warm sunlit wall gradient */}
            <linearGradient id="cafe-wall" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d98c5f" />
              <stop offset="48%" stopColor="#b05c35" />
              <stop offset="100%" stopColor="#7a3a1e" />
            </linearGradient>

            {/* Cream sunlit left window */}
            <linearGradient id="window-sun" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffdf7" />
              <stop offset="65%" stopColor="#fcead0" />
              <stop offset="100%" stopColor="#eab784" />
            </linearGradient>

            {/* Sunbeam overlay */}
            <linearGradient id="sunbeam" x1="0%" y1="0%" x2="100%" y2="75%">
              <stop offset="0%" stopColor="#fff6dc" stopOpacity="0.46" />
              <stop offset="60%" stopColor="#ffdfa8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffdfa8" stopOpacity="0" />
            </linearGradient>

            {/* Warm floor */}
            <linearGradient id="cafe-floor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9c7554" />
              <stop offset="55%" stopColor="#734f34" />
              <stop offset="100%" stopColor="#4a311f" />
            </linearGradient>

            {/* Rattan lamp glow */}
            <radialGradient id="lamp-glow" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#f0a84b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f0a84b" stopOpacity="0" />
            </radialGradient>

            {/* Sconce warm oval glow */}
            <radialGradient id="sconce-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffef5" />
              <stop offset="65%" stopColor="#ffde9e" />
              <stop offset="100%" stopColor="#e89a4d" />
            </radialGradient>
          </defs>

          {/* Back & right terracotta wall */}
          <rect x="0" y="0" width="510" height="480" fill="url(#cafe-wall)" />

          {/* Architectural plaster arch alcove */}
          <path
            d="M 185 470 L 185 180 C 185 108 320 108 320 180 L 320 470 Z"
            fill="#f2e6d5"
            opacity="0.9"
          />

          {/* Large sunlit storefront window on left */}
          <rect x="0" y="135" width="145" height="335" fill="url(#window-sun)" />
          <line x1="0" y1="265" x2="145" y2="265" stroke="#c98559" strokeWidth="8" />
          <line x1="74" y1="135" x2="74" y2="470" stroke="#c98559" strokeWidth="6" />

          {/* Floor */}
          <rect x="0" y="455" width="510" height="245" fill="url(#cafe-floor)" />

          {/* Curved right wall glowing oval architectural sconce */}
          <rect
            x="408"
            y="168"
            width="66"
            height="148"
            rx="33"
            fill="#874223"
            stroke="#e09a68"
            strokeWidth="3"
          />
          <rect x="418" y="180" width="46" height="124" rx="23" fill="url(#sconce-glow)" />

          {/* Lush green potted plant by the archway */}
          <g transform="translate(262, 342)">
            <ellipse cx="0" cy="-12" rx="44" ry="22" fill="#3a6332" />
            <ellipse cx="-20" cy="-22" rx="26" ry="15" fill="#4f7d40" transform="rotate(-18 -20 -22)" />
            <ellipse cx="22" cy="-20" rx="28" ry="15" fill="#2e5227" transform="rotate(16 22 -20)" />
            <ellipse cx="0" cy="-28" rx="24" ry="14" fill="#5e8e4a" />
          </g>

          {/* Curved warm caramel banquette sofa along right wall */}
          <path
            d="M 218 460 L 218 390 Q 218 358 258 358 L 495 358 L 495 510 L 236 510 Z"
            fill="#8c4c29"
          />
          <path
            d="M 226 426 Q 355 418 495 432 L 495 492 L 226 492 Z"
            fill="#a35e36"
          />

          {/* Wooden round café tables & cream minimalist chairs */}
          {/* Background table */}
          <g transform="translate(152, 470)">
            <ellipse cx="0" cy="0" rx="54" ry="16" fill="#d9b084" />
            <rect x="-4" y="14" width="8" height="72" fill="#4a301d" />
            <ellipse cx="0" cy="86" rx="26" ry="8" fill="#3d2616" />
          </g>
          {/* Midground right table */}
          <g transform="translate(362, 496)">
            <ellipse cx="0" cy="0" rx="68" ry="20" fill="#cfa072" />
            <rect x="-5" y="18" width="10" height="84" fill="#422918" />
          </g>

          {/* Minimalist cream molded café chairs */}
          {[
            { x: 105, y: 505, s: 0.92 },
            { x: 222, y: 515, s: 0.98 },
            { x: 325, y: 540, s: 1.08 },
            { x: 438, y: 530, s: 1.04 },
          ].map((ch, idx) => (
            <g key={idx} transform={`translate(${ch.x}, ${ch.y}) scale(${ch.s})`}>
              {/* Legs */}
              <line x1="-18" y1="22" x2="-24" y2="72" stroke="#5e3e27" strokeWidth="4" />
              <line x1="18" y1="22" x2="24" y2="72" stroke="#5e3e27" strokeWidth="4" />
              <line x1="-10" y1="22" x2="-12" y2="66" stroke="#472d1b" strokeWidth="3.5" />
              <line x1="10" y1="22" x2="12" y2="66" stroke="#472d1b" strokeWidth="3.5" />
              {/* Molded cream shell seat */}
              <path
                d="M -28 -26 C -30 4 -24 22 0 24 C 24 22 30 4 28 -26 C 16 -20 -16 -20 -28 -26 Z"
                fill="#ede5d8"
                stroke="#cfc2ae"
                strokeWidth="1.5"
              />
            </g>
          ))}

          {/* Foreground warm wooden tabletop corner */}
          <ellipse cx="140" cy="648" rx="145" ry="44" fill="#a8764c" />
          <ellipse cx="140" cy="642" rx="138" ry="38" fill="#bf8d60" />

          {/* Woven rattan pendant lamps overhead */}
          {[
            { x: 112, y: 128, r: 44 },
            { x: 256, y: 174, r: 34 },
            { x: 382, y: 114, r: 40 },
          ].map((lamp, idx) => (
            <g key={idx} transform={`rotate(${lampSway * (idx === 1 ? -1 : 1)} ${lamp.x} 0)`}>
              <line x1={lamp.x} y1="0" x2={lamp.x} y2={lamp.y - lamp.r * 0.6} stroke="#361c0f" strokeWidth="2.5" />
              <circle cx={lamp.x} cy={lamp.y + 8} r={lamp.r * 1.45} fill="url(#lamp-glow)" />
              {/* Rattan woven basket dome */}
              <path
                d={`M ${lamp.x - lamp.r} ${lamp.y + 8} C ${lamp.x - lamp.r} ${lamp.y - lamp.r * 0.95} ${lamp.x + lamp.r} ${lamp.y - lamp.r * 0.95} ${lamp.x + lamp.r} ${lamp.y + 8} Z`}
                fill="#c78342"
                stroke="#7a4218"
                strokeWidth="2"
              />
              {/* Woven texture ribs */}
              <path
                d={`M ${lamp.x - lamp.r * 0.7} ${lamp.y + 6} Q ${lamp.x} ${lamp.y - lamp.r * 0.7} ${lamp.x + lamp.r * 0.7} ${lamp.y + 6}`}
                stroke="#8c4e1e"
                strokeWidth="1.5"
                fill="none"
              />
              <ellipse cx={lamp.x} cy={lamp.y + 8} rx={lamp.r * 0.65} ry="8" fill="#fff2c2" />
            </g>
          ))}

          {/* Diagonal golden morning sunbeams from left window */}
          <polygon points="0,135 145,135 460,580 120,700 0,700" fill="url(#sunbeam)" />
        </svg>
      </div>
    </div>
  );
};
