import type { CSSProperties } from "react";

/**
 * Outlined right-pointing chevron triangles — matching the design document.
 * Nested concentric triangles with stroke only, no fill.
 */
export default function TriangleDecor({
  className = "",
  style,
  variant = "default",
}: {
  className?: string;
  style?: CSSProperties;
  variant?: "default" | "small" | "large" | "icon";
}) {
  if (variant === "icon") {
    return (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
        <path d="M8 4L18 12L8 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Outer triangle — pointing right */}
      <path
        d="M30 20L180 100L30 180Z"
        stroke="currentColor"
        strokeWidth={variant === "large" ? "2" : "2.5"}
        strokeOpacity="0.5"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Middle triangle */}
      <path
        d="M55 45L155 100L55 155Z"
        stroke="currentColor"
        strokeWidth={variant === "large" ? "1.5" : "2"}
        strokeOpacity="0.35"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Inner triangle */}
      <path
        d="M78 67L132 100L78 133Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.2"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Diagonal section divider — an SVG wedge to create angled transitions.
 * Place between sections. `flip` reverses the direction.
 */
export function DiagonalDivider({
  from,
  to,
  flip = false,
  className = "",
}: {
  from: string;
  to: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden leading-[0] ${className}`} style={{ marginTop: -1 }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: "clamp(40px, 5vw, 80px)" }}
      >
        <polygon
          points={flip ? "0,0 1440,80 1440,0" : "0,0 1440,80 0,80"}
          fill={from}
        />
        <polygon
          points={flip ? "0,0 1440,80 0,80" : "0,80 1440,0 1440,80"}
          fill={to}
        />
      </svg>
    </div>
  );
}
