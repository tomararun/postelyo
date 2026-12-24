/**
 * Status pill for the public site (revision 2): a soft rounded pill with an icon and the exact
 * status word, so it never relies on colour alone. Names follow the Notion contract.
 */

export type PillStatus =
  | 'draft'
  | 'in_review'
  | 'ready'
  | 'scheduled'
  | 'publishing'
  | 'published'
  | 'published_late'
  | 'failed'
  | 'needs_review';

const LABEL: Record<PillStatus, string> = {
  draft: 'Draft',
  in_review: 'In review',
  ready: 'Ready',
  scheduled: 'Scheduled',
  publishing: 'Publishing',
  published: 'Published',
  published_late: 'Published late',
  failed: 'Failed',
  needs_review: 'Needs review',
};

type Tone = 'neutral' | 'brand' | 'live' | 'ok' | 'warn' | 'bad';

const TONE: Record<PillStatus, Tone> = {
  draft: 'neutral',
  in_review: 'warn',
  ready: 'neutral',
  scheduled: 'brand',
  publishing: 'live',
  published: 'ok',
  published_late: 'ok',
  failed: 'bad',
  needs_review: 'bad',
};

const LIGHT: Record<Tone, string> = {
  neutral: 'bg-[#f1f2f7] text-ink-soft ring-[#e2e4ee]',
  brand: 'bg-brand-soft text-brand-deep ring-[#dcdfff]',
  live: 'bg-[#f3efff] text-[#5b3fc4] ring-[#e4dcff]',
  ok: 'bg-ok-soft text-ok ring-[#cdebd9]',
  warn: 'bg-warn-soft text-warn ring-[#f4e2bb]',
  bad: 'bg-bad-soft text-bad ring-[#f6d3cf]',
};

const DARK: Record<Tone, string> = {
  neutral: 'bg-white/8 text-mist ring-white/15',
  brand: 'bg-[#4f46e5]/25 text-[#c7cbff] ring-[#818cf8]/40',
  live: 'bg-[#8b5cf6]/25 text-[#ddd0ff] ring-[#a78bfa]/40',
  ok: 'bg-[#22c55e]/18 text-[#a7f3c4] ring-[#4ade80]/35',
  warn: 'bg-[#f59e0b]/18 text-[#fde68a] ring-[#fbbf24]/35',
  bad: 'bg-[#ef4444]/20 text-[#fecaca] ring-[#f87171]/40',
};

function Glyph({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden="true">
      {tone === 'ok' && (
        <path
          d="M2.5 6.3l2.2 2.2 4.8-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {tone === 'bad' && (
        <>
          <path d="M6 2.4v4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="6" cy="9.2" r="1" fill="currentColor" />
        </>
      )}
      {tone === 'brand' && (
        <>
          <circle cx="6" cy="6" r="4.4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M6 3.6V6l1.6 1.1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
      {tone === 'live' && (
        <>
          <circle cx="6" cy="6" r="2.4" fill="currentColor" />
          <circle
            cx="6"
            cy="6"
            r="4.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.5"
          />
        </>
      )}
      {tone === 'warn' && (
        <path
          d="M2 6h2.2M4.9 6h2.2M7.8 6H10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      {tone === 'neutral' && <circle cx="6" cy="6" r="2.6" fill="currentColor" />}
    </svg>
  );
}

export function StatusPill({
  status,
  dark = false,
  className = '',
}: {
  status: PillStatus;
  dark?: boolean;
  className?: string;
}) {
  const tone = TONE[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset ${
        (dark ? DARK : LIGHT)[tone]
      } ${className}`}
    >
      <Glyph tone={tone} />
      {LABEL[status]}
    </span>
  );
}
