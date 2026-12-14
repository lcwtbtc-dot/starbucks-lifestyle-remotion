import React from "react";
import { Easing, interpolate } from "remotion";

interface AnimatedTextProps {
  children: React.ReactNode;
  frame: number;
  startFrame: number;
  duration?: number;
  yFrom?: number;
  blurFrom?: number;
  style?: React.CSSProperties;
}

/**
 * Silky editorial blur-and-lift text reveal matching the typography motion
 * of the reference video.
 */
export const AnimatedText: React.FC<AnimatedTextProps> = ({
  children,
  frame,
  startFrame,
  duration = 12,
  yFrom = 14,
  blurFrom = 8,
  style,
}) => {
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const y = interpolate(progress, [0, 1], [yFrom, 0]);
  const blur = interpolate(progress, [0, 1], [blurFrom, 0]);

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${y}px)`,
        filter: blur > 0.15 ? `blur(${blur}px)` : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
