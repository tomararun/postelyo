import { CtaLink } from '@/components/site';
import { PLAN_TAGLINE, planHighlights, type PublicPlan } from '@/lib/plans';

/** Plan cards for the homepage and pricing page; prices are flagged as early-access. */
export function PlanCards({ plans, signedIn }: { plans: PublicPlan[]; signedIn: boolean }) {
  const shown = plans.filter((p) => p.id !== 'enterprise');
  const enterprise = plans.find((p) => p.id === 'enterprise');
  if (shown.length === 0) {
    return (
      <p className="border-[1.5px] border-rule bg-white px-5 py-4 text-base text-ink-2">
        Plans are loading. Refresh in a moment, or{' '}
        <a href="/sign-up" className="font-semibold text-navy underline underline-offset-4">
          start free
        </a>
        .
      </p>
    );
  }
  return (
    <div className="space-y-6">
      <div className="grid gap-px border-[1.5px] border-navy bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => {
          const featured = p.id === 'team';
          return (
            <div key={p.id} className={`flex flex-col p-6 ${featured ? 'bg-ground' : 'bg-white'}`}>
              <p className="font-narrow text-2xl font-bold">{p.name}</p>
              <p className="mt-1 min-h-[3rem] text-sm leading-6 text-ink-2">{PLAN_TAGLINE[p.id]}</p>
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="tnum font-narrow text-5xl font-bold tracking-[-0.01em]">
                  ${p.priceUsd}
                </span>
                <span className="text-sm text-ink-2">/ month</span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-rule pt-5 text-sm leading-6 text-ink-2">
                {planHighlights(p).map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <Check />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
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
        <div className="on-navy flex flex-col items-start justify-between gap-4 bg-navy p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="font-narrow text-2xl font-bold">{enterprise.name}</p>
            <p className="mt-1 text-sm leading-6 text-board-muted">
              {PLAN_TAGLINE.enterprise} Up to {enterprise.limits.accounts} accounts, custom
              contract.
            </p>
          </div>
          <CtaLink href="mailto:sales@postelyo.example" variant="light">
            Contact us
          </CtaLink>
        </div>
      )}
      <p className="text-sm text-ink-2">
        Early access pricing. No card needed to start; upgrade from the dashboard when you need
        more.
      </p>
    </div>
  );
}

export function Check({ className = 'text-navy' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`mt-1 h-4 w-4 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      aria-hidden="true"
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="square" />
    </svg>
  );
}
