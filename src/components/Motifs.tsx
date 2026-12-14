import type { SVGProps } from 'react';

/**
 * Minimal botanical leaf + hearth emblem representing "Jivhala" (warmth & nature).
 */
export function JivhalaEmblem({ className = 'h-10 w-10', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.35" />
      <path
        d="M24 8C30.5 13 34 19.5 34 26.5C34 33.5 29.5 38.5 24 41C18.5 38.5 14 33.5 14 26.5C14 19.5 17.5 13 24 8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M24 14V37" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
      <path
        d="M24 22C26.5 20.5 28.5 19 30 17.5M24 27C21.5 25.5 19.5 24 18 22.5M24 31.5C26.2 30.2 28 29 29.5 27.8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Clean organic hairline divider with a small leaf sprig in the center.
 */
export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-20 sm:w-20" />
      <svg viewBox="0 0 32 16" fill="none" className="animate-leaf-sway h-4 w-8 opacity-65">
        <path
          d="M16 14C16 14 11 9 6 9C6 12.5 10.5 14.5 16 14ZM16 14C16 14 21 9 26 9C26 12.5 21.5 14.5 16 14ZM16 14V3"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 7C14 4.5 12.5 3 12 2C14.5 2 16 4 16 7ZM16 7C18 4.5 19.5 3 20 2C17.5 2 16 4 16 7Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px w-12 bg-current opacity-20 sm:w-20" />
    </div>
  );
}
