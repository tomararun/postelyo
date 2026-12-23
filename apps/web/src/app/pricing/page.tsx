import type { Metadata } from 'next';
import { Check, PlanCards } from '@/components/plan-cards';
import { CtaLink, SiteFooter, SiteHeader } from '@/components/site';
import { getMe } from '@/lib/api';
import { fmtNumber, loadPlans, type PublicPlan } from '@/lib/plans';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Postelyo plans: start free with one social account, then grow to teams and agencies. Early access pricing, no card needed to start.',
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
    <div className="site bg-ground">
      <SiteHeader signedIn={signedIn} />
      <main>
        <section className="mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 lg:px-12 lg:pt-20">
          <h1 className="max-w-4xl text-[44px] leading-[0.98] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[76px]">
            Plans that grow with your content.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-7 text-ink-2">
            Start free with one account. Every plan publishes from Notion, never twice, and reports
            results back to the page.
          </p>
        </section>
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-12">
          <PlanCards plans={plans} signedIn={signedIn} />
        </section>

        {plans.length > 0 && (
          <section className="border-t border-rule bg-white">
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-12">
              <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl">
                Compare plans
              </h2>
              <div className="mt-10 overflow-x-auto border-[1.5px] border-navy">
                <table className="w-full min-w-[760px] border-collapse text-[15px]">
                  <caption className="sr-only">Plan comparison</caption>
                  <thead>
                    <tr className="bg-navy text-left text-white">
                      <th scope="col" className="px-5 py-4 font-semibold">
                        Feature
                      </th>
                      {plans.map((p) => (
                        <th scope="col" key={p.id} className="px-5 py-4 text-center">
                          <span className="block font-narrow text-xl font-bold">{p.name}</span>
                          <span className="tnum block text-sm font-normal text-board-muted">
                            {p.custom ? 'Custom' : `$${p.priceUsd}/mo`}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((row) => (
                      <tr key={row.label} className="border-t border-rule even:bg-ground">
                        <th scope="row" className="px-5 py-3.5 text-left font-medium">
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
                                <span className="text-ink-2">
                                  <span aria-hidden="true">–</span>
                                  <span className="sr-only">Not included</span>
                                </span>
                              ) : (
                                <span className="tnum font-semibold">{v}</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-ink-2">
                Early access pricing in USD, billed monthly. Limits are per workspace; posts count
                each platform a post is published to.
              </p>
            </div>
          </section>
        )}

        <section className="on-navy bg-navy text-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12">
            <div>
              <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.025em] sm:text-5xl">
                Not sure which plan fits?
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-7 text-board-muted">
                Start on Free and connect your Notion. Upgrade from the Billing page at any time;
                nothing you set up is lost.
              </p>
            </div>
            <div>
              <CtaLink href={signedIn ? '/workspaces' : '/sign-up'} size="lg" variant="light">
                {signedIn ? 'Open dashboard' : 'Start free'}
              </CtaLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
