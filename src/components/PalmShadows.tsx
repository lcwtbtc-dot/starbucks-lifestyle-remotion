import React from "react";
import { useCurrentFrame } from "remotion";

interface PalmLeafClusterProps {
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  flipX?: boolean;
  opacity?: number;
  blur?: number;
  swayPhase?: number;
}

/**
 * Out-of-focus dark botanical palm leaf silhouette floating in the foreground
 * corners to add cinematic depth and natural studio shadow framing.
 */
export const PalmLeafCluster: React.FC<PalmLeafClusterProps> = ({
  x,
  y,
  rotation = 0,
  scale = 1,
  flipX = false,
  opacity = 0.84,
  blur = 11,
  swayPhase = 0,
}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.045 + swayPhase) * 3.2;
  const driftY = Math.cos(frame * 0.035 + swayPhase) * 6;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) translateY(${driftY}px) rotate(${rotation + sway}deg) scale(${flipX ? -scale : scale}, ${scale})`,
        opacity,
        filter: `blur(${blur}px)`,
        pointerEvents: "none",
      }}
    >
      <svg width="360" height="360" viewBox="0 0 360 360" fill="none">
        {/* Central radiating palm fronds */}
        <g fill="#0e1411">
          <ellipse
            cx="180"
            cy="78"
            rx="16"
            ry="88"
            transform="rotate(-26 180 180)"
          />
          <ellipse
            cx="180"
            cy="72"
            rx="17"
            ry="94"
            transform="rotate(4 180 180)"
          />
          <ellipse
            cx="180"
            cy="80"
            rx="16"
            ry="88"
            transform="rotate(34 180 180)"
          />
          <ellipse
            cx="180"
            cy="88"
            rx="15"
            ry="82"
            transform="rotate(64 180 180)"
          />
          <ellipse
            cx="180"
            cy="92"
            rx="14"
            ry="76"
            transform="rotate(-56 180 180)"
          />
          <circle cx="180" cy="180" r="18" />
        </g>
      </svg>
    </div>
  );
};
