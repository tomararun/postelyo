import Link from 'next/link';
import type { ReactNode } from 'react';
import { requestMagicLink } from '@/app/actions';

/*
 * Public-site chrome in the station board world (docs/visual-design.md). Every public page wraps
 * its content in `.site`, which switches the type to Archivo and the focus ring to navy.
 */

/** Wordmark: a navy station-sign plate with a yellow bar, then the name. */
export function Wordmark({ onNavy = false }: { onNavy?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`relative inline-flex h-8 w-8 items-center justify-center font-narrow text-[19px] font-bold ${
          onNavy ? 'bg-signal text-navy' : 'bg-navy text-white'
        }`}
      >
        P
        <span
          className={`absolute inset-x-1.5 bottom-1 h-[3px] ${onNavy ? 'bg-navy' : 'bg-signal'}`}
        />
      </span>
      <span
        className={`text-[19px] font-extrabold tracking-[-0.01em] ${onNavy ? 'text-white' : 'text-navy'}`}
      >
        Postelyo
      </span>
    </span>
  );
}

const NAV: [string, string][] = [
  ['How it works', '/#how-it-works'],
  ['Platforms', '/#platforms'],
  ['Pricing', '/pricing'],
  ['FAQ', '/#faq'],
];

/** Header for the public pages; the right side adapts to the visitor's session. */
export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-12">
        <Link href="/" aria-label="Postelyo home">
          <Wordmark />
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-8 text-[15px] font-medium md:flex"
        >
          {NAV.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-ink-2 underline-offset-[6px] hover:text-navy hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          {signedIn ? (
            <CtaLink href="/workspaces">Open dashboard</CtaLink>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="hidden px-2 py-2 text-[15px] font-semibold text-navy underline-offset-[6px] hover:underline sm:inline-flex"
              >
                Sign in
              </Link>
              <CtaLink href="/sign-up">Start free</CtaLink>
            </>
          )}
          <details className="group relative md:hidden">
            <summary
              aria-label="Menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border border-rule text-navy [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                <path
                  className="group-open:hidden"
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  className="hidden group-open:block"
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </summary>
            <nav
              aria-label="Main"
              className="absolute top-12 right-0 w-56 border border-navy bg-white py-2 shadow-[0_12px_28px_-10px_rgb(13_34_64/0.35)]"
            >
              {[...NAV, ...(signedIn ? [] : [['Sign in', '/sign-in'] as [string, string]])].map(
                ([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="block px-4 py-3 text-[15px] font-semibold text-navy hover:bg-ground"
                  >
                    {label}
                  </Link>
                ),
              )}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function CtaLink({
  href,
  children,
  size = 'md',
  variant = 'primary',
}: {
  href: string;
  children: ReactNode;
  size?: 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'light';
}) {
  const sizes = { md: 'h-10 px-4 text-[15px]', lg: 'h-13 px-6 text-base' }[size];
  const variants = {
    primary: 'bg-navy text-white hover:bg-[#1a3561]',
    secondary: 'border-[1.5px] border-navy bg-white text-navy hover:bg-ground',
    light: 'bg-signal text-navy hover:bg-[#ffd633]',
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-colors active:translate-y-px ${sizes} ${variants}`}
    >
      {children}
    </Link>
  );
}

/**
 * Email field + Start free, posting straight to the magic-link sign-up (same action and fields
 * as the sign-up page). `onNavy` uses the yellow button on the board colour.
 */
export function SignupForm({
  onNavy = false,
  id = 'signup-email',
}: {
  onNavy?: boolean;
  id?: string;
}) {
  return (
    <form action={requestMagicLink} className="w-full max-w-xl">
      <label
        htmlFor={id}
        className={`mb-2 block text-sm font-semibold ${onNavy ? 'text-board-muted' : 'text-ink-2'}`}
      >
        Work email
      </label>
      <div className={`flex flex-col gap-2 sm:flex-row sm:gap-0 ${onNavy ? '' : ''}`}>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={`h-13 w-full min-w-0 border-[1.5px] sm:flex-1 px-4 text-base text-navy placeholder:text-[#5a6a80] focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 ${
            onNavy
              ? 'border-white bg-white focus-visible:outline-signal'
              : 'border-navy bg-white focus-visible:outline-navy'
          }`}
        />
        <input type="hidden" name="next" value="/welcome" />
        <input type="hidden" name="from" value="sign-up" />
        <button
          type="submit"
          className={`h-13 px-6 text-base font-semibold whitespace-nowrap transition-colors active:translate-y-px ${
            onNavy
              ? 'bg-signal text-navy hover:bg-[#ffd633]'
              : 'bg-navy text-white hover:bg-[#1a3561]'
          }`}
        >
          Start free
        </button>
      </div>
      <p className={`mt-2.5 text-sm ${onNavy ? 'text-board-muted' : 'text-ink-2'}`}>
        Free plan, no card needed. We email you a one-time sign-in link.
      </p>
    </form>
  );
}

/** Inline message on public pages (sign-in, sign-up, legal). Text first, colour second. */
export function SiteNotice({
  kind = 'info',
  children,
}: {
  kind?: 'info' | 'error' | 'success';
  children: ReactNode;
}) {
  const tone = {
    info: 'border-rule bg-ground text-navy',
    error: 'border-alarm bg-[#fdf0ee] text-[#7d1a12]',
    success: 'border-go bg-[#edf7f0] text-[#14552a]',
  }[kind];
  const word = { info: 'Note', error: 'Problem', success: 'Done' }[kind];
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`border-[1.5px] px-4 py-3 text-sm leading-6 ${tone}`}
    >
      <span className="mr-2 font-narrow text-xs font-bold tracking-[0.12em] uppercase">{word}</span>
      {children}
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getUTCFullYear();
  return (
    <footer className="on-navy bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:px-12">
        <div>
          <Link href="/" aria-label="Postelyo home">
            <Wordmark onNavy />
          </Link>
          <p className="mt-4 max-w-xs text-[15px] leading-6 text-board-muted">
            Plan your social content in Notion. Postelyo publishes it on time, exactly once, and
            writes the result back to the page.
          </p>
        </div>
        <FooterCol
          title="Product"
          links={[
            ['How it works', '/#how-it-works'],
            ['Platforms', '/#platforms'],
            ['Pricing', '/pricing'],
            ['FAQ', '/#faq'],
          ]}
        />
        <FooterCol
          title="Account"
          links={[
            ['Start free', '/sign-up'],
            ['Sign in', '/sign-in'],
            ['Dashboard', '/workspaces'],
          ]}
        />
        <FooterCol
          title="Legal"
          links={[
            ['Privacy', '/privacy'],
            ['Terms', '/terms'],
          ]}
        />
      </div>
      <div className="border-t border-navy-rule">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-5 text-board-muted sm:px-6 lg:px-12">
          © {year} Postelyo. Notion, LinkedIn, X, Facebook and Instagram are trademarks of their
          respective owners.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="font-narrow text-xs font-bold tracking-[0.14em] text-signal uppercase">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5 text-[15px]">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="text-white underline-offset-4 hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
