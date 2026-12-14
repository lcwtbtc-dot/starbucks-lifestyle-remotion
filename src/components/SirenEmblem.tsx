import React from "react";

interface SirenEmblemProps {
  size?: number;
  color?: string;
  secondaryColor?: string;
  opacity?: number;
  style?: React.CSSProperties;
}

/**
 * Stylized circular coffeehouse Siren emblem inspired by the iconic twin-tailed
 * crowned mermaid mark. Designed to stay crisp both at watermark scale (600px+)
 * and on miniature coffee cups (70px).
 */
export const SirenEmblem: React.FC<SirenEmblemProps> = ({
  size = 120,
  color = "#00704A",
  secondaryColor = "#ffffff",
  opacity = 1,
  style,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      style={{ opacity, display: "block", ...style }}
    >
      {/* Outer emerald circle */}
      <circle cx="100" cy="100" r="96" fill={color} />

      {/* Inner decorative subtle ring */}
      <circle
        cx="100"
        cy="100"
        r="89"
        stroke={secondaryColor}
        strokeWidth="2.5"
        strokeOpacity="0.22"
      />

      {/* Crown */}
      <path
        d="M74 56 L82 36 L91 48 L100 28 L109 48 L118 36 L126 56 Z"
        fill={secondaryColor}
      />
      {/* Crown center star */}
      <path
        d="M100 37 L102 43 L108 43 L103 46.5 L105 52 L100 48.5 L95 52 L97 46.5 L92 43 L98 43 Z"
        fill={color}
      />
      {/* Crown base band */}
      <path
        d="M73 59 Q100 53 127 59 L125 65 Q100 60 75 65 Z"
        fill={secondaryColor}
      />

      {/* Flowing wavy hair — left side */}
      <path
        d="M76 66 C56 76 46 98 46 124 C46 146 56 164 72 174 C64 154 62 134 65 112 C67 96 72 82 80 74 Z"
        fill={secondaryColor}
      />
      <path
        d="M80 78 C66 90 60 112 62 136 C63 152 70 166 80 176 C75 158 74 138 77 118 C79 102 82 90 87 82 Z"
        fill={secondaryColor}
      />
      <path
        d="M85 88 C76 102 74 122 76 142 C77 156 82 168 88 176 C85 158 84 138 87 120 C88 108 90 98 92 92 Z"
        fill={secondaryColor}
      />

      {/* Flowing wavy hair — right side */}
      <path
        d="M124 66 C144 76 154 98 154 124 C154 146 144 164 128 174 C136 154 138 134 135 112 C133 96 128 82 120 74 Z"
        fill={secondaryColor}
      />
      <path
        d="M120 78 C134 90 140 112 138 136 C137 152 130 166 120 176 C125 158 126 138 123 118 C121 102 118 90 113 82 Z"
        fill={secondaryColor}
      />
      <path
        d="M115 88 C124 102 126 122 124 142 C123 156 118 168 112 176 C115 158 116 138 113 120 C112 108 110 98 108 92 Z"
        fill={secondaryColor}
      />

      {/* Twin mermaid tails rising on left and right */}
      <path
        d="M36 106 C26 98 22 84 28 72 C36 80 42 86 46 94 C40 94 36 98 36 106 Z"
        fill={secondaryColor}
      />
      <path
        d="M44 136 C32 126 26 112 28 96 C34 106 40 116 48 126 Z"
        fill={secondaryColor}
      />
      <path
        d="M164 106 C174 98 178 84 172 72 C164 80 158 86 154 94 C160 94 164 98 164 106 Z"
        fill={secondaryColor}
      />
      <path
        d="M156 136 C168 126 174 112 172 96 C166 106 160 116 152 126 Z"
        fill={secondaryColor}
      />

      {/* Face silhouette */}
      <ellipse cx="100" cy="84" rx="16.5" ry="20" fill={secondaryColor} />

      {/* Subtle serene facial features */}
      <path
        d="M90 80 Q94 77.5 97.5 80"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M102.5 80 Q106 77.5 110 80"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M100 81 L99 88 L101 88"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M94.5 93.5 Q100 97.5 105.5 93.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Neck & torso */}
      <path
        d="M93 103 L107 103 L112 126 C108 134 92 134 88 126 Z"
        fill={secondaryColor}
      />
      {/* Subtle lower scales */}
      <path
        d="M89 138 Q100 146 111 138 L108 172 Q100 178 92 172 Z"
        fill={secondaryColor}
      />
      <path
        d="M92 146 Q100 152 108 146 M93 156 Q100 162 107 156 M94 166 Q100 171 106 166"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
