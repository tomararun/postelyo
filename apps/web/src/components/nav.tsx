'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { Icon, type IconName } from '@/components/icons';

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

function NavList({ groups, pathname }: { groups: NavGroup[]; pathname: string }) {
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.label}>
          <p className="mb-1.5 px-3 text-xs font-semibold text-ink-2">{g.label}</p>
          <ul className="space-y-px">
            {g.items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-10 items-center gap-2.5 px-3 py-2 text-[15px] font-semibold transition-colors ${
                      active ? 'bg-navy text-white' : 'text-navy hover:bg-ground'
                    }`}
                  >
                    <span className={active ? 'text-signal' : 'text-ink-2'}>
                      <Icon name={item.icon} />
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Sidebar navigation (desktop); the current section is a navy plate. */
export function SideNav({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard">
      <NavList groups={groups} pathname={pathname} />
    </nav>
  );
}

/** Small screens: a Menu button that opens the full navigation as a drawer below the top bar. */
export function MobileNav({
  groups,
  header,
  footer,
}: {
  groups: NavGroup[];
  header?: ReactNode;
  footer?: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = groups
    .flatMap((g) => g.items)
    .filter((i) => isActive(pathname, i.href))
    .sort((a, b) => b.href.length - a.href.length)[0];

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-2 border-[1.5px] border-navy px-3 text-sm font-semibold text-navy"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          {open ? (
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" />
          )}
        </svg>
        {open ? 'Close' : (current?.label ?? 'Menu')}
      </button>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Dashboard"
          // Close once a link is followed.
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) setOpen(false);
          }}
          className="absolute inset-x-0 top-full z-20 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b-2 border-navy bg-white px-3 py-4 shadow-[var(--shadow-raised)]"
        >
          {header && <div className="mb-5">{header}</div>}
          <NavList groups={groups} pathname={pathname} />
          {footer && <div className="mt-6 border-t border-rule px-3 pt-4">{footer}</div>}
        </nav>
      )}
    </>
  );
}

/** Page heading taken from the active navigation entry. */
export function PageTitle({ groups, fallback }: { groups: NavGroup[]; fallback: string }) {
  const pathname = usePathname();
  const items = groups.flatMap((g) => g.items);
  const match = items
    .filter((i) => isActive(pathname, i.href))
    .sort((a, b) => b.href.length - a.href.length)[0];
  const sub = pathname.includes('/publications/')
    ? 'Publication'
    : pathname.endsWith('/setup')
      ? 'Set up Notion'
      : pathname === '/account'
        ? 'Your account'
        : null;
  return (
    <h1 className="text-[28px] leading-tight font-extrabold tracking-[-0.025em] sm:text-[34px]">
      {sub ?? match?.label ?? fallback}
    </h1>
  );
}
