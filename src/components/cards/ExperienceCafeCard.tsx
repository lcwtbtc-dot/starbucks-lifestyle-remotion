import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SirenEmblem } from "../SirenEmblem";

interface CardProps {
  localFrame: number;
}

/**
 * Scene 3 Card: Miniature architectural two-story coffee shop shaped like
 * a giant takeaway coffee cup glowing warmly at night.
 */
export const ExperienceCafeCard: React.FC<CardProps> = ({ localFrame }) => {
  const globalFrame = useCurrentFrame();
  const zoom = interpolate(localFrame, [0, 68], [1.0, 1.065], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const warmGlow = 0.88 + Math.sin(globalFrame * 0.12) * 0.08;
  const treeSway = Math.sin(globalFrame * 0.06) * 2.2;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "linear-gradient(180deg, #0d161d 0%, #15212a 48%, #1d1b1a 82%, #131110 100%)",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "50% 48%",
        }}
      >
        <svg width="510" height="700" viewBox="0 0 510 700" fill="none">
          <defs>
            {/* Warm golden interior glow */}
            <radialGradient id="cafe-amber-glow" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#ffcb6b" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#e88a28" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#69330c" stopOpacity="0.95" />
            </radialGradient>

            {/* Cup building body gradient */}
            <linearGradient id="cup-building-body" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#261f1b" />
              <stop offset="18%" stopColor="#5c4738" />
              <stop offset="48%" stopColor="#7a5f4b" />
              <stop offset="82%" stopColor="#463529" />
              <stop offset="100%" stopColor="#1e1814" />
            </linearGradient>

            {/* Cup lid roof gradient */}
            <linearGradient id="cup-building-lid" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f1113" />
              <stop offset="28%" stopColor="#2b2e31" />
              <stop offset="56%" stopColor="#3b3e42" />
              <stop offset="86%" stopColor="#1d2022" />
              <stop offset="100%" stopColor="#0b0c0d" />
            </linearGradient>

            {/* Wet cobblestone street reflection */}
            <linearGradient id="street-reflect" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#26201b" />
              <stop offset="35%" stopColor="#3b2919" />
              <stop offset="100%" stopColor="#121820" />
            </linearGradient>

            {/* Emerald sign halo */}
            <radialGradient id="siren-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#19b879" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#00704A" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00704A" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="floor-amber-spill" cx="50%" cy="0%" r="75%">
              <stop offset="0%" stopColor="#ffb347" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#d97724" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0d131a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle bokeh lights in night background */}
          <circle cx="85" cy="140" r="34" fill="#2c4452" opacity="0.24" />
          <circle cx="435" cy="115" r="46" fill="#3a4c56" opacity="0.2" />
          <circle cx="455" cy="240" r="24" fill="#d9943b" opacity="0.16" />
          <circle cx="52" cy="285" r="28" fill="#d9943b" opacity="0.14" />

          {/* Ground / wet street plaza */}
          <rect x="0" y="545" width="510" height="155" fill="url(#street-reflect)" />
          <ellipse cx="255" cy="595" rx="235" ry="75" fill="url(#floor-amber-spill)" opacity={warmGlow} />

          {/* Streetlight reflections on wet pavement */}
          <rect x="115" y="618" width="65" height="6" rx="3" fill="#ffbe55" opacity="0.45" />
          <rect x="210" y="634" width="90" height="7" rx="3.5" fill="#ffa73b" opacity="0.42" />
          <rect x="330" y="622" width="58" height="5" rx="2.5" fill="#ffbe55" opacity="0.38" />
          <rect x="165" y="655" width="175" height="6" rx="3" fill="#ff9e2c" opacity="0.25" />

          {/* Tapered Coffee-Cup Building Shell */}
          <path
            d="M 86 146 L 424 146 L 392 562 C 390 574 330 584 255 584 C 180 584 120 574 118 562 Z"
            fill="url(#cup-building-body)"
          />

          {/* Cup Lid Architectural Roof */}
          <path
            d="M 96 102 L 122 60 C 128 52 182 44 255 44 C 328 44 382 52 388 60 L 414 102 Z"
            fill="url(#cup-building-lid)"
          />
          <ellipse cx="255" cy="60" rx="133" ry="12" fill="#2c3034" stroke="#4d5257" strokeWidth="1.5" />
          {/* Lid rim collar */}
          <path
            d="M 72 114 C 72 102 152 94 255 94 C 358 94 438 102 438 114 L 434 142 C 434 154 355 162 255 162 C 155 162 76 154 76 142 Z"
            fill="url(#cup-building-lid)"
          />
          <path d="M 76 122 Q 255 136 434 122" stroke="#4f5459" strokeWidth="2" fill="none" />

          {/* Upper facade emerald Siren sign halo */}
          <circle cx="255" cy="232" r="68" fill="url(#siren-halo)" opacity={warmGlow} />

          {/* Upper Floor Panoramic Curved Window */}
          <path
            d="M 118 292 Q 255 276 392 292 L 386 410 Q 255 424 124 410 Z"
            fill="url(#cafe-amber-glow)"
            opacity={warmGlow}
          />
          {/* Hanging pendant lamps inside upper floor */}
          {[160, 208, 255, 302, 350].map((lx, i) => (
            <g key={i}>
              <line x1={lx} y1="288" x2={lx} y2="322" stroke="#361c0a" strokeWidth="2" />
              <circle cx={lx} cy="326" r="7" fill="#fff3c4" />
              <circle cx={lx} cy="326" r="16" fill="#ffbe55" opacity="0.35" />
            </g>
          ))}
          {/* Upper floor interior silhouettes & railings */}
          <path d="M 124 388 Q 255 400 386 388" stroke="#3d1e0a" strokeWidth="4" fill="none" />
          {[155, 200, 252, 306, 348].map((px, idx) => (
            <g key={idx} opacity="0.72" fill="#2a1408">
              <circle cx={px} cy="356" r="8" />
              <path d={`M ${px - 10} 388 Q ${px} 364 ${px + 10} 388 Z`} />
            </g>
          ))}
          {/* Window vertical mullions */}
          {[165, 212, 255, 298, 345].map((mx, i) => (
            <line
              key={i}
              x1={mx}
              y1="286"
              x2={mx}
              y2="414"
              stroke="#1b1512"
              strokeWidth="3.5"
              opacity="0.85"
            />
          ))}

          {/* Dark emerald café awning separating 1st and 2nd floors */}
          <path
            d="M 102 406 Q 255 422 408 406 L 418 428 Q 255 446 92 428 Z"
            fill="#0d3d2c"
            stroke="#07241a"
            strokeWidth="2"
          />

          {/* Ground Floor Panoramic Window */}
          <path
            d="M 124 434 Q 255 448 386 434 L 380 554 Q 255 568 130 554 Z"
            fill="url(#cafe-amber-glow)"
            opacity={warmGlow}
          />
          {/* Ground floor warm pendant lights */}
          {[168, 224, 286, 342].map((lx, i) => (
            <g key={i}>
              <line x1={lx} y1="440" x2={lx} y2="466" stroke="#3b1d08" strokeWidth="2" />
              <circle cx={lx} cy="470" r="6" fill="#fff6d4" />
              <circle cx={lx} cy="470" r="15" fill="#ffbe55" opacity="0.38" />
            </g>
          ))}
          {/* Ground floor mullions & central doorway */}
          {[178, 232, 278, 332].map((mx, i) => (
            <line
              key={i}
              x1={mx}
              y1="438"
              x2={mx}
              y2="558"
              stroke="#1a1411"
              strokeWidth="4"
            />
          ))}

          {/* Outdoor patio tables & cozy patrons */}
          {[138, 198, 312, 372].map((tx, idx) => (
            <g key={idx}>
              {/* Warm tabletop glow */}
              <ellipse cx={tx} cy="566" rx="18" ry="5" fill="#d9913b" />
              <rect x={tx - 2} y="568" width="4" height="22" fill="#1b1410" />
              {/* Tiny chair silhouettes */}
              <path d={`M ${tx - 22} 574 L ${tx - 15} 574 L ${tx - 15} 590`} stroke="#14100d" strokeWidth="3" />
              <path d={`M ${tx + 22} 574 L ${tx + 15} 574 L ${tx + 15} 590`} stroke="#14100d" strokeWidth="3" />
              {/* Tiny table candle */}
              <circle cx={tx} cy="562" r="3" fill="#fff5cc" />
            </g>
          ))}

          {/* Flanking miniature leafy night trees */}
          <g transform={`translate(58, 495) rotate(${treeSway} 0 80)`}>
            <rect x="-5" y="15" width="10" height="82" fill="#1a130e" />
            <circle cx="-12" cy="-5" r="38" fill="#172419" />
            <circle cx="16" cy="-16" r="32" fill="#1f3021" />
            <circle cx="4" cy="14" r="30" fill="#131e15" />
            <circle cx="12" cy="-2" r="18" fill="#4f3d23" opacity="0.35" />
          </g>
          <g transform={`translate(452, 470) rotate(${-treeSway} 0 90)`}>
            <rect x="-5" y="25" width="10" height="96" fill="#1a130e" />
            <circle cx="8" cy="-12" r="44" fill="#152117" />
            <circle cx="-18" cy="4" r="34" fill="#1d2d20" />
            <circle cx="6" cy="22" r="32" fill="#121c14" />
            <circle cx="-12" cy="8" r="20" fill="#594122" opacity="0.32" />
          </g>
        </svg>

        {/* Illuminated Circular Emerald Siren Emblem on upper building facade */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 232,
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            boxShadow: "0 0 28px rgba(0, 180, 115, 0.65), 0 0 8px rgba(255,255,255,0.45)",
          }}
        >
          <SirenEmblem size={76} color="#00704A" secondaryColor="#f2fff8" />
        </div>
      </div>
    </div>
  );
};
