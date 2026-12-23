import Link from 'next/link';
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { Icon } from '@/components/icons';
import { Marker, type Kind } from '@/components/status';

/*
 * Dashboard primitives in the station board world (DESIGN.md): square corners, hairline rules,
 * navy actions, status as word + shape. Every dashboard page is built from these.
 */

export function Button({
  children,
  variant = 'primary',
  type = 'submit',
  name,
  value,
  href,
}: {
  children: ReactNode;
  /**
   * `danger` marks a reversible removal (disconnect, revoke, leave) and looks like `secondary`:
   * red is reserved for alarms. `destructive` is only for typed-confirmation deletes.
   */
  variant?: 'primary' | 'secondary' | 'danger' | 'destructive' | 'link';
  type?: 'submit' | 'button';
  name?: string;
  value?: string;
  href?: string;
}) {
  const base =
    'inline-flex items-center justify-center gap-1.5 text-sm font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50';
  const styles = {
    primary: 'h-10 px-4 bg-navy text-white hover:bg-[#1a3561] active:translate-y-px',
    secondary:
      'h-10 px-4 border-[1.5px] border-navy bg-white text-navy hover:bg-ground active:translate-y-px',
    danger:
      'h-10 px-4 border-[1.5px] border-navy bg-white text-navy hover:bg-ground active:translate-y-px',
    destructive: 'h-10 px-4 bg-alarm text-white hover:bg-[#a8221a] active:translate-y-px',
    link: 'px-0 text-navy underline decoration-[1.5px] underline-offset-4 hover:decoration-signal hover:decoration-[3px]',
  }[variant];
  if (href) {
    return (
      <Link href={href} className={`${base} ${styles}`}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} name={name} value={value} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}

export function Card({
  title,
  description,
  children,
  actions,
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="border border-rule bg-white">
      {(title || actions) && (
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-navy px-5 py-4 sm:px-6">
          <div>
            {title && <h2 className="text-lg font-bold tracking-[-0.01em]">{title}</h2>}
            {description && <p className="mt-1 text-sm leading-6 text-ink-2">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      <div className="space-y-4 p-5 sm:p-6">{children}</div>
    </section>
  );
}

/**
 * Two jobs, kept apart (DESIGN.md Word and Shape rule):
 * - `neutral`: a plain tag for things that are not states (a role, "you", "AI assisted").
 * - `success` / `warning` / `danger`: a state, drawn like every status: word + shape marker,
 *   unboxed, sentence case. Danger is only for alarm states (revoked, error).
 */
export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
}) {
  const text =
    typeof children === 'string'
      ? children.charAt(0).toUpperCase() + children.slice(1).replace(/_/g, ' ')
      : children;
  if (tone === 'neutral') {
    return (
      <span className="inline-flex items-center bg-ground px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap text-ink-2">
        {text}
      </span>
    );
  }
  const kind: Kind = { success: 'done', warning: 'active', danger: 'alarm' }[tone] as Kind;
  const color = { success: 'text-go', warning: 'text-navy', danger: 'text-alarm' }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap ${color}`}
    >
      <Marker kind={kind} />
      {text}
    </span>
  );
}

const fieldClass =
  'h-10 w-full border-[1.5px] border-navy bg-white px-3 text-sm text-navy placeholder:text-[#5a6a80] focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy';

export function Input({
  name,
  label,
  type = 'text',
  defaultValue,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  defaultValue?: string | number | null;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-semibold text-ink-2">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? undefined}
        placeholder={placeholder}
        required={required}
        className={fieldClass}
      />
    </label>
  );
}

export function Select({
  name,
  label,
  options,
  defaultValue,
}: {
  name: string;
  label?: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
}) {
  const select = (
    <select
      name={name}
      defaultValue={defaultValue}
      className={`${fieldClass} w-auto min-w-[8rem] pr-8`}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
  return label ? (
    <label className="block text-sm">
      <span className="mb-1.5 block font-semibold text-ink-2">{label}</span>
      {select}
    </label>
  ) : (
    select
  );
}

/** Give each cell its column name so the phone layout (globals.css .ui-table) can label it. */
function labelCells(rows: ReactNode, head: string[]): ReactNode {
  return Children.map(rows, (row) => {
    if (!isValidElement(row)) return row;
    const tr = row as ReactElement<{ children?: ReactNode }>;
    // A single spanning cell is an empty-state message: no label above it.
    const single = Children.toArray(tr.props.children).filter(isValidElement).length === 1;
    let i = 0;
    const cells = Children.map(tr.props.children, (cell) => {
      if (!isValidElement(cell)) return cell;
      const label = single ? '' : (head[i++] ?? '');
      return cloneElement(cell as ReactElement<{ 'data-label'?: string }>, {
        'data-label': label,
      });
    });
    return cloneElement(tr, undefined, cells);
  });
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="-mx-5 overflow-x-auto sm:-mx-6">
      <table className="ui-table w-full text-sm [&_td]:px-5 [&_td]:py-3 [&_td]:align-top sm:[&_td]:px-6 [&_tbody_tr:hover]:bg-[#f5f7fa]">
        <thead>
          <tr className="border-b border-navy text-left">
            {head.map((h, i) => (
              <th
                key={`${h}-${i}`}
                scope="col"
                className="px-5 py-2.5 font-narrow text-xs font-semibold tracking-[0.12em] whitespace-nowrap text-ink-2 uppercase sm:px-6"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">{labelCells(children, head)}</tbody>
      </table>
    </div>
  );
}

export function Notice({
  kind = 'info',
  children,
}: {
  kind?: 'info' | 'error' | 'success';
  children: ReactNode;
}) {
  const tones = {
    info: 'border-rule bg-ground text-navy',
    error: 'border-alarm bg-[#fdf0ee] text-[#7d1a12]',
    success: 'border-go bg-[#edf7f0] text-[#14552a]',
  }[kind];
  const icon = kind === 'error' ? 'alert' : kind === 'success' ? 'check' : 'info';
  const word = { info: 'Note', error: 'Problem', success: 'Done' }[kind];
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`flex gap-2.5 border-[1.5px] px-4 py-3 text-sm leading-6 ${tones}`}
    >
      <span className="mt-[3px] shrink-0">
        <Icon name={icon} />
      </span>
      <div className="min-w-0">
        <span className="mr-2 font-narrow text-xs font-bold tracking-[0.12em] uppercase">
          {word}
        </span>
        {children}
      </div>
    </div>
  );
}

/** Reads `?notice=` / `?error=` query params the way the server-rendered pages do. */
export function QueryNotices({
  notice,
  error,
}: {
  notice?: string | undefined;
  error?: string | undefined;
}) {
  return (
    <>
      {notice && <Notice kind="success">{notice}</Notice>}
      {error && <Notice kind="error">{error}</Notice>}
    </>
  );
}
