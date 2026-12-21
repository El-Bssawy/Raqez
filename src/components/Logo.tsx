import { useId } from "react";

/** Rakkez mark: an open study book with a play button in the middle. */
export function LogoMark({ size = 40 }: { size?: number }) {
  const raw = useId();
  const gradient = `rakkez-mark-${raw.replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="رَكّز"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="0.55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="17" fill={`url(#${gradient})`} />
      <path
        d="M32 21.5c-4.7-3.6-10.5-4.7-16.5-3.1v23.8c6-1.6 11.8-.5 16.5 3.1 4.7-3.6 10.5-4.7 16.5-3.1V18.4c-6-1.6-11.8-.5-16.5 3.1Z"
        fill="rgba(255,255,255,0.16)"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M32 21.5v23.8" stroke="#fff" strokeWidth="2.1" opacity="0.72" />
      <path d="M27.5 27.2 39.5 32l-12 4.8V27.2Z" fill="#fff" />
      <circle cx="48.5" cy="14.5" r="3.2" fill="#fff" opacity="0.85" />
    </svg>
  );
}
