import Link from 'next/link';
import type { ReactNode } from 'react';
import { Wordmark } from '@/components/site';
import { StatusLabel, type BoardStatus } from '@/components/status';

const ROWS: { time: string; post: string; platform: string; status: BoardStatus }[] = [
  {
    time: '08:00',
    post: 'How we write in our brand voice',
    platform: 'LinkedIn',
    status: 'published',
  },
  { time: '09:00', post: 'Three lessons from 100 posts', platform: 'X', status: 'scheduled' },
  {
    time: '11:30',
    post: 'We’re hiring: a support lead',
    platform: 'Instagram',
    status: 'scheduled',
  },
];

/** Split screen for signed-out pages: a small departures board on the left, the form on the right. */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site grid min-h-screen bg-white lg:grid-cols-[1.05fr_1fr]">
      <aside className="on-navy hidden flex-col bg-navy p-12 text-white lg:flex">
        <Link href="/" aria-label="Postelyo home" className="self-start">
          <Wordmark onNavy />
        </Link>
        <div className="mt-auto">
          <p className="text-5xl leading-[1] font-extrabold tracking-[-0.03em]">
            Plan in Notion.
            <br />
            Departs <span className="bg-signal px-1.5 text-navy">on time</span>,
            <br />
            exactly once.
          </p>
          <div className="mt-10 border-t-2 border-signal" aria-hidden="true">
            {ROWS.map((r) => (
              <div
                key={r.time}
                className="grid grid-cols-[64px_1fr_auto] items-baseline gap-4 border-b border-navy-rule py-3"
              >
                <span className="tnum font-narrow text-xl font-semibold text-signal">{r.time}</span>
                <span className="min-w-0">
                  <span className="block truncate font-narrow text-lg font-semibold">{r.post}</span>
                  <span className="block text-sm text-board-muted">{r.platform}</span>
                </span>
                <StatusLabel status={r.status} surface="board" className="text-sm" />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 text-sm text-board-muted">
          Credentials stay encrypted on our side. Nothing secret ever touches Notion.
        </p>
      </aside>
      <div className="flex flex-col justify-center px-5 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" aria-label="Postelyo home" className="mb-10 flex w-fit lg:hidden">
            <Wordmark />
          </Link>
          {children}
        </div>
        <div className="mx-auto mt-12 flex w-full max-w-md gap-5 text-sm text-ink-2">
          <Link href="/privacy" className="underline-offset-4 hover:text-navy hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="underline-offset-4 hover:text-navy hover:underline">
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
    <h1 className="text-[34px] leading-[1.05] font-extrabold tracking-[-0.025em] sm:text-4xl">
      {children}
    </h1>
  );
}
