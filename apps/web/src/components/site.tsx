import Link from 'next/link';
import type { ReactNode } from 'react';
import { requestMagicLink } from '@/app/actions';
import { BrandMark } from '@/components/brand-icons';

/*
 * Public-site chrome, revision 2 (docs/visual-design.md R2): the modern SaaS look. Every public
 * page wraps its content in `.site`, which sets Geist and the indigo focus ring.
 */

export function Wordmark({ dark = false, size = 30 }: { dark?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark size={size} />
      <span
        className={`text-[18px] font-semibold tracking-[-0.02em] ${dark ? 'text-white' : 'text-ink'}`}
      >
        Postelyo
      </span>
    </span>
  );
}

const NAV: [string, string][] = [
  ['Product', '/#product'],
  ['How it works', '/#how-it-works'],
  ['Pricing', '/pricing'],
  ['FAQ', '/#faq'],
];

/** Sticky header. `dark` sits on the ink hero; `light` on paper pages. */
export function SiteHeader({ signedIn, dark = false }: { signedIn: boolean; dark?: boolean }) {
  const shell = dark
    ? 'on-dark border-white/10 bg-ink/70 text-white supports-[backdrop-filter]:bg-ink/55'
    : 'border-line/80 bg-white/80 text-ink supports-[backdrop-filter]:bg-white/65';
  const link = dark ? 'text-mist hover:text-white' : 'text-ink-soft hover:text-ink';
  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-xl ${shell}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="Postelyo home" className="rounded-lg">
          <Wordmark dark={dark} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${link}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {signedIn ? (
            <CtaLink href="/workspaces" variant={dark ? 'light' : 'primary'}>
              Open dashboard
            </CtaLink>
          ) : (
            <>
              <Link
                href="/sign-in"
                className={`hidden rounded-full px-3.5 py-2 text-sm font-medium transition-colors sm:inline-flex ${link}`}
              >
                Sign in
              </Link>
              <CtaLink href="/sign-up" variant={dark ? 'light' : 'primary'}>
                Start free
              </CtaLink>
            </>
          )}
          <details className="group relative md:hidden">
            <summary
              aria-label="Menu"
              className={`flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full [&::-webkit-details-marker]:hidden ${
                dark ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-ink/5'
              }`}
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                <path
                  className="group-open:hidden"
                  d="M3.5 6.5h13M3.5 10h13M3.5 13.5h13"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  className="hidden group-open:block"
                  d="M5.5 5.5l9 9M14.5 5.5l-9 9"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <nav
              aria-label="Main"
              className="absolute top-12 right-0 w-60 rounded-2xl border border-line bg-white p-2 text-ink shadow-lift"
            >
              {[...NAV, ...(signedIn ? [] : [['Sign in', '/sign-in'] as [string, string]])].map(
                ([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="block rounded-xl px-3.5 py-3 text-[15px] font-medium hover:bg-paper"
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
  variant?: 'primary' | 'secondary' | 'light' | 'ghost-dark';
}) {
  const sizes = { md: 'h-10 px-4.5 text-sm', lg: 'h-12 px-6 text-[15px]' }[size];
  const variants = {
    primary: 'bg-brand text-white shadow-[0_8px_20px_-8px_rgb(79_70_229/0.7)] hover:bg-brand-deep',
    secondary: 'bg-white text-ink ring-1 ring-line shadow-soft hover:ring-[#cfd3e3]',
    light: 'bg-white text-ink shadow-[0_8px_24px_-10px_rgb(0_0_0/0.5)] hover:bg-[#eef0ff]',
    'ghost-dark': 'text-white ring-1 ring-white/20 hover:bg-white/10',
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all hover:-translate-y-px active:translate-y-0 ${sizes} ${variants}`}
    >
      {children}
    </Link>
  );
}

/**
 * Email field + Start free, posting straight to the magic-link sign-up (same action and fields
 * as the sign-up page).
 */
export function SignupForm({
  dark = false,
  id = 'signup-email',
  center = false,
}: {
  dark?: boolean;
  id?: string;
  center?: boolean;
}) {
  return (
    <form action={requestMagicLink} className={`w-full max-w-md ${center ? 'mx-auto' : ''}`}>
      <label htmlFor={id} className="sr-only">
        Work email
      </label>
      <div
        className={`flex flex-col gap-2 rounded-2xl p-1.5 sm:flex-row sm:gap-1 sm:rounded-full ${
          dark
            ? 'bg-white/8 ring-1 ring-white/15 backdrop-blur'
            : 'bg-white shadow-soft ring-1 ring-line'
        }`}
      >
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Work email"
          className={`h-11 min-w-0 rounded-xl bg-transparent px-4 text-[15px] focus:outline-none sm:flex-1 sm:rounded-full ${
            dark ? 'text-white placeholder:text-[#a3abc6]' : 'text-ink placeholder:text-ink-faint'
          }`}
        />
        <input type="hidden" name="next" value="/welcome" />
        <input type="hidden" name="from" value="sign-up" />
        <button
          type="submit"
          className="h-11 rounded-xl bg-brand px-5 text-[15px] font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_-8px_rgb(79_70_229/0.8)] transition-colors hover:bg-brand-deep sm:rounded-full"
        >
          Start free
        </button>
      </div>
      <p
        className={`mt-3 text-[13px] ${center ? 'text-center' : ''} ${dark ? 'text-[#a3abc6]' : 'text-ink-faint'}`}
      >
        Free plan, no card needed. We email you a one-time sign-in link.
      </p>
    </form>
  );
}

/** Inline message on public pages (sign-in, sign-up, legal). */
export function SiteNotice({
  kind = 'info',
  children,
}: {
  kind?: 'info' | 'error' | 'success';
  children: ReactNode;
}) {
  const tone = {
    info: 'bg-brand-soft text-[#2e2a8f] ring-[#dcdfff]',
    error: 'bg-bad-soft text-[#7f1d16] ring-[#f6d3cf]',
    success: 'bg-ok-soft text-[#14532d] ring-[#cdebd9]',
  }[kind];
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`rounded-xl px-4 py-3 text-sm leading-6 ring-1 ring-inset ${tone}`}
    >
      {children}
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getUTCFullYear();
  return (
    <footer className="on-dark relative bg-ink text-white">
      <div aria-hidden="true" className="brand-gradient absolute inset-x-0 top-0 h-px opacity-70" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="Postelyo home" className="inline-flex rounded-lg">
            <Wordmark dark />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-mist">
            Plan your social content in Notion. Postelyo publishes it on time, exactly once, and
            writes the result back to the page.
          </p>
        </div>
        <FooterCol
          title="Product"
          links={[
            ['Product', '/#product'],
            ['How it works', '/#how-it-works'],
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
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs leading-5 text-[#8b93b0] sm:px-6">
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
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-mist transition-colors hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
