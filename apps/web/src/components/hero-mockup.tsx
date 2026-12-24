'use client';

import { useEffect, useState } from 'react';
import { BrandMark, PlatformIcon, type PlatformId } from '@/components/brand-icons';
import { StatusPill, type PillStatus } from '@/components/status-pill';

/*
 * Homepage hero product mockup (revision 2). Demo content, labelled. One authored moment: the
 * Q4 roadmap post flips from Publishing to Published in Notion and in its LinkedIn preview, once.
 * With reduced motion the end state is shown straight away.
 */

interface Row {
  title: string;
  status: PillStatus;
  postelyo: PillStatus | null;
  date: string;
  platforms: PlatformId[];
}

const ROWS: Row[] = [
  {
    title: 'How we write in our brand voice',
    status: 'scheduled',
    postelyo: 'published',
    date: 'Mon 08:00',
    platforms: ['linkedin', 'x'],
  },
  {
    title: 'Our Q4 roadmap, in one page',
    status: 'scheduled',
    postelyo: 'publishing',
    date: 'Tue 09:00',
    platforms: ['linkedin', 'facebook'],
  },
  {
    title: 'Behind the scenes: launch week',
    status: 'scheduled',
    postelyo: 'scheduled',
    date: 'Wed 12:30',
    platforms: ['instagram'],
  },
  {
    title: 'Three lessons from 100 posts',
    status: 'in_review',
    postelyo: null,
    date: 'Thu 10:00',
    platforms: ['x', 'linkedin'],
  },
];

const FLIP = 1;

/** Neutral company avatar for the demo posts (no initials that could read as a real brand). */
function CompanyAvatar({ size }: { size: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-[#eef0ff] text-brand ring-1 ring-[#dcdfff]"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 20 20"
        className="h-1/2 w-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        aria-hidden="true"
      >
        <path
          d="M4 17V5.5L10 3v14M10 8h6v9M7 7.5v.01M7 10.5v.01M7 13.5v.01M13 11v.01M13 14v.01M2.5 17h15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function HeroMockup() {
  const [done, setDone] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      return;
    }
    const t = window.setTimeout(() => {
      setAnimate(true);
      setDone(true);
    }, 2400);
    return () => window.clearTimeout(t);
  }, []);

  const flipStatus: PillStatus = done ? 'published' : 'publishing';

  return (
    <div className="relative rounded-[28px] border border-white/12 bg-white/[0.04] p-2 shadow-glow backdrop-blur-sm sm:p-3">
      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#151b3a] to-[#10152c] p-3 sm:p-6">
        <div className="grid items-center gap-0 lg:grid-cols-[minmax(0,1.35fr)_auto_minmax(0,1fr)]">
          {/* Notion content database */}
          <div className="rounded-2xl bg-white text-left text-ink shadow-lift">
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
              <PlatformIcon id="notion" size={20} />
              <p className="text-sm font-semibold">Content calendar</p>
              <div className="ml-auto hidden gap-1 text-[11px] font-medium text-ink-faint sm:flex">
                <span className="rounded-md bg-paper px-2 py-0.5 text-ink">Table</span>
                <span className="px-2 py-0.5">Board</span>
                <span className="px-2 py-0.5">Calendar</span>
              </div>
            </div>
            <table className="w-full text-left text-[13px]">
              <caption className="sr-only">
                Demo Notion content calendar: four posts with their status and Postelyo status.
              </caption>
              <thead>
                <tr className="text-[11px] text-ink-faint">
                  <th scope="col" className="px-4 py-2 font-medium">
                    Name
                  </th>
                  <th scope="col" className="hidden px-2 py-2 font-medium sm:table-cell">
                    Status
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Postelyo
                  </th>
                  <th scope="col" className="hidden px-4 py-2 font-medium md:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => {
                  const pill = i === FLIP ? flipStatus : r.postelyo;
                  return (
                    <tr key={r.title} className="border-t border-line/70">
                      <td className="px-4 py-2.5">
                        <span className="block font-medium">{r.title}</span>
                        <span className="mt-1 flex gap-1">
                          {r.platforms.map((p) => (
                            <PlatformIcon key={p} id={p} size={14} />
                          ))}
                        </span>
                      </td>
                      <td className="hidden px-2 py-2.5 sm:table-cell">
                        <StatusPill status={r.status} />
                      </td>
                      <td className="px-2 py-2.5">
                        {pill ? (
                          <span
                            key={pill}
                            className={
                              i === FLIP && animate ? 'pill-in inline-block' : 'inline-block'
                            }
                          >
                            <StatusPill status={pill} />
                          </span>
                        ) : (
                          <span className="text-ink-faint">–</span>
                        )}
                      </td>
                      <td className="hidden px-4 py-2.5 font-mono text-[12px] whitespace-nowrap text-ink-soft md:table-cell">
                        {r.date}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Postelyo in the middle */}
          {/* Postelyo in the middle: a path from the Notion row to the post (row on lg, column below). */}
          <div className="flex flex-col items-center justify-center lg:flex-row" aria-hidden="true">
            <span className="h-6 w-px bg-gradient-to-b from-[#818cf8]/20 to-[#818cf8] lg:h-px lg:w-10 lg:bg-gradient-to-r" />
            <span className="flex items-center gap-2 rounded-full bg-white/10 py-1.5 pr-3.5 pl-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-[0_0_24px_-4px_rgb(129_140_248/0.6)] ring-1 ring-white/20">
              <BrandMark size={22} />
              Exactly once
            </span>
            <span className="relative h-6 w-px bg-gradient-to-b from-[#818cf8] to-[#818cf8]/20 lg:h-px lg:w-10 lg:bg-gradient-to-r">
              {/* One beam travels to the post just before it flips. */}
              <span className="beam-run absolute top-1/2 left-0 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgb(165_180_252/0.9)] lg:block" />
            </span>
          </div>

          {/* Post previews */}
          <div className="space-y-3 text-left">
            <article className="rounded-2xl bg-white p-4 text-ink shadow-lift">
              <header className="flex items-center gap-2.5">
                <CompanyAvatar size={36} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">Your company</span>
                  <span className="block text-[11px] text-ink-faint">
                    LinkedIn Page · Tue 09:00
                  </span>
                </span>
                <PlatformIcon id="linkedin" size={18} />
              </header>
              <p className="mt-3 text-[13px] leading-5 text-ink-soft">
                Our Q4 roadmap, in one page. Three bets, one calendar, zero spreadsheets.
              </p>
              {/* The post's attached document: a one-page roadmap cover, drawn in code. */}
              <div className="mt-3 flex gap-3 overflow-hidden rounded-xl bg-[#f3f4fb] p-3 ring-1 ring-line">
                <div className="flex w-16 shrink-0 flex-col justify-between rounded-lg bg-ink p-2 text-white">
                  <span className="text-[8px] font-semibold tracking-[0.14em] text-[#a5b4fc]">
                    Q4 ROADMAP
                  </span>
                  <span className="text-[13px] leading-tight font-semibold">3 bets</span>
                </div>
                <ol className="min-w-0 flex-1 space-y-1 text-[11px] text-ink-soft">
                  {['One calendar in Notion', 'Every platform, once', 'Results on the page'].map(
                    (t, n) => (
                      <li key={t} className="flex items-center gap-1.5">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[9px] font-semibold text-brand-deep">
                          {n + 1}
                        </span>
                        <span className="truncate">{t}</span>
                      </li>
                    ),
                  )}
                  <li className="pt-0.5 text-[10px] text-ink-faint">yourcompany.com · PDF</li>
                </ol>
              </div>
              <footer className="mt-3 flex items-center justify-between">
                <span
                  key={flipStatus}
                  className={animate ? 'pill-in inline-block' : 'inline-block'}
                >
                  <StatusPill status={flipStatus} />
                </span>
                {done && (
                  <span className="pill-in text-[11px] font-medium text-ok">
                    Link written back to Notion
                  </span>
                )}
              </footer>
            </article>
            <article className="rounded-2xl bg-white p-4 text-ink shadow-lift">
              <header className="flex items-center gap-2.5">
                <CompanyAvatar size={32} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    Your company <span className="font-normal text-ink-faint">@yourcompany</span>
                  </span>
                </span>
                <PlatformIcon id="x" size={18} />
              </header>
              <p className="mt-2.5 text-[13px] leading-5 text-ink-soft">
                How we write in our brand voice: a short thread.
              </p>
              <footer className="mt-3">
                <StatusPill status="published" />
              </footer>
            </article>
          </div>
        </div>
      </div>
      <p className="px-2 pt-2.5 pb-0.5 text-center text-[11px] font-medium tracking-wide text-[#a3abc6]">
        Demo content
      </p>
      {/* Announce the one change for screen readers. */}
      <p className="sr-only" aria-live="polite">
        {done ? 'Our Q4 roadmap, in one page: published on LinkedIn.' : ''}
      </p>
    </div>
  );
}
