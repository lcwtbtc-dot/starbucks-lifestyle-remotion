import React from "react";
import { AbsoluteFill } from "remotion";

interface StudioBackdropProps {
  /** Subtle horizontal/vertical shift of the radial spotlight center */
  centerX?: number;
  centerY?: number;
}

/**
 * Luminous sage-gray studio cyclorama backdrop with soft corner vignette
 * and subtle tactile paper/film grain.
 */
export const StudioBackdrop: React.FC<StudioBackdropProps> = ({
  centerX = 50,
  centerY = 46,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 82% 72% at ${centerX}% ${centerY}%, #f3f7f5 0%, #e1e8e4 42%, #c2ccc7 76%, #9faaa4 100%)`,
      }}
    >
      {/* Subtle cool studio top-bottom depth wash */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(130, 145, 138, 0.22) 0%, rgba(255, 255, 255, 0) 24%, rgba(255, 255, 255, 0) 76%, rgba(112, 126, 120, 0.28) 100%)",
        }}
      />

      {/* Fine static studio grain overlay */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.045,
          pointerEvents: "none",
        }}
      >
        <filter id="studio-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#studio-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
