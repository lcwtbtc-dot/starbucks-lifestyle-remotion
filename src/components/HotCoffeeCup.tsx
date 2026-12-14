import React from "react";
import { SirenEmblem } from "./SirenEmblem";

interface HotCoffeeCupProps {
  /** Base height of the cup in px (width scales proportionally) */
  height?: number;
  style?: React.CSSProperties;
  showMicroText?: boolean;
}

/**
 * Studio-lit white takeaway hot coffee cup with contoured snap-on lid,
 * cylindrical matte-paper lighting, emerald Siren emblem, and realistic shadow.
 */
export const HotCoffeeCup: React.FC<HotCoffeeCupProps> = ({
  height = 380,
  style,
  showMicroText = true,
}) => {
  const width = height * 0.62;
  const emblemSize = height * 0.255;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        filter:
          "drop-shadow(10px 24px 26px rgba(24, 36, 30, 0.24)) drop-shadow(2px 6px 10px rgba(24, 36, 30, 0.14))",
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 248 400"
        fill="none"
        style={{ display: "block" }}
      >
        <defs>
          {/* Matte white paper cylindrical body shading */}
          <linearGradient id="cup-body-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d9dfdc" />
            <stop offset="16%" stopColor="#f4f6f5" />
            <stop offset="38%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#f2f4f2" />
            <stop offset="88%" stopColor="#dde2df" />
            <stop offset="100%" stopColor="#c9d0cc" />
          </linearGradient>

          {/* Subtle vertical shadow beneath lid lip */}
          <linearGradient id="under-lid-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6b7570" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#6b7570" stopOpacity="0" />
          </linearGradient>

          {/* Lid plastic subtle sheen */}
          <linearGradient id="lid-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d5dbd8" />
            <stop offset="22%" stopColor="#f7f9f8" />
            <stop offset="46%" stopColor="#ffffff" />
            <stop offset="76%" stopColor="#ebefed" />
            <stop offset="100%" stopColor="#cfd6d2" />
          </linearGradient>

          <linearGradient id="lid-top-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e2e7e4" />
            <stop offset="40%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d8dedb" />
          </linearGradient>
        </defs>

        {/* Main tapered cup body */}
        <path
          d="M 28 76 L 220 76 L 194 374 C 193 382 162 390 124 390 C 86 390 55 382 54 374 Z"
          fill="url(#cup-body-grad)"
        />

        {/* Soft bottom base curve rim */}
        <path
          d="M 55 374 Q 124 392 193 374"
          stroke="#bfc7c3"
          strokeWidth="2"
          fill="none"
        />

        {/* Shadow cast by lid overhang onto top of paper cup */}
        <path d="M 28 76 L 220 76 L 218 96 L 30 96 Z" fill="url(#under-lid-shadow)" />

        {/* Lid upper crown */}
        <path
          d="M 30 46 L 44 22 C 47 18 76 14 124 14 C 172 14 201 18 204 22 L 218 46 Z"
          fill="url(#lid-top-grad)"
        />

        {/* Lid top bevel highlight */}
        <ellipse
          cx="124"
          cy="22"
          rx="79"
          ry="7.5"
          fill="#f6f8f7"
          stroke="#dfe4e1"
          strokeWidth="1.2"
        />

        {/* Lid mid-step collar */}
        <path
          d="M 18 54 C 18 48 64 43 124 43 C 184 43 230 48 230 54 L 228 73 C 228 79 182 84 124 84 C 66 84 20 79 20 73 Z"
          fill="url(#lid-grad)"
        />

        {/* Crisp lid rim groove */}
        <path
          d="M 20 55 Q 124 63 228 55"
          stroke="#cbd2ce"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M 21 72 Q 124 80 227 72"
          stroke="#b9c2bd"
          strokeWidth="1.4"
          fill="none"
        />

        {/* Micro recyclable text near lower cup */}
        {showMicroText && (
          <g opacity="0.45" fill="#46524b" fontFamily="sans-serif" textAnchor="middle">
            <text x="124" y="346" fontSize="6.5" letterSpacing="0.4">
              Recyclable*
            </text>
            <text x="124" y="355" fontSize="5.5" letterSpacing="0.3">
              Carefully Crafted
            </text>
          </g>
        )}
      </svg>

      {/* Centered Starbucks Siren Emblem */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "51%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <SirenEmblem size={emblemSize} color="#006644" secondaryColor="#f7faf8" />
      </div>
    </div>
  );
};
