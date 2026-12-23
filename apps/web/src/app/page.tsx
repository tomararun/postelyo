import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DeparturesBoard } from '@/components/departures-board';
import { PlanCards } from '@/components/plan-cards';
import { CtaLink, SignupForm, SiteFooter, SiteHeader } from '@/components/site';
import { StatusLabel } from '@/components/status';
import { getMe } from '@/lib/api';
import { loadPlans } from '@/lib/plans';

export const metadata: Metadata = {
  title: { absolute: 'Postelyo · Plan in Notion, publish everywhere' },
  description:
    'Schedule LinkedIn, X, Facebook and Instagram posts straight from your Notion database. Exactly-once publishing, results written back to Notion, approvals and AI drafts.',
  alternates: { canonical: '/' },
};

const STOPS: { title: string; body: string; card: [string, ReactNode][] }[] = [
  {
    title: 'Set the page to Scheduled',
    body: 'Write in your Notion content database as you do today. Pick the platforms and a date, then flip Status to Scheduled.',
    card: [
      ['Status', 'Scheduled'],
      ['Platforms', 'LinkedIn, X'],
      ['Publish Date', 'Tue 14 Jan, 09:00'],
    ],
  },
  {
    title: 'Postelyo publishes it once',
    body: 'At the scheduled time the post goes out to every platform you picked, with its own text per platform if you wrote one.',
    card: [
      ['LinkedIn', <StatusLabel key="li" status="published" />],
      ['X', <StatusLabel key="x" status="published" />],
      ['Published At', '09:00'],
    ],
  },
  {
    title: 'The result lands on the page',
    body: 'Postelyo Status, the live links and, later, impressions and clicks are written back to the same Notion page.',
    card: [
      ['Postelyo Status', <StatusLabel key="ps" status="published" />],
      ['Published URLs', 'linkedin.com/…, x.com/…'],
      ['Impressions', '1,284'],
    ],
  },
];

const OUTAGE: {
  time: string;
  event: string;
  status?: 'scheduled' | 'publishing' | 'published_late';
}[] = [
  { time: '08:55', event: 'Worker stops responding. An operational alert goes out.' },
  {
    time: '09:00',
    event: 'Scheduled time passes. The post waits; nothing is lost.',
    status: 'scheduled',
  },
  { time: '09:40', event: 'Worker is back and finds the overdue post.', status: 'publishing' },
  { time: '09:41', event: 'Published once, with the delay recorded.', status: 'published_late' },
];

const PLATFORMS: [string, string, string][] = [
  ['LinkedIn', 'Personal profiles', 'LinkedIn Text'],
  ['LinkedIn Pages', 'Company Pages you administer', 'LinkedIn Text'],
  ['X', 'Posts from your account', 'X Text'],
  ['Facebook Pages', 'Pages you manage', 'Facebook Text'],
  ['Instagram', 'Business accounts, with an image', 'Instagram Caption'],
];

const ALSO: [string, string][] = [
  [
    'Campaigns and series',
    'Group posts into campaigns, repeat evergreen content on a schedule, add a first comment and UTM-tagged short links.',
  ],
  [
    'Approvals',
    'Optionally require a reviewer. They approve the exact text they see in Notion; a later edit needs a new approval.',
  ],
  [
    'Results back in Notion',
    'Impressions, reactions and clicks on each page, weekly rollups, best-time suggestions and a Monday report.',
  ],
  [
    'AI that drafts, you decide',
    'Turn ideas into drafts and posts into platform variants in your brand voice. Nothing is scheduled without a person.',
  ],
  [
    'API and webhooks',
    'Team plans and above get a public API, signed webhooks and an audit export, documented with OpenAPI.',
  ],
  [
    'Security',
    'Tokens are encrypted and never reach Notion, logs or the browser. Workspaces are isolated in the database; Enterprise adds SSO and its own keys.',
  ],
];

const FAQ: { q: string; a: string }[] = [
  {
    q: 'Do I need to change how my team works in Notion?',
    a: 'No. Postelyo adds a few properties to a content database (status, platforms, publish date) and reads the page body as the post. Everything else stays yours.',
  },
  {
    q: 'Which platforms are supported?',
    a: 'LinkedIn (profiles and company Pages), X, Facebook Pages and Instagram business accounts. Each post can carry its own text per platform.',
  },
  {
    q: 'What happens if a platform is down at the scheduled time?',
    a: 'Postelyo retries with backoff and, when the outcome is unclear, checks the platform before trying again, so a post is never published twice. Notion shows the status the whole time.',
  },
  {
    q: 'Is my data safe?',
    a: 'Social and Notion tokens are encrypted at rest and never written to Notion, logs or the browser. Every workspace is isolated at the database level, and enterprise workspaces can have their own encryption key.',
  },
  {
    q: 'Can I try it for free?',
    a: 'Yes. The Free plan includes one social account and ten posts a month, no card needed. Upgrade from the dashboard when you need more.',
  },
  {
    q: 'Does it work with Zapier, Make or my own tools?',
    a: 'Team plans and above include a public API, signed webhooks and an audit export, documented with an OpenAPI specification.',
  },
];

export default async function HomePage() {
  const [me, plans] = await Promise.all([getMe(), loadPlans()]);
  const signedIn = me !== null;

  return (
    <div className="site bg-ground">
      <SiteHeader signedIn={signedIn} />

      <main>
        {/* First viewport: the promise, the action, and the board. */}
        <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-12 lg:pt-12 lg:pb-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,500px)] lg:items-end lg:gap-14">
            <h1 className="text-[44px] leading-[0.98] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[68px] xl:text-[76px]">
              Plan in Notion.
              <br />
              <span className="whitespace-nowrap">
                Departs <span className="bg-signal px-2">on time</span>,
              </span>
              <br />
              exactly once.
            </h1>
            <div className="pb-1">
              <p className="mb-6 text-lg leading-7 text-ink-2">
                Set a Notion page to <strong className="text-navy">Scheduled</strong>. Postelyo
                publishes it to LinkedIn, X, Facebook and Instagram, never twice, and writes the
                live link back to the page.
              </p>
              {signedIn ? (
                <CtaLink href="/workspaces" size="lg">
                  Open dashboard
                </CtaLink>
              ) : (
                <SignupForm />
              )}
            </div>
          </div>
          <div className="mt-10 lg:mt-12">
            <DeparturesBoard />
          </div>
        </section>

        {/* How it works: one post's journey, three stops on a line. */}
        <section id="how-it-works" className="scroll-mt-20 border-t border-rule bg-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-12 lg:py-28">
            <h2 className="max-w-3xl text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              From a Notion page to a live post, and back.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-7 text-ink-2">
              Your writers never leave Notion. Postelyo works behind the database and keeps every
              page up to date.
            </p>
            <ol className="relative mt-14 grid gap-12 lg:grid-cols-3 lg:gap-8">
              <span
                aria-hidden="true"
                className="absolute top-[11px] bottom-0 left-[11px] w-[3px] bg-navy lg:top-[11px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-[3px] lg:w-auto"
              />
              {STOPS.map((s, i) => (
                <li key={s.title} className="relative pl-12 lg:pt-12 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 h-[25px] w-[25px] border-[3px] border-navy ${
                      i === STOPS.length - 1 ? 'bg-signal' : 'bg-white'
                    }`}
                  />
                  <h3 className="text-2xl font-bold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-base leading-7 text-ink-2">{s.body}</p>
                  <dl className="mt-6 max-w-sm border-[1.5px] border-navy bg-white text-sm">
                    {s.card.map(([k, v]) => (
                      <div
                        key={k}
                        className="grid grid-cols-[130px_1fr] border-b border-rule last:border-b-0"
                      >
                        <dt className="bg-ground px-3 py-2.5 font-narrow font-semibold tracking-[0.02em] text-ink-2">
                          {k}
                        </dt>
                        <dd className="px-3 py-2.5 font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-ink-2">Example values.</p>
          </div>
        </section>

        {/* The exactly-once guarantee, shown as what happens during an outage. */}
        <section className="border-t border-rule">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-12 lg:py-28">
            <div>
              <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
                An outage delays a post. It never doubles it.
              </h2>
              <ul className="mt-8 space-y-5 text-base leading-7 text-ink-2">
                <li>
                  <strong className="text-navy">Retries on its own.</strong> Temporary platform
                  errors are retried up to five times over about thirty minutes.
                </li>
                <li>
                  <strong className="text-navy">Stops when unsure.</strong> If a platform&apos;s
                  answer is unclear, the post moves to <em className="not-italic">Needs review</em>{' '}
                  for a person to resolve. It is never re-posted on a guess.
                </li>
                <li>
                  <strong className="text-navy">Tells you why.</strong> Every failure lands in
                  Notion with a reason, and every step is kept in an audit log.
                </li>
              </ul>
            </div>
            <div>
              <div className="border-[1.5px] border-navy bg-white">
                <p className="border-b border-rule px-5 py-3 font-narrow text-sm font-semibold tracking-[0.06em] text-ink-2 uppercase">
                  Post scheduled for 09:00 · example
                </p>
                <ol>
                  {OUTAGE.map((o) => (
                    <li
                      key={o.time}
                      className="grid grid-cols-[64px_1fr] gap-x-4 gap-y-1 border-b border-rule px-5 py-4 last:border-b-0 sm:grid-cols-[72px_1fr_auto]"
                    >
                      <span className="tnum font-narrow text-xl font-bold">{o.time}</span>
                      <span className="text-[15px] leading-6 text-ink-2">{o.event}</span>
                      <span className="col-start-2 sm:col-start-3">
                        {o.status && <StatusLabel status={o.status} className="text-sm" />}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-4 border-[1.5px] border-navy bg-navy px-5 py-4 text-white">
                <p className="font-narrow text-xs font-semibold tracking-[0.12em] text-board-muted uppercase">
                  Postelyo Note, in Notion
                </p>
                <p className="mt-1.5 text-[17px]">Scheduled 09:00, published 09:41 (41 min late)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Platforms: the same board, read as destinations. */}
        <section id="platforms" className="on-navy scroll-mt-20 bg-navy text-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-12 lg:py-28">
            <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,440px)] lg:items-end lg:gap-16">
              <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
                Five destinations, one Notion page.
              </h2>
              <p className="text-lg leading-7 text-board-muted">
                Each platform can carry its own text from its own Notion property. When it&apos;s
                empty, the page body is used.
              </p>
            </div>
            <table className="mt-12 w-full border-collapse text-left">
              <caption className="sr-only">
                Supported platforms and their Notion text property
              </caption>
              <thead className="max-sm:sr-only">
                <tr className="border-b-2 border-signal text-xs tracking-[0.12em] text-board-muted uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Destination
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Publishes to
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Own text from
                  </th>
                </tr>
              </thead>
              <tbody>
                {PLATFORMS.map(([name, to, prop]) => (
                  <tr
                    key={name}
                    className="border-b border-navy-rule odd:bg-navy-2 max-sm:grid max-sm:gap-1.5 max-sm:px-1 max-sm:py-4"
                  >
                    <th
                      scope="row"
                      className="py-5 pr-4 pl-1 font-narrow text-[30px] leading-9 font-bold max-sm:p-0 max-sm:text-[26px]"
                    >
                      {name}
                    </th>
                    <td className="py-5 pr-4 text-[17px] text-[#d6e0ee] max-sm:p-0">{to}</td>
                    <td className="py-5 pr-1 max-sm:p-0">
                      <span className="mr-2 text-sm text-board-muted sm:hidden">Own text from</span>
                      <code className="inline-block bg-signal px-2.5 py-1 font-narrow text-base font-bold text-navy">
                        {prop}
                      </code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Everything else: a full-width heading over a three-column timetable of features. */}
        <section id="features" className="scroll-mt-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-12 lg:py-28">
            <h2 className="max-w-3xl text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              Also on board.
            </h2>
            {/* [display:grid], not `grid`: the dashboard's `main dl.grid` stat-tile rule must not apply. */}
            <dl className="mt-12 gap-x-10 [display:grid] sm:grid-cols-2 lg:grid-cols-3">
              {ALSO.map(([k, v]) => (
                <div key={k} className="border-t-[3px] border-navy pt-5 pb-10">
                  <dt className="text-xl font-bold tracking-[-0.01em]">{k}</dt>
                  <dd className="mt-2.5 max-w-[42ch] text-base leading-7 text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 border-t border-rule bg-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-12 lg:py-28">
            <h2 className="max-w-3xl text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              Start free. Grow when you need to.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-7 text-ink-2">
              Every plan includes the full Notion workflow, exactly-once publishing and results in
              Notion.
            </p>
            <div className="mt-12">
              <PlanCards plans={plans} signedIn={signedIn} />
            </div>
            <p className="mt-8">
              <a
                href="/pricing"
                className="text-base font-semibold underline decoration-2 underline-offset-4 hover:decoration-signal"
              >
                Compare all plans in detail
              </a>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-rule">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-12 lg:py-28">
            <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl">
              Questions, answered.
            </h2>
            <div className="border-t-2 border-navy">
              {FAQ.map((f) => (
                <details key={f.q} className="group border-b border-rule">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg
                      viewBox="0 0 20 20"
                      className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </summary>
                  <p className="max-w-[68ch] pb-6 text-base leading-7 text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="on-navy border-b border-navy-rule bg-navy text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_minmax(0,520px)] lg:items-end lg:gap-16 lg:px-12 lg:py-24">
            <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              Your next post is already in Notion.
            </h2>
            {signedIn ? (
              <div>
                <CtaLink href="/workspaces" size="lg" variant="light">
                  Open dashboard
                </CtaLink>
              </div>
            ) : (
              <SignupForm onNavy id="signup-email-close" />
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
