import React from "react";

interface GreenRibbonProps {
  /** 0 to 1 draw progress */
  progress?: number;
  /** Direction variant matching each scene's diagonal flow */
  variant?: "down-right" | "up-right" | "steep-down-right";
  opacity?: number;
  yOffset?: number;
}

/**
 * Signature Starbucks emerald green flowing S-curve ribbon that sweeps
 * behind hero cups and editorial cards.
 */
export const GreenRibbon: React.FC<GreenRibbonProps> = ({
  progress = 1,
  variant = "down-right",
  opacity = 1,
  yOffset = 0,
}) => {
  const pathLength = 1400;
  const clamped = Math.max(0, Math.min(1, progress));
  const dashOffset = pathLength * (1 - clamped);

  const d =
    variant === "up-right"
      ? "M -80 960 C 160 820, 480 560, 820 340"
      : variant === "steep-down-right"
        ? "M -70 430 C 180 610, 470 760, 800 1000"
        : "M -90 360 C 130 580, 460 580, 810 860";

  return (
    <svg
      width="720"
      height="1280"
      viewBox="0 0 720 1280"
      fill="none"
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform: `translateY(${yOffset}px)`,
        pointerEvents: "none",
      }}
    >
      <defs>
        <linearGradient id={`ribbon-grad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#005b3b" />
          <stop offset="50%" stopColor="#00704A" />
          <stop offset="100%" stopColor="#005437" />
        </linearGradient>
        <filter id="ribbon-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#04261a" floodOpacity="0.24" />
        </filter>
      </defs>
      <path
        d={d}
        stroke={`url(#ribbon-grad-${variant})`}
        strokeWidth="44"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
        filter="url(#ribbon-shadow)"
      />
    </svg>
  );
};
