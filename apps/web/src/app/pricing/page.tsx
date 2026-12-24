import type { Metadata } from 'next';
import { Check, PlanCards } from '@/components/plan-cards';
import { CtaLink, SiteFooter, SiteHeader } from '@/components/site';
import { getMe } from '@/lib/api';
import { fmtNumber, loadPlans, type PublicPlan } from '@/lib/plans';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Postelyo plans: start free with one social account, then grow to teams and agencies. No card needed to start.',
  alternates: { canonical: '/pricing' },
};

type Cell = string | boolean;

const ROWS: { label: string; value: (p: PublicPlan) => Cell }[] = [
  { label: 'Connected social accounts', value: (p) => String(p.limits.accounts) },
  { label: 'Posts per month', value: (p) => fmtNumber(p.limits.postsPerMonth) },
  {
    label: 'Team members',
    value: (p) => (p.limits.members === null ? 'Unlimited' : String(p.limits.members)),
  },
  {
    label: 'AI tokens per month',
    value: (p) => (p.limits.aiTokensPerMonth > 0 ? fmtNumber(p.limits.aiTokensPerMonth) : false),
  },
  { label: 'Notion workflow and exactly-once publishing', value: () => true },
  { label: 'Results and weekly analytics in Notion', value: () => true },
  { label: 'Campaigns, series and approvals', value: () => true },
  { label: 'Public API and signed webhooks', value: (p) => p.features.includes('publicApi') },
  { label: 'Audit export', value: (p) => p.features.includes('auditExport') },
  { label: 'Single sign-on (OIDC)', value: (p) => p.features.includes('sso') },
  { label: 'Per-workspace encryption keys', value: (p) => p.features.includes('tenantKeys') },
];

export default async function PricingPage() {
  const [me, plans] = await Promise.all([getMe(), loadPlans()]);
  const signedIn = me !== null;
  return (
    <div className="site bg-paper">
      <SiteHeader signedIn={signedIn} />
      <main>
        <section className="relative overflow-hidden border-b border-line bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 h-[30rem] bg-[radial-gradient(55%_60%_at_50%_0%,rgb(139_92_246/0.18),transparent),radial-gradient(40%_50%_at_80%_10%,rgb(255_122_89/0.12),transparent)]"
          />
          <div className="relative mx-auto max-w-6xl px-4 pt-20 pb-16 text-center sm:px-6 lg:pt-28">
            <h1 className="mx-auto max-w-3xl text-[44px] leading-[1.04] font-semibold tracking-[-0.04em] sm:text-6xl">
              Plans that grow with <span className="text-brand">your content</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink-soft">
              Start free with one account. Every plan publishes from Notion, never twice, and
              reports results back to the page.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <PlanCards plans={plans} signedIn={signedIn} />
        </section>

        {plans.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
            <h2 className="text-center text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Compare plans
            </h2>
            <div className="mt-10 overflow-x-auto rounded-3xl bg-white shadow-soft ring-1 ring-line">
              <table className="w-full min-w-[760px] border-collapse text-[15px]">
                <caption className="sr-only">Plan comparison</caption>
                <thead>
                  <tr className="border-b border-line text-left">
                    <th scope="col" className="px-6 py-5 text-sm font-medium text-ink-faint">
                      Feature
                    </th>
                    {plans.map((p) => (
                      <th scope="col" key={p.id} className="px-5 py-5 text-center">
                        <span
                          className={`block font-semibold ${p.id === 'team' ? 'text-brand' : ''}`}
                        >
                          {p.name}
                        </span>
                        <span className="block text-sm font-normal text-ink-faint">
                          {p.custom ? 'Custom' : `$${p.priceUsd}/mo`}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.label} className="border-t border-line/70 hover:bg-paper/60">
                      <th scope="row" className="px-6 py-3.5 text-left font-normal text-ink-soft">
                        {row.label}
                      </th>
                      {plans.map((p) => {
                        const v = row.value(p);
                        return (
                          <td key={p.id} className="px-5 py-3.5 text-center">
                            {v === true ? (
                              <span className="inline-flex justify-center">
                                <Check />
                                <span className="sr-only">Included</span>
                              </span>
                            ) : v === false ? (
                              <span className="text-ink-faint">
                                <span aria-hidden="true">–</span>
                                <span className="sr-only">Not included</span>
                              </span>
                            ) : (
                              <span className="font-medium tabular-nums">{v}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-center text-sm text-ink-faint">
              Prices in USD, billed monthly. Limits are per workspace; posts count each platform a
              post is published to.
            </p>
          </section>
        )}

        <section className="px-4 pb-24 sm:px-6">
          <div className="on-dark relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-center text-white sm:px-16">
            <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0">
              <span className="-top-24 -left-16 h-72 w-72 bg-[#4f46e5]" />
              <span className="-right-10 -bottom-24 h-72 w-72 bg-[#8b5cf6] opacity-40" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Not sure which plan fits?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-mist">
                Start on Free and connect your Notion. Upgrade from the Billing page at any time;
                nothing you set up is lost.
              </p>
              <div className="mt-8">
                <CtaLink href={signedIn ? '/workspaces' : '/sign-up'} size="lg" variant="light">
                  {signedIn ? 'Open dashboard' : 'Start free'}
                </CtaLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
