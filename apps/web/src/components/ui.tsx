import Link from 'next/link';
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { Icon } from '@/components/icons';
import { MarkedLabel, type Kind } from '@/components/status';

/*
 * Dashboard primitives, revision 2 (docs/visual-design.md R2.5): the modern SaaS look, light and
 * calm. Rounded white cards with hairline rings and soft shadows, one indigo for actions, states
 * as soft pills with an icon and a word. Every dashboard page is built from these.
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
   * `danger` marks a reversible removal (disconnect, revoke, leave) and looks like `secondary`;
   * `destructive` (red fill) is only for typed-confirmation deletes.
   */
  variant?: 'primary' | 'secondary' | 'danger' | 'destructive' | 'link';
  type?: 'submit' | 'button';
  name?: string;
  value?: string;
  href?: string;
}) {
  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50';
  const secondary =
    'h-9 px-3.5 bg-white text-ink ring-1 ring-line shadow-soft hover:ring-[#cfd3e3] hover:bg-paper active:translate-y-px';
  const styles = {
    primary:
      'h-9 px-3.5 bg-brand text-white shadow-[0_6px_16px_-8px_rgb(79_70_229/0.8)] hover:bg-brand-deep active:translate-y-px',
    secondary,
    danger: secondary,
    destructive:
      'h-9 px-3.5 bg-bad text-white shadow-[0_6px_16px_-8px_rgb(194_38_28/0.7)] hover:bg-[#a51f17] active:translate-y-px',
    link: 'px-0 text-brand underline-offset-4 hover:underline',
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
  icon,
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
  /** Optional mark before the title (for example a platform icon). */
  icon?: ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-white shadow-soft ring-1 ring-line">
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div>
            {title && (
              <h2 className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em]">
                {icon}
                {title}
              </h2>
            )}
            {description && <p className="mt-0.5 text-sm leading-6 text-ink-soft">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      <div className="space-y-4 p-5 sm:p-6">{children}</div>
    </section>
  );
}

/**
 * Two jobs, kept apart:
 * - `neutral`: a plain tag for things that are not states (a role, "you", "AI assisted").
 * - `success` / `warning` / `danger`: a state, drawn like every status: a soft pill with an icon
 *   and the word in sentence case.
 */
export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
}) {
  if (tone === 'neutral') {
    const text =
      typeof children === 'string'
        ? children.charAt(0).toUpperCase() + children.slice(1).replace(/_/g, ' ')
        : children;
    return (
      <span className="inline-flex items-center rounded-full bg-[#f1f2f7] px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-ink-soft">
        {text}
      </span>
    );
  }
  const kind: Kind = { success: 'done', warning: 'active', danger: 'alarm' }[tone] as Kind;
  const label =
    typeof children === 'string'
      ? children.charAt(0).toUpperCase() + children.slice(1).replace(/_/g, ' ')
      : null;
  return label !== null ? (
    <MarkedLabel label={label} kind={kind} />
  ) : (
    <MarkedLabel label="" kind={kind}>
      {children}
    </MarkedLabel>
  );
}

const fieldClass =
  'h-10 w-full rounded-lg bg-white px-3 text-sm text-ink shadow-soft ring-1 ring-line transition-shadow placeholder:text-ink-faint hover:ring-[#cfd3e3] focus:ring-2 focus:ring-brand focus:outline-none';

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
      <span className="mb-1.5 block font-medium text-ink">{label}</span>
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
      <span className="mb-1.5 block font-medium text-ink">{label}</span>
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
    // A table that opens a card sits flush under the card header (no blank band, no double rule).
    <div className="ui-table-wrap -mx-5 overflow-x-auto sm:-mx-6">
      <table className="ui-table w-full text-sm [&_td]:px-5 [&_td]:py-3 [&_td]:align-middle sm:[&_td]:px-6 [&_tbody_tr:hover]:bg-paper">
        <thead>
          <tr className="border-b border-line bg-[#fafbfd] text-left">
            {head.map((h, i) => (
              <th
                key={`${h}-${i}`}
                scope="col"
                className="px-5 py-2.5 text-xs font-medium whitespace-nowrap text-ink-faint sm:px-6"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{labelCells(children, head)}</tbody>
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
    info: 'bg-brand-soft text-[#2e2a8f] ring-[#dcdfff] [&_svg]:text-brand',
    error: 'bg-bad-soft text-[#7f1d16] ring-[#f6d3cf] [&_svg]:text-bad',
    success: 'bg-ok-soft text-[#14532d] ring-[#cdebd9] [&_svg]:text-ok',
  }[kind];
  const icon = kind === 'error' ? 'alert' : kind === 'success' ? 'check' : 'info';
  const word = { info: 'Note', error: 'Problem', success: 'Done' }[kind];
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`flex gap-2.5 rounded-xl px-4 py-3 text-sm leading-6 ring-1 ring-inset ${tones}`}
    >
      <span className="mt-[3px] shrink-0">
        <Icon name={icon} />
      </span>
      <div className="min-w-0">
        <span className="mr-1.5 font-semibold">{word}:</span>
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
