'use client';

import { useEffect, useState } from 'react';
import { StatusLabel, type BoardStatus } from '@/components/status';

/*
 * Homepage hero board (docs/visual-design.md §4). Demo content, labelled as such. The one authored
 * moment: the clock turns 08:30 and the publishing row flips to Published, once. With reduced
 * motion the end state is shown straight away.
 */

interface Row {
  time: string;
  post: string;
  note?: string;
  platform: string;
  notion: string;
  status: BoardStatus;
}

const ROWS: Row[] = [
  {
    time: '08:00',
    post: 'How we write in our brand voice',
    platform: 'LinkedIn',
    notion: 'Scheduled',
    status: 'published',
  },
  {
    time: '08:30',
    post: 'Our Q4 roadmap, in one page',
    platform: 'LinkedIn Page',
    notion: 'Scheduled',
    status: 'publishing',
  },
  {
    time: '09:00',
    post: 'Three lessons from 100 posts',
    platform: 'X',
    notion: 'Scheduled',
    status: 'scheduled',
  },
  {
    time: '11:30',
    post: 'We’re hiring: a support lead',
    platform: 'Instagram',
    notion: 'Scheduled',
    status: 'scheduled',
  },
  {
    time: '13:00',
    post: 'Holiday opening hours',
    note: 'Outcome unclear. A person checks it; nothing is posted twice.',
    platform: 'Facebook Page',
    notion: 'Scheduled',
    status: 'needs_review',
  },
];

const FLIP_ROW = 1;

export function DeparturesBoard() {
  const [departed, setDeparted] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDeparted(true);
      return;
    }
    const t = window.setTimeout(() => {
      setAnimate(true);
      setDeparted(true);
    }, 2200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="on-navy bg-navy text-white">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-signal px-4 py-4 sm:px-7">
        <div className="flex items-baseline gap-4">
          <p className="font-narrow text-[28px] leading-none font-bold tracking-[0.04em] sm:text-[32px]">
            DEPARTURES
          </p>
          <p className="hidden text-sm text-board-muted sm:block">Notion · Content calendar</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="border border-board-muted px-2 py-0.5 font-narrow text-xs font-semibold tracking-[0.12em] text-board-muted uppercase">
            Demo
          </span>
          <p className="tnum font-narrow text-[28px] leading-none font-bold text-signal sm:text-[32px]">
            <span key={departed ? 'b' : 'a'} className={animate ? 'board-flip' : undefined}>
              {departed ? '08:30' : '08:29'}
            </span>
          </p>
        </div>
      </div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          Demo departures board: five posts from a Notion content calendar with their Postelyo
          status.
        </caption>
        <thead className="max-md:sr-only">
          <tr className="text-xs tracking-[0.12em] text-board-muted uppercase">
            <th scope="col" className="w-[110px] py-3 pl-7 font-semibold">
              Time
            </th>
            <th scope="col" className="py-3 font-semibold">
              Post
            </th>
            <th scope="col" className="w-[170px] py-3 font-semibold">
              Platform
            </th>
            <th scope="col" className="hidden w-[140px] py-3 font-semibold lg:table-cell">
              Notion status
            </th>
            <th scope="col" className="w-[230px] py-3 pr-7 font-semibold">
              Postelyo status
            </th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r, i) => {
            const status: BoardStatus = i === FLIP_ROW && departed ? 'published' : r.status;
            return (
              <tr
                key={r.time}
                className="border-t border-navy-rule odd:bg-navy-2 max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-x-4 max-md:gap-y-1 max-md:px-4 max-md:py-3"
              >
                <td className="tnum py-3.5 pl-7 align-top font-narrow text-2xl leading-7 font-semibold text-signal max-md:row-span-2 max-md:p-0 max-md:text-[22px]">
                  {r.time}
                </td>
                <td className="py-3.5 pr-6 align-top font-narrow text-[22px] leading-7 font-semibold max-md:col-start-2 max-md:p-0 max-md:text-lg max-md:leading-6">
                  {r.post}
                  {r.note && (
                    <span className="mt-1 block font-display text-sm leading-5 font-normal text-board-muted">
                      {r.note}
                    </span>
                  )}
                </td>
                <td className="py-3.5 align-top text-[17px] leading-7 text-[#d6e0ee] max-md:col-start-2 max-md:p-0 max-md:text-sm max-md:leading-5">
                  {r.platform}
                </td>
                <td className="hidden py-3.5 align-top text-[17px] leading-7 text-[#d6e0ee] lg:table-cell">
                  {r.notion}
                </td>
                <td className="py-3.5 pr-7 align-top text-base leading-7 max-md:col-start-2 max-md:p-0 max-md:pt-1">
                  <span
                    key={status}
                    className={i === FLIP_ROW && animate ? 'board-flip' : undefined}
                  >
                    <StatusLabel status={status} surface="board" />
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {/* Row 2's change is the only motion; announce it once for screen readers. */}
      <p className="sr-only" aria-live="polite">
        {departed ? 'Our Q4 roadmap, in one page: published on LinkedIn Page at 08:30.' : ''}
      </p>
    </div>
  );
}
