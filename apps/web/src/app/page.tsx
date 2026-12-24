import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PlatformIcon, type PlatformId } from '@/components/brand-icons';
import { HeroMockup } from '@/components/hero-mockup';
import { PlanCards } from '@/components/plan-cards';
import { CtaLink, SignupForm, SiteFooter, SiteHeader } from '@/components/site';
import { StatusPill } from '@/components/status-pill';
import { getMe } from '@/lib/api';
import { loadPlans } from '@/lib/plans';

export const metadata: Metadata = {
  title: { absolute: 'Postelyo · Plan in Notion, publish everywhere' },
  description:
    'Schedule LinkedIn, X, Facebook and Instagram posts straight from your Notion database. Exactly-once publishing, results written back to Notion, approvals and AI drafts.',
  alternates: { canonical: '/' },
};

const DESTINATIONS: { id: PlatformId; name: string }[] = [
  { id: 'linkedin', name: 'LinkedIn' },
  { id: 'linkedin', name: 'LinkedIn Pages' },
  { id: 'x', name: 'X' },
  { id: 'facebook', name: 'Facebook Pages' },
  { id: 'instagram', name: 'Instagram' },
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
    <div className="site bg-paper">
      <SiteHeader signedIn={signedIn} dark />

      <main>
        {/* Hero */}
        <section className="on-dark relative -mt-16 overflow-hidden bg-ink pt-16 text-white">
          <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0">
            <span className="top-[-12%] left-[8%] h-[480px] w-[480px] bg-[#4f46e5]" />
            <span className="top-[-6%] right-[6%] h-[420px] w-[420px] bg-[#8b5cf6]" />
            {/* Coral sits low, behind the mockup, and adds light rather than tint. */}
            <span className="bottom-[4%] left-[58%] h-[260px] w-[260px] bg-[#ff8a6a] opacity-30 mix-blend-screen" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
          />
          <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-20 text-center sm:px-6 sm:pt-24 lg:pb-28">
            <h1 className="mx-auto max-w-4xl text-[44px] leading-[1.02] font-semibold tracking-[-0.04em] sm:text-6xl lg:text-[76px]">
              Plan in Notion.
              <br />
              <span className="brand-gradient-text">Publish everywhere.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-mist">
              Set a page to <strong className="font-semibold text-white">Scheduled</strong>.
              Postelyo publishes it to LinkedIn, X, Facebook and Instagram exactly once, and writes
              the live link back to Notion.
            </p>
            <div className="mt-9">
              {signedIn ? (
                <CtaLink href="/workspaces" size="lg" variant="light">
                  Open dashboard
                </CtaLink>
              ) : (
                <SignupForm dark center />
              )}
            </div>
            <div className="mx-auto mt-14 max-w-6xl lg:mt-16">
              <HeroMockup />
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section aria-label="Integrations" className="border-b border-line bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-4 py-8 sm:px-6">
            <span className="flex items-center gap-2 text-sm font-medium text-ink-soft">
              <PlatformIcon id="notion" size={22} />
              Plans in Notion
            </span>
            <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
            <span className="text-sm text-ink-faint">Publishes to</span>
            {DESTINATIONS.map((d) => (
              <span key={d.name} className="flex items-center gap-2 text-sm font-semibold text-ink">
                <PlatformIcon id={d.id} size={22} />
                {d.name}
              </span>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
            <SectionHead
              title="From Notion page to live post in three steps"
              body="Your writers never leave Notion. Postelyo works behind the database and keeps every page up to date."
            />
            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              <Step
                n={1}
                title="Set the page to Scheduled"
                body="Write in your content database as you do today. Pick platforms and a date, then flip Status."
              >
                <div className="space-y-1.5 rounded-xl border border-line bg-white p-3 text-[13px]">
                  <p className="px-1 text-[11px] font-medium text-ink-faint">Status</p>
                  <div className="flex items-center justify-between rounded-lg px-2 py-1.5 text-ink-soft">
                    <StatusPill status="draft" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg px-2 py-1.5 text-ink-soft">
                    <StatusPill status="in_review" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-brand-soft px-2 py-1.5 ring-1 ring-[#dcdfff]">
                    <StatusPill status="scheduled" />
                    <Check className="text-brand" />
                  </div>
                </div>
              </Step>
              <Step
                n={2}
                title="Postelyo publishes it once"
                body="At the scheduled time the post goes to every platform you picked, with its own text per platform."
              >
                <div className="grid grid-cols-2 gap-2">
                  {(['linkedin', 'x', 'facebook', 'instagram'] as const).map((p) => (
                    <div
                      key={p}
                      className="flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2.5"
                    >
                      <PlatformIcon id={p} size={22} />
                      <StatusPill status="published" />
                    </div>
                  ))}
                </div>
              </Step>
              <Step
                n={3}
                title="Results land on the page"
                body="Postelyo Status, live links and, later, impressions and clicks are written back to the same Notion page."
              >
                <dl className="divide-y divide-line rounded-xl border border-line bg-white text-[13px]">
                  <div className="flex items-center justify-between px-3 py-2.5">
                    <dt className="text-ink-faint">Postelyo Status</dt>
                    <dd>
                      <StatusPill status="published" />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2.5">
                    <dt className="text-ink-faint">Published URL</dt>
                    <dd className="font-medium text-brand">linkedin.com/…</dd>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2.5">
                    <dt className="text-ink-faint">Impressions</dt>
                    <dd className="font-mono font-medium">1,284</dd>
                  </div>
                </dl>
              </Step>
            </ol>
            <p className="mt-6 text-center text-xs text-ink-faint">Example values.</p>
          </div>
        </section>

        {/* Product bento */}
        <section id="product" className="scroll-mt-20 border-y border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
            <SectionHead
              title="Everything your content team needs, nothing to babysit"
              body="Campaigns, approvals, analytics and AI drafts, all driven from the Notion database your team already uses."
            />
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              <Tile
                className="lg:col-span-2"
                title="Results back in Notion"
                body="Impressions, reactions and clicks on every page, weekly rollups, best-time suggestions and a Monday report."
              >
                <ChartVisual />
              </Tile>
              <Tile
                title="Approvals that stick"
                body="Optionally require a reviewer. They approve the exact text in Notion; a later edit needs a new approval."
              >
                <ul className="divide-y divide-line rounded-xl border border-line bg-paper text-[13px]">
                  <li className="p-3">
                    <p className="font-medium">Our Q4 roadmap, in one page</p>
                    <p className="mt-2 flex items-center justify-between gap-2 text-xs text-ink-soft">
                      Approved by a reviewer
                      <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-0.5 font-medium text-ok ring-1 ring-[#cdebd9] ring-inset">
                        <Check className="h-3 w-3" /> Approved
                      </span>
                    </p>
                  </li>
                  <li className="p-3">
                    <p className="font-medium">Holiday opening hours</p>
                    <p className="mt-2 flex items-center justify-between gap-2 text-xs text-ink-soft">
                      Edited after approval
                      <span className="inline-flex items-center gap-1 rounded-full bg-warn-soft px-2.5 py-0.5 font-medium text-warn ring-1 ring-[#f4e2bb] ring-inset">
                        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                          <path
                            d="M2 6h2.2M4.9 6h2.2M7.8 6H10"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                        Needs approval
                      </span>
                    </p>
                  </li>
                </ul>
              </Tile>
              <Tile
                title="Campaigns and evergreen series"
                body="Group posts into campaigns, repeat evergreen content on a schedule, add a first comment and UTM-tagged short links."
              >
                <div className="flex flex-wrap gap-2">
                  {['Q4 launch', 'Hiring', 'Evergreen · every 6 weeks', 'utm_campaign=q4'].map(
                    (t, i) => (
                      <span
                        key={t}
                        className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${
                          [
                            'bg-brand-soft text-brand-deep ring-[#dcdfff]',
                            'bg-[#f3efff] text-[#5b3fc4] ring-[#e4dcff]',
                            'bg-[#fff1ec] text-[#b4401f] ring-[#ffd9cc]',
                            'bg-paper font-mono text-ink-soft ring-line',
                          ][i]
                        }`}
                      >
                        {t}
                      </span>
                    ),
                  )}
                </div>
              </Tile>
              <Tile
                title="AI drafts, you decide"
                body="Turn ideas into drafts and posts into platform variants in your brand voice. Nothing is scheduled without a person."
              >
                <div className="rounded-xl border border-line bg-paper p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-violet">
                    <Sparkle /> Draft for X
                  </p>
                  <p className="mt-1.5 text-[13px] leading-5 text-ink-soft">
                    Three bets for Q4, one calendar, zero spreadsheets. Here is the plan →
                  </p>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">
                      Use draft
                    </span>
                    <span className="rounded-full px-3 py-1 text-xs font-medium text-ink-soft ring-1 ring-line">
                      Edit
                    </span>
                  </div>
                </div>
              </Tile>
              <Tile
                title="API and webhooks"
                body="Team plans and above get a public API, signed webhooks and an audit export, documented with OpenAPI."
              >
                <pre className="overflow-x-auto rounded-xl bg-ink p-3 font-mono text-[12px] leading-5 text-mist">
                  <span className="text-[#a5b4fc]">{'{'}</span>
                  {'\n  '}
                  <span className="text-[#ffb199]">&quot;event&quot;</span>
                  {': '}
                  <span className="text-[#a7f3c4]">&quot;publication.state_changed&quot;</span>
                  {',\n  '}
                  <span className="text-[#ffb199]">&quot;to&quot;</span>
                  {': '}
                  <span className="text-[#a7f3c4]">&quot;published&quot;</span>
                  {'\n'}
                  <span className="text-[#a5b4fc]">{'}'}</span>
                </pre>
              </Tile>
              <Tile
                className="lg:col-span-3"
                title="Secure by default"
                body="Tokens are encrypted and never reach Notion, logs or the browser. Every workspace is isolated in the database; Enterprise adds single sign-on and its own encryption keys."
                aside
              >
                <ul className="grid gap-2 text-[13px] font-medium sm:grid-cols-2">
                  {[
                    'Encrypted tokens',
                    'Database-level isolation',
                    'Single sign-on (Enterprise)',
                    'Per-workspace keys (Enterprise)',
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-2 py-1">
                      <Check className="text-ok" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Tile>
            </div>
          </div>
        </section>

        {/* Exactly once */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_40%,rgb(139_92_246/0.12),transparent),radial-gradient(50%_60%_at_10%_80%,rgb(255_122_89/0.10),transparent)]"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-32">
            <div>
              <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">
                An outage delays a post. It never doubles it.
              </h2>
              <ul className="mt-8 space-y-5">
                {[
                  [
                    'Retries on its own',
                    'Temporary platform errors are retried up to five times over about thirty minutes.',
                  ],
                  [
                    'Stops when unsure',
                    'If a platform’s answer is unclear, the post moves to Needs review for a person to resolve. It is never re-posted on a guess.',
                  ],
                  [
                    'Tells you why',
                    'Every failure lands in Notion with a reason, and every step is kept in an audit log.',
                  ],
                ].map(([t, b]) => (
                  <li key={t} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      <span className="block font-semibold">{t}</span>
                      <span className="mt-1 block text-[15px] leading-6 text-ink-soft">{b}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="rounded-3xl bg-white p-6 shadow-lift ring-1 ring-line sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Post scheduled for 09:00</p>
                  <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-medium text-ink-faint ring-1 ring-line">
                    Example
                  </span>
                </div>
                <ol className="relative mt-6 space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[13px] before:w-px before:bg-line">
                  {(
                    [
                      ['08:55', 'Worker stops responding. An alert goes out.', null],
                      ['09:00', 'Scheduled time passes. The post waits.', 'scheduled'],
                      ['09:40', 'Worker is back and finds the overdue post.', 'publishing'],
                      ['09:41', 'Published once, with the delay recorded.', 'published_late'],
                    ] as const
                  ).map(([time, text, status]) => (
                    <li key={time} className="relative flex items-start gap-4">
                      <span className="relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-line">
                        <span
                          className={`h-2 w-2 rounded-full ${status === 'published_late' ? 'bg-ok' : status ? 'bg-brand' : 'bg-[#c3c8d8]'}`}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-mono text-sm font-medium">{time}</span>
                          {status && <StatusPill status={status} />}
                        </span>
                        <span className="mt-1 block text-[14px] leading-6 text-ink-soft">
                          {text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="gradient-ring mt-6 rounded-2xl px-4 py-3">
                  <p className="text-[11px] font-medium text-ink-faint">Postelyo Note, in Notion</p>
                  <p className="mt-0.5 text-[15px] font-medium">
                    Scheduled 09:00, published 09:41 (41 min late)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
            <SectionHead
              title="Start free. Grow when you need to."
              body="Every plan includes the full Notion workflow, exactly-once publishing and results in Notion."
            />
            <div className="mt-14">
              <PlanCards plans={plans} signedIn={signedIn} />
            </div>
            <p className="mt-8 text-center">
              <a
                href="/pricing"
                className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
              >
                <span className="inline-flex items-center gap-1.5">
                  Compare all plans in detail <Arrow />
                </span>
              </a>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20">
          <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:py-32">
            <SectionHead title="Questions, answered" />
            <div className="mt-12 space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl bg-white px-5 shadow-soft ring-1 ring-line open:ring-[#d4d8e8]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper text-ink-soft transition-transform group-open:rotate-45">
                      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
                        <path
                          d="M10 4v12M4 10h12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <p className="max-w-[65ch] pb-5 text-[15px] leading-7 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-4 pb-24 sm:px-6">
          <div className="on-dark relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-ink px-6 py-16 text-center text-white sm:px-16 sm:py-20">
            <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0">
              <span className="-top-24 -left-16 h-80 w-80 bg-[#4f46e5]" />
              <span className="-top-20 -right-10 h-56 w-56 bg-[#a78bfa] opacity-35" />
              <span className="top-10 left-1/2 h-64 w-64 bg-[#8b5cf6] opacity-40" />
            </div>
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-4xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">
                Your next post is already in Notion.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-mist">
                Connect your database, link an account and schedule your first post. Free to start.
              </p>
              <div className="mt-9">
                {signedIn ? (
                  <CtaLink href="/workspaces" size="lg" variant="light">
                    Open dashboard
                  </CtaLink>
                ) : (
                  <SignupForm dark center id="signup-email-close" />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function SectionHead({ title, body }: { title: string; body?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
        {title}
      </h2>
      {body && <p className="mt-5 text-lg leading-8 text-ink-soft">{body}</p>}
    </div>
  );
}

function Step({
  n,
  title,
  body,
  children,
}: {
  n: number;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <li className="relative flex flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line">
      <span className="brand-gradient flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white">
        {n}
      </span>
      {/* Steps read as a sequence: an arrow bridges the gap to the next card. */}
      {n < 3 && (
        <span
          aria-hidden="true"
          className="absolute top-[42px] -right-[30px] z-10 hidden h-9 w-9 items-center justify-center rounded-full bg-white text-brand shadow-soft ring-1 ring-line md:flex"
        >
          <Arrow />
        </span>
      )}
      <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em]">{title}</h3>
      <p className="mt-2 text-[15px] leading-6 text-ink-soft">{body}</p>
      <div className="mt-6 flex-1">{children}</div>
    </li>
  );
}

function Tile({
  title,
  body,
  children,
  className = '',
  aside = false,
}: {
  title: string;
  body: string;
  children: ReactNode;
  className?: string;
  aside?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl bg-white p-6 ring-1 ring-line transition-shadow hover:shadow-lift ${
        aside ? 'grid items-center gap-6 lg:grid-cols-2' : 'flex flex-col'
      } ${className}`}
    >
      <div>
        <h3 className="text-lg font-semibold tracking-[-0.01em]">{title}</h3>
        <p className="mt-2 text-[15px] leading-6 text-ink-soft">{body}</p>
      </div>
      <div className={aside ? '' : 'mt-6 flex-1'}>{children}</div>
    </div>
  );
}

/** Example analytics: eight weeks of impressions as gradient bars. */
function ChartVisual() {
  const bars = [38, 52, 47, 63, 58, 74, 69, 88];
  return (
    <div className="rounded-2xl border border-line bg-paper p-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <dl className="flex gap-6">
          {[
            ['Impressions', '48.2k'],
            ['Reactions', '1,930'],
            ['Clicks', '612'],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] font-medium text-ink-faint">{k}</dt>
              <dd className="mt-0.5 font-mono text-lg font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink-faint ring-1 ring-line">
          Example data
        </span>
      </div>
      {/* Wide viewBox matching the tile, so the bars fill the width; week labels underneath. */}
      <svg
        viewBox="0 0 640 150"
        className="mt-4 h-auto w-full"
        role="img"
        aria-label="Example: weekly impressions rising over eight weeks"
      >
        <defs>
          <linearGradient id="bar-grad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#4f46e5" />
            <stop offset="0.6" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#ff7a59" />
          </linearGradient>
        </defs>
        <line x1="0" y1="120" x2="640" y2="120" stroke="#e6e8f0" />
        {bars.map((h, i) => {
          const x = 6 + i * 80;
          const height = h * 1.2;
          return (
            <g key={i}>
              <rect
                x={x}
                y={120 - height}
                width="56"
                height={height}
                rx="8"
                fill="url(#bar-grad)"
                opacity={0.55 + i * 0.06}
              />
              <text
                x={x + 28}
                y="142"
                textAnchor="middle"
                fontSize="13"
                fill="#6a7290"
                fontFamily="var(--font-geist-mono), monospace"
              >
                W{i + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Check({ className = 'text-current' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-4 w-4 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      aria-hidden="true"
    >
      <path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path d="M4 10h12M11.5 5.5L16 10l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Sparkle() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6z" />
    </svg>
  );
}
