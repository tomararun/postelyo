import Link from 'next/link';
import type { ReactNode } from 'react';
import { PlatformIcon, type PlatformId } from '@/components/brand-icons';
import { Wordmark } from '@/components/site';
import { StatusPill, type PillStatus } from '@/components/status-pill';

const POSTS: { title: string; when: string; platform: PlatformId; status: PillStatus }[] = [
  {
    title: 'How we write in our brand voice',
    when: 'Mon 08:00',
    platform: 'linkedin',
    status: 'published',
  },
  { title: 'Three lessons from 100 posts', when: 'Tue 09:00', platform: 'x', status: 'scheduled' },
  {
    title: 'Behind the scenes: launch week',
    when: 'Wed 12:30',
    platform: 'instagram',
    status: 'scheduled',
  },
];

/** Split screen for signed-out pages: a product preview on the left, the form on the right. */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site grid min-h-screen bg-white lg:grid-cols-[1.05fr_1fr]">
      <aside className="on-dark relative hidden flex-col overflow-hidden bg-ink p-12 text-white lg:flex">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0">
          <span className="-top-24 -left-20 h-96 w-96 bg-[#4f46e5]" />
          <span className="top-1/3 -right-24 h-80 w-80 bg-[#8b5cf6]" />
          <span className="top-[12%] left-1/3 h-56 w-56 bg-[#a78bfa] opacity-30" />
        </div>
        <Link href="/" aria-label="Postelyo home" className="relative self-start rounded-lg">
          <Wordmark dark />
        </Link>
        <div className="relative mt-auto">
          <p className="text-[44px] leading-[1.05] font-semibold tracking-[-0.04em]">
            Plan in Notion.
            <br />
            <span className="brand-gradient-text">Publish everywhere.</span>
          </p>
          <div
            className="mt-10 space-y-2.5 rounded-3xl bg-white/[0.06] p-3 ring-1 ring-white/12 backdrop-blur-sm"
            aria-hidden="true"
          >
            {POSTS.map((p) => (
              <div
                key={p.title}
                className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-lift"
              >
                <PlatformIcon id={p.platform} size={24} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{p.title}</span>
                  <span className="block font-mono text-[11px] text-ink-faint">{p.when}</span>
                </span>
                <StatusPill status={p.status} />
              </div>
            ))}
            <p className="pt-1 text-center text-[11px] font-medium tracking-wide text-[#a3abc6]">
              Demo content
            </p>
          </div>
        </div>
        <p className="relative mt-10 text-sm text-mist">
          Credentials stay encrypted on our side. Nothing secret ever touches Notion.
        </p>
      </aside>
      <div className="flex flex-col justify-center px-5 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            aria-label="Postelyo home"
            className="mb-10 flex w-fit rounded-lg lg:hidden"
          >
            <Wordmark />
          </Link>
          {children}
        </div>
        <div className="mx-auto mt-12 flex w-full max-w-md gap-5 text-sm text-ink-faint">
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Page heading used inside AuthLayout. */
export function AuthTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-4xl">
      {children}
    </h1>
  );
}
