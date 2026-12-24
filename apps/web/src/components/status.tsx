import type { ReactNode } from 'react';

/**
 * Dashboard states, revision 2: a soft pill with an icon and the word, never colour alone. Same
 * look as the public site's StatusPill. Internal post and publication states (docs/domain-model.md
 * §3) are worded for people; publication `blocked` is the Notion `Needs re-authorization` and
 * `ambiguous` is `Needs review`.
 */

export type Kind = 'wait' | 'active' | 'done' | 'alarm' | 'off';

const PILL: Record<Kind, string> = {
  wait: 'bg-brand-soft text-brand-deep ring-[#dcdfff]',
  active: 'bg-[#f3efff] text-[#5b3fc4] ring-[#e4dcff]',
  done: 'bg-ok-soft text-ok ring-[#cdebd9]',
  alarm: 'bg-bad-soft text-bad ring-[#f6d3cf]',
  off: 'bg-[#f1f2f7] text-ink-soft ring-[#e2e4ee]',
};

/** 12px icon per kind: clock, live dot, tick, exclamation, dot. */
export function Marker({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden="true">
      {kind === 'wait' && (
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
      {kind === 'active' && (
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
      {kind === 'done' && (
        <path
          d="M2.5 6.3l2.2 2.2 4.8-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {kind === 'alarm' && (
        <>
          <path d="M6 2.4v4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="6" cy="9.2" r="1" fill="currentColor" />
        </>
      )}
      {kind === 'off' && <circle cx="6" cy="6" r="2.6" fill="currentColor" />}
    </svg>
  );
}

/** A word with its icon in a soft pill; every state display goes through this. */
export function MarkedLabel({
  label,
  kind,
  className = '',
  children,
}: {
  label: string;
  kind: Kind;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset ${PILL[kind]} ${className}`}
    >
      <Marker kind={kind} />
      {label}
      {children}
    </span>
  );
}

const POST_STATE: Record<string, [string, Kind]> = {
  draft: ['Draft', 'off'],
  in_review: ['In review', 'wait'],
  changes_requested: ['Changes requested', 'wait'],
  ready: ['Ready', 'wait'],
  scheduled: ['Scheduled', 'wait'],
  publishing: ['Publishing', 'active'],
  published: ['Published', 'done'],
  partially_failed: ['Partially failed', 'alarm'],
  failed: ['Failed', 'alarm'],
  cancelled: ['Cancelled', 'off'],
};

const PUBLICATION_STATE: Record<string, [string, Kind]> = {
  pending: ['Pending', 'wait'],
  scheduled: ['Scheduled', 'wait'],
  blocked: ['Needs re-authorization', 'alarm'],
  queued: ['Queued', 'active'],
  publishing: ['Publishing', 'active'],
  retry_wait: ['Retrying', 'active'],
  published: ['Published', 'done'],
  failed: ['Failed', 'alarm'],
  ambiguous: ['Needs review', 'alarm'],
  cancelled: ['Cancelled', 'off'],
};

/** Words for any other machine state ("partially_failed" → "Partially failed"). */
export function humanize(state: string): string {
  const s = state.replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function StateLabel({
  state,
  of,
  className = '',
}: {
  state: string;
  of: 'post' | 'publication';
  className?: string;
}) {
  const fallback: [string, Kind] = [humanize(state), 'wait'];
  const [label, kind] = (of === 'post' ? POST_STATE : PUBLICATION_STATE)[state] ?? fallback;
  return <MarkedLabel label={label} kind={kind} className={className} />;
}

/** True for states a person has to act on. */
export function needsAction(state: string, of: 'post' | 'publication'): boolean {
  const entry = (of === 'post' ? POST_STATE : PUBLICATION_STATE)[state];
  return entry?.[1] === 'alarm';
}

const PROVIDER: Record<string, string> = {
  linkedin: 'LinkedIn',
  x: 'X',
  facebook: 'Facebook',
  instagram: 'Instagram',
  fake: 'Test platform',
};

export function providerLabel(id: string): string {
  return PROVIDER[id] ?? humanize(id);
}
