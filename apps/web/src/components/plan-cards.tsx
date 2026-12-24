import { CtaLink } from '@/components/site';
import { PLAN_TAGLINE, planHighlights, type PublicPlan } from '@/lib/plans';

/** Plan cards for the homepage and pricing page. */
export function PlanCards({ plans, signedIn }: { plans: PublicPlan[]; signedIn: boolean }) {
  const shown = plans.filter((p) => p.id !== 'enterprise');
  const enterprise = plans.find((p) => p.id === 'enterprise');
  if (shown.length === 0) {
    return (
      <p className="mx-auto max-w-md rounded-2xl bg-white px-5 py-4 text-center text-[15px] text-ink-soft ring-1 ring-line">
        Plans are loading. Refresh in a moment, or{' '}
        <a href="/sign-up" className="font-semibold text-brand underline underline-offset-4">
          start free
        </a>
        .
      </p>
    );
  }
  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => {
          const featured = p.id === 'team';
          return (
            <div
              key={p.id}
              className={`flex flex-col rounded-3xl p-6 ${
                featured
                  ? 'gradient-ring shadow-[0_24px_60px_-24px_rgb(79_70_229/0.45)]'
                  : 'bg-white shadow-soft ring-1 ring-line'
              }`}
            >
              <p className="text-lg font-semibold">{p.name}</p>
              <p className="mt-1 min-h-[3rem] text-sm leading-6 text-ink-soft">
                {PLAN_TAGLINE[p.id]}
              </p>
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="text-[44px] leading-none font-semibold tracking-[-0.03em]">
                  ${p.priceUsd}
                </span>
                <span className="text-sm text-ink-faint">/ month</span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-5 text-sm leading-6 text-ink-soft">
                {planHighlights(p).map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <Check />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-7 [&>a]:w-full">
                <CtaLink
                  href={signedIn ? '/workspaces' : '/sign-up'}
                  variant={featured ? 'primary' : 'secondary'}
                >
                  {signedIn
                    ? 'Open dashboard'
                    : p.priceUsd === 0
                      ? 'Start free'
                      : `Start with ${p.name}`}
                </CtaLink>
              </div>
            </div>
          );
        })}
      </div>
      {enterprise && (
        <div className="on-dark relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-10 h-56 w-56 rounded-full bg-[#8b5cf6] opacity-40 blur-3xl"
          />
          <div className="relative">
            <p className="text-lg font-semibold">{enterprise.name}</p>
            <p className="mt-1 text-sm leading-6 text-mist">
              {PLAN_TAGLINE.enterprise} Up to {enterprise.limits.accounts} accounts, custom
              contract.
            </p>
          </div>
          <div className="relative">
            <CtaLink href="mailto:sales@postelyo.example" variant="light">
              Contact us
            </CtaLink>
          </div>
        </div>
      )}
      <p className="text-center text-sm text-ink-faint">
        No card needed to start; upgrade from the dashboard when you need more.
      </p>
    </div>
  );
}

export function Check({ className = 'text-brand' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`mt-1 h-4 w-4 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      aria-hidden="true"
    >
      <path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
