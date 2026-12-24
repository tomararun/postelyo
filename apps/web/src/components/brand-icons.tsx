/*
 * Platform marks for the integrations Postelyo publishes to, drawn as simple badges (no icon
 * dependency). They name integrations only; the footer carries the trademark notice.
 */

import { useId } from 'react';

export type PlatformId = 'linkedin' | 'x' | 'facebook' | 'instagram' | 'notion';

export const PLATFORM_NAME: Record<PlatformId, string> = {
  linkedin: 'LinkedIn',
  x: 'X',
  facebook: 'Facebook',
  instagram: 'Instagram',
  notion: 'Notion',
};

export function PlatformIcon({
  id,
  size = 24,
  className = '',
  title,
}: {
  id: PlatformId;
  size?: number;
  className?: string;
  /** When set, the icon is announced; otherwise it is decorative. */
  title?: string;
}) {
  const gid = useId().replace(/:/g, '');
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      {...a11y}
    >
      {id === 'linkedin' && (
        <>
          <rect width="24" height="24" rx="5" fill="#0a66c2" />
          <rect x="5.2" y="9.6" width="2.9" height="9" rx="0.5" fill="#fff" />
          <circle cx="6.65" cy="6.6" r="1.75" fill="#fff" />
          <path
            d="M10.4 9.6h2.75v1.25c.45-.8 1.5-1.5 3-1.5 2.6 0 3.35 1.65 3.35 4.1v5.15h-2.9v-4.6c0-1.2-.3-2.1-1.45-2.1-1.2 0-1.85.85-1.85 2.15v4.55H10.4z"
            fill="#fff"
          />
        </>
      )}
      {id === 'x' && (
        <>
          <rect width="24" height="24" rx="5" fill="#0b0b0f" />
          <path
            d="M6.2 5.8h3.5l2.8 3.9 3.3-3.9h1.7l-4.2 4.9 4.9 7.5h-3.5l-3-4.3-3.7 4.3H6.3l4.6-5.3z"
            fill="#fff"
          />
        </>
      )}
      {id === 'facebook' && (
        <>
          <circle cx="12" cy="12" r="12" fill="#1877f2" />
          <path
            d="M13.4 24v-8.4h2.8l.45-3.3H13.4v-2.1c0-.95.3-1.6 1.65-1.6h1.75V5.65A23 23 0 0 0 14.25 5.5c-2.5 0-4.15 1.5-4.15 4.3v2.5H7.3v3.3h2.8V24z"
            fill="#fff"
          />
        </>
      )}
      {id === 'instagram' && (
        <>
          <defs>
            <linearGradient id={`ig${gid}`} x1="0" y1="24" x2="24" y2="0">
              <stop offset="0" stopColor="#feda75" />
              <stop offset="0.35" stopColor="#fa7e1e" />
              <stop offset="0.65" stopColor="#d62976" />
              <stop offset="1" stopColor="#4f5bd5" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill={`url(#ig${gid})`} />
          <rect
            x="5.5"
            y="5.5"
            width="13"
            height="13"
            rx="4"
            fill="none"
            stroke="#fff"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="16" cy="8" r="1" fill="#fff" />
        </>
      )}
      {id === 'notion' && (
        <>
          <rect
            x="1"
            y="1"
            width="22"
            height="22"
            rx="5"
            fill="#fff"
            stroke="#0b0b0f"
            strokeWidth="1.6"
          />
          <path
            d="M8 7v10M8 7l8 10M16 7v10"
            stroke="#0b0b0f"
            strokeWidth="2"
            fill="none"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

/** Postelyo mark: a send arrow on the signature gradient tile. */
export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="brand-gradient inline-flex shrink-0 items-center justify-center rounded-[28%] text-white shadow-[0_6px_16px_-6px_rgb(79_70_229/0.7)]"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 20 20" fill="none" style={{ width: size * 0.56 }}>
        <path
          d="M3.5 9.6l12.2-5.3c.6-.26 1.2.34.94.94L11.4 17.4c-.3.68-1.28.62-1.48-.1l-1.1-3.97a1 1 0 0 0-.7-.7L4.15 11.5c-.72-.2-.78-1.18-.1-1.48z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
