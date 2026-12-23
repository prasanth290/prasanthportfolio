import { useId } from "react";

/** GrowthSite mark: a "G" whose crossbar rises into a growth arrow. */
export function LogoMark({ className = "w-10 h-10" }: { className?: string }) {
  const gradientId = `gs-arrow-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="GrowthSite logo">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#fcd34d" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0a192f" />
      <g transform="translate(32 33) scale(0.9) translate(-32 -32)">
        <path
          d="M39 16.8 A17 17 0 1 0 49 35 L35 35"
          fill="none"
          stroke="#ffffff"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 35 L51.5 18.5 M42.5 16 L52.5 16 L52.5 26"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
