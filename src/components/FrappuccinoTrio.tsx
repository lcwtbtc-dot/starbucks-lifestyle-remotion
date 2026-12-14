import React from "react";
import { SirenEmblem } from "./SirenEmblem";

interface SingleFrappuccinoProps {
  flavor: "mocha" | "caramel" | "matcha";
  height?: number;
  style?: React.CSSProperties;
}

const FLAVOR_PALETTE = {
  mocha: {
    top: "#6b4228",
    mid: "#4b2b18",
    bot: "#2e180c",
    swirl: "#8d5c3c",
    drizzle: "#2a1308",
  },
  caramel: {
    top: "#dfb681",
    mid: "#c59356",
    bot: "#9d6b34",
    swirl: "#f0d3a8",
    drizzle: "#8a4b16",
  },
  matcha: {
    top: "#b6cf89",
    mid: "#8fb05b",
    bot: "#6e8e3e",
    swirl: "#d2e5af",
    drizzle: "#537528",
  },
};

const SingleFrappuccino: React.FC<SingleFrappuccinoProps> = ({
  flavor,
  height = 290,
  style,
}) => {
  const palette = FLAVOR_PALETTE[flavor];
  const width = height * 0.56;
  const emblemSize = height * 0.21;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        filter: "drop-shadow(0px 18px 20px rgba(20, 32, 26, 0.24))",
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 180 320"
        fill="none"
        style={{ display: "block" }}
      >
        <defs>
          <linearGradient id={`drink-${flavor}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.top} />
            <stop offset="52%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.bot} />
          </linearGradient>
          <linearGradient id={`cream-${flavor}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e6e2da" />
            <stop offset="42%" stopColor="#fffdf9" />
            <stop offset="100%" stopColor="#ddd6cb" />
          </linearGradient>
          <linearGradient id={`cup-sheen-${flavor}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="22%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="78%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Iconic green straw */}
        <rect
          x="85"
          y="6"
          width="10"
          height="92"
          rx="4"
          fill="#00704A"
          stroke="#004d33"
          strokeWidth="1"
        />
        <rect x="87" y="8" width="3" height="84" rx="1.5" fill="#1ca371" opacity="0.45" />

        {/* Clear dome lid */}
        <path
          d="M 28 118 C 30 62 56 44 90 44 C 124 44 150 62 152 118 Z"
          fill="rgba(255,255,255,0.22)"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="2.5"
        />

        {/* Whipped cream mound */}
        <path
          d="M 40 116 C 36 96 52 84 64 84 C 60 68 74 56 90 56 C 106 56 120 68 116 84 C 128 84 144 96 140 116 Z"
          fill={`url(#cream-${flavor})`}
        />
        {/* Whipped cream swirl ridges */}
        <path
          d="M 52 104 Q 90 92 128 104 M 62 86 Q 90 76 118 86 M 74 68 Q 90 62 106 68"
          stroke="#d7cfc2"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Sauce drizzle on whipped cream */}
        <path
          d="M 54 110 Q 70 84 82 102 T 108 96 T 128 110"
          stroke={palette.drizzle}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
        <path
          d="M 66 84 Q 86 68 104 82 T 122 98"
          stroke={palette.drizzle}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.78"
        />

        {/* Tapered clear cup filled with blended beverage */}
        <path
          d="M 28 118 L 152 118 L 134 294 C 133 302 114 308 90 308 C 66 308 47 302 46 294 Z"
          fill={`url(#drink-${flavor})`}
        />

        {/* Decorative creamy swirl ribbons inside the drink */}
        <path
          d="M 34 148 Q 76 168 144 142 M 38 192 Q 96 218 140 186 M 44 246 Q 94 268 134 238"
          stroke={palette.swirl}
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.34"
          fill="none"
        />

        {/* Plastic cup specular sheen */}
        <path
          d="M 28 118 L 152 118 L 134 294 C 133 302 114 308 90 308 C 66 308 47 302 46 294 Z"
          fill={`url(#cup-sheen-${flavor})`}
        />

        {/* Lid rim collar */}
        <rect
          x="22"
          y="113"
          width="136"
          height="11"
          rx="5.5"
          fill="rgba(255,255,255,0.78)"
          stroke="#cbd3cf"
          strokeWidth="1.2"
        />
      </svg>

      {/* Siren logo on cup */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "64%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <SirenEmblem size={emblemSize} color="#006b47" secondaryColor="#ffffff" />
      </div>
    </div>
  );
};

interface FrappuccinoTrioProps {
  /** 0 to 1 fan-out progress for the left & right drinks */
  fanProgress: number;
  /** Ring rotation in degrees */
  ringRotation: number;
  /** Ring opacity */
  ringOpacity: number;
}

export const FrappuccinoTrio: React.FC<FrappuccinoTrioProps> = ({
  fanProgress,
  ringRotation,
  ringOpacity,
}) => {
  const spreadX = 112 * fanProgress;
  const sideScale = 0.72 + 0.14 * fanProgress;
  const sideOpacity = Math.min(1, fanProgress * 1.45);
  const sideRot = 6 * fanProgress;

  return (
    <div
      style={{
        position: "relative",
        width: 440,
        height: 440,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Rotating dashed orbit circle */}
      <svg
        width="390"
        height="390"
        viewBox="0 0 390 390"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) rotate(${ringRotation}deg)`,
          opacity: ringOpacity,
          pointerEvents: "none",
        }}
      >
        <circle
          cx="195"
          cy="195"
          r="176"
          fill="none"
          stroke="#19211d"
          strokeWidth="2.4"
          strokeDasharray="7 8"
          strokeLinecap="round"
        />
      </svg>

      {/* Left Caramel Frappuccino */}
      <div
        style={{
          position: "absolute",
          transform: `translate(${-spreadX}px, 14px) rotate(${-sideRot}deg) scale(${sideScale})`,
          opacity: sideOpacity,
          zIndex: 1,
        }}
      >
        <SingleFrappuccino flavor="caramel" height={275} />
      </div>

      {/* Right Matcha Frappuccino */}
      <div
        style={{
          position: "absolute",
          transform: `translate(${spreadX}px, 14px) rotate(${sideRot}deg) scale(${sideScale})`,
          opacity: sideOpacity,
          zIndex: 1,
        }}
      >
        <SingleFrappuccino flavor="matcha" height={275} />
      </div>

      {/* Center Hero Chocolate Mocha Frappuccino */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          transform: "translateY(8px)",
        }}
      >
        <SingleFrappuccino flavor="mocha" height={310} />
      </div>
    </div>
  );
};
