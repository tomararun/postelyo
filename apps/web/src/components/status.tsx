/**
 * Postelyo Status as shown on the station board: always the exact status word plus a shape
 * marker, so it reads without colour (docs/visual-design.md, V4). Names match the Notion
 * contract in docs/product-requirements.md §4.5.
 */

export type BoardStatus =
  | 'awaiting_schedule'
  | 'validation_error'
  | 'scheduled'
  | 'publishing'
  | 'published'
  | 'published_late'
  | 'failed'
  | 'needs_review'
  | 'needs_reauth'
  | 'cancelled';

export const STATUS_LABEL: Record<BoardStatus, string> = {
  awaiting_schedule: 'Awaiting schedule',
  validation_error: 'Validation error',
  scheduled: 'Scheduled',
  publishing: 'Publishing',
  published: 'Published',
  published_late: 'Published late',
  failed: 'Failed',
  needs_review: 'Needs review',
  needs_reauth: 'Needs re-authorization',
  cancelled: 'Cancelled',
};

type Kind = 'wait' | 'active' | 'done' | 'alarm' | 'off';

const KIND: Record<BoardStatus, Kind> = {
  awaiting_schedule: 'wait',
  scheduled: 'wait',
  publishing: 'active',
  published: 'done',
  published_late: 'done',
  validation_error: 'alarm',
  failed: 'alarm',
  needs_review: 'alarm',
  needs_reauth: 'alarm',
  cancelled: 'off',
};

/** 12px marker drawn per kind: ring, half disc, disc with tick, diamond with bar, struck ring. */
function Marker({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden="true">
      {kind === 'wait' && (
        <circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      )}
      {kind === 'active' && (
        <>
          <circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 1.4a4.6 4.6 0 0 1 0 9.2z" fill="currentColor" />
        </>
      )}
      {kind === 'done' && (
        <>
          <circle cx="6" cy="6" r="5.4" fill="currentColor" />
          <path
            d="M3.6 6.2l1.7 1.7 3.2-3.4"
            fill="none"
            stroke="var(--status-cut, #fff)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === 'alarm' && (
        <>
          <path d="M6 .6L11.4 6 6 11.4.6 6z" fill="currentColor" />
          <path
            d="M6 3.3v3.2"
            stroke="var(--status-cut, #fff)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="6" cy="8.5" r=".85" fill="var(--status-cut, #fff)" />
        </>
      )}
      {kind === 'off' && (
        <>
          <circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M2.8 9.2l6.4-6.4" stroke="currentColor" strokeWidth="1.6" />
        </>
      )}
    </svg>
  );
}

const ON_BOARD: Record<Kind, string> = {
  wait: 'text-white [--status-cut:var(--color-navy)]',
  active: 'text-signal [--status-cut:var(--color-navy)]',
  done: 'text-board-go [--status-cut:var(--color-navy)]',
  alarm: 'bg-alarm px-2 py-0.5 text-white [--status-cut:var(--color-alarm)]',
  off: 'text-board-muted',
};

const ON_LIGHT: Record<Kind, string> = {
  wait: 'text-navy',
  active: 'text-navy',
  done: 'text-go',
  alarm: 'text-alarm',
  off: 'text-ink-2',
};

export function StatusLabel({
  status,
  surface = 'light',
  className = '',
}: {
  status: BoardStatus;
  surface?: 'board' | 'light';
  className?: string;
}) {
  const kind = KIND[status];
  const tone = (surface === 'board' ? ON_BOARD : ON_LIGHT)[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold whitespace-nowrap ${tone} ${className}`}
    >
      <Marker kind={kind} />
      {STATUS_LABEL[status]}
    </span>
  );
}
