import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SirenEmblem } from "../SirenEmblem";

interface CardProps {
  localFrame: number;
}

/**
 * Scene 6 Card: POV café work session on a warm wooden table — hands typing
 * on a sleek laptop, iced latte cup, flaky croissant on plate, and smartphone.
 */
export const WorkSessionsCard: React.FC<CardProps> = ({ localFrame }) => {
  const globalFrame = useCurrentFrame();
  const zoom = interpolate(localFrame, [0, 34], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typingBob = Math.sin(globalFrame * 0.65) * 2.2;
  const cursorBlink = Math.floor(globalFrame / 6) % 2 === 0 ? 1 : 0.25;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "linear-gradient(180deg, #7a5837 0%, #5c3d22 42%, #9a602e 100%)",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "52% 58%",
        }}
      >
        <svg width="510" height="700" viewBox="0 0 510 700" fill="none">
          <defs>
            {/* Warm wood tabletop */}
            <linearGradient id="wood-table" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b8763e" />
              <stop offset="48%" stopColor="#9c5d2a" />
              <stop offset="100%" stopColor="#6e3c16" />
            </linearGradient>

            {/* Laptop screen glow */}
            <linearGradient id="screen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3c32" />
              <stop offset="52%" stopColor="#285947" />
              <stop offset="100%" stopColor="#132620" />
            </linearGradient>

            {/* Iced latte gradient */}
            <linearGradient id="iced-latte" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#633c1e" />
              <stop offset="42%" stopColor="#b88456" />
              <stop offset="100%" stopColor="#e8cfa8" />
            </linearGradient>

            {/* Background café depth blur */}
            <filter id="bg-cafe-blur">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          {/* Softly blurred warm café background */}
          <g filter="url(#bg-cafe-blur)">
            {/* Warm ceiling beams & plaster */}
            <rect x="0" y="0" width="510" height="310" fill="#c99c68" />
            <polygon points="0,0 510,0 440,145 70,145" fill="#4f3722" />
            <line x1="90" y1="0" x2="120" y2="155" stroke="#2e1d10" strokeWidth="14" />
            <line x1="255" y1="0" x2="255" y2="155" stroke="#2e1d10" strokeWidth="14" />
            <line x1="420" y1="0" x2="390" y2="155" stroke="#2e1d10" strokeWidth="14" />
            {/* Glowing ceiling lights */}
            <circle cx="170" cy="72" r="14" fill="#fff2c4" />
            <circle cx="340" cy="72" r="14" fill="#fff2c4" />
            {/* Wooden booth paneling */}
            <rect x="0" y="210" width="510" height="190" fill="#4a2f1a" />
            <rect x="180" y="158" width="165" height="92" rx="6" fill="#e8cfa2" opacity="0.65" />
          </g>

          {/* Warm polished wooden tabletop */}
          <path d="M 0 385 L 510 385 L 510 700 L 0 700 Z" fill="url(#wood-table)" />
          {/* Subtle wood grain lines */}
          <g stroke="#7a451c" strokeOpacity="0.28" strokeWidth="2">
            <path d="M 0 440 Q 255 430 510 446" fill="none" />
            <path d="M 0 510 Q 255 500 510 518" fill="none" />
            <path d="M 0 595 Q 255 584 510 604" fill="none" />
          </g>

          {/* Iced Coffee Cup on left of table */}
          <g transform="translate(48, 355)">
            {/* Shadow */}
            <ellipse cx="42" cy="148" rx="44" ry="12" fill="#3b1f0b" opacity="0.45" />
            {/* Cup body */}
            <path
              d="M 10 24 L 74 24 L 64 140 C 63 145 53 148 42 148 C 31 148 21 145 20 140 Z"
              fill="url(#iced-latte)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2"
            />
            {/* Ice cubes */}
            <rect x="20" y="34" width="16" height="14" rx="3" fill="#ffffff" opacity="0.32" transform="rotate(-8 28 41)" />
            <rect x="44" y="38" width="16" height="14" rx="3" fill="#ffffff" opacity="0.28" transform="rotate(10 52 45)" />
            {/* Lid */}
            <rect x="6" y="18" width="72" height="10" rx="5" fill="rgba(255,255,255,0.82)" />
            {/* Green straw */}
            <rect x="39" y="-12" width="6" height="36" rx="3" fill="#00704A" />
          </g>

          {/* Sleek Angled Laptop */}
          <g>
            {/* Laptop shadow on table */}
            <polygon points="105,525 395,555 450,492 162,468" fill="#2d1707" opacity="0.48" />

            {/* Laptop screen lid (angled) */}
            <polygon
              points="96,312 288,332 332,482 142,462"
              fill="#1c2220"
              stroke="#5c6662"
              strokeWidth="3.5"
            />
            {/* Glowing screen content */}
            <polygon points="108,324 278,342 318,470 150,452" fill="url(#screen-grad)" />
            {/* Minimalist dashboard / code lines on screen */}
            <g opacity="0.82">
              <line x1="136" y1="352" x2="218" y2="360" stroke="#7ce8be" strokeWidth="4" strokeLinecap="round" />
              <line x1="142" y1="370" x2="246" y2="381" stroke="#d8f5e8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
              <line x1="148" y1="386" x2="225" y2="394" stroke="#d8f5e8" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
              <line x1="154" y1="402" x2="262" y2="414" stroke="#a6edd0" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
              <line x1="160" y1="418" x2="210" y2="424" stroke="#d8f5e8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              {/* Blinking cursor */}
              <rect x="218" y="421" width="6" height="12" fill="#7ce8be" opacity={cursorBlink} />
            </g>

            {/* Laptop keyboard deck */}
            <polygon
              points="142,462 332,482 436,526 238,504"
              fill="#b8c0bc"
              stroke="#8b9490"
              strokeWidth="2"
            />
            <polygon points="168,470 326,487 386,512 224,494" fill="#2c3330" opacity="0.88" />
          </g>

          {/* Hands typing on laptop */}
          <g transform={`translate(0, ${typingBob})`}>
            {/* Right forearm & hand */}
            <path
              d="M 510 475 L 390 462 C 362 460 338 470 320 486 C 312 492 324 504 338 498 L 368 492 L 510 526 Z"
              fill="#d69c78"
            />
            {/* Left hand fingers reaching keyboard */}
            <path
              d="M 420 434 L 336 446 C 314 450 298 462 290 474 C 288 480 302 486 314 478 L 352 468 L 435 456 Z"
              fill="#c98e6b"
            />
          </g>

          {/* Dark Ceramic Plate & Flaky Golden Croissant (lower left foreground) */}
          <g transform="translate(86, 526)">
            <ellipse cx="0" cy="18" rx="88" ry="34" fill="#291508" opacity="0.45" />
            <ellipse cx="0" cy="10" rx="84" ry="30" fill="#1e2224" stroke="#3c4347" strokeWidth="2" />
            {/* Croissant */}
            <path
              d="M -56 12 C -50 -20 -18 -32 8 -26 C 36 -20 58 -2 54 14 C 46 24 -42 26 -56 12 Z"
              fill="#d48c3b"
            />
            <path
              d="M -36 14 C -26 -14 -4 -22 14 -16 C 30 -10 38 6 34 16"
              stroke="#9e5919"
              strokeWidth="3.5"
              fill="none"
            />
            <path
              d="M -14 16 C -6 -8 10 -14 22 -8"
              stroke="#f2be72"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Smartphone & Charging Cable (lower right) */}
          <g transform="translate(310, 560) rotate(12)">
            <rect x="-42" y="-14" width="112" height="58" rx="10" fill="#14171a" stroke="#485057" strokeWidth="2" />
            <rect x="-36" y="-9" width="100" height="48" rx="6" fill="#232a30" />
            {/* White charging cable */}
            <path d="M 70 15 Q 112 18 155 42" stroke="#f0f2f0" strokeWidth="5" strokeLinecap="round" fill="none" />
          </g>
        </svg>

        {/* Mini Siren Emblem on the iced coffee cup */}
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 438,
            transform: "translate(-50%, -50%)",
          }}
        >
          <SirenEmblem size={28} color="#006b47" secondaryColor="#ffffff" />
        </div>
      </div>
    </div>
  );
};
