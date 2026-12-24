# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Teams that already plan and write social content in Notion. No single segment is primary yet (confirmed 2026-12-23: in-house marketing teams, agencies or freelancers running client accounts, and founders or creators publishing their own presence are all served equally). Copy and flows must not assume one of them.

Roles inside a customer:

- **Workspace admin** (marketing lead, founder, agency owner): connects Notion and social accounts, sets the time zone and default publish time, manages the team, billing, AI switches and security, and checks what failed and why. This is the person who uses the Postelyo dashboard.
- **Editor / reviewer**: writes, reviews and schedules in Notion. Usually never logs in to Postelyo; sees status, links, warnings and metrics written back to the Notion page.
- **Operator** (Postelyo staff): diagnoses issues, retries or resolves publications from the Posts page, receives operational alerts.
- **Developer** (Enterprise and API customers): API keys, outbound webhooks, OpenAPI.

## Product Purpose

Postelyo turns a Notion content database into scheduled, platform-adapted, published posts on LinkedIn (profiles and company Pages), X, Facebook Pages and Instagram, then writes results and analytics back into Notion. Teams plan, write, review and approve in Notion; Postelyo is the orchestration and publishing layer.

Success: a team runs its social publishing from Notion with zero duplicate posts, every failure visible in Notion with a reason, and no manual copy-paste.

## Positioning

The content hub that lives in Notion. Postelyo does not offer a second editor. The difference is the pipeline: exactly-once publishing (leases, retries, reconciliation, ambiguous outcomes fail closed to human review, never a re-post), per-platform adaptation, and results that land on the page where the team already works. Public tagline in use: "Plan in Notion, publish everywhere."

## Operating Context

- Daily work happens in Notion: the `Status` workflow (`Idea → Draft → In review → Changes requested → Ready → Scheduled`), `Platforms`, `Publish Date`, per-platform text, `Media`. Postelyo writes back `Postelyo Status`, `Postelyo Note`, `Published URL(s)`, `Published At` and metrics.
- The Postelyo dashboard (`apps/web`) is a thin control plane: setup/onboarding, Connections, Posts (monitoring, retry/resolve), publication detail, Analytics, AI, Team, Billing, Security, Developers, Settings. Visits are occasional and task-driven: connecting, fixing a failure, checking a result.
- The public site (home, pricing, privacy, terms, sign-in/sign-up) converts visitors into self-serve sign-ups.
- Email carries magic-link sign-in, token-expiry notices to the connecting admin, a weekly report, and operational alerts (kept separate from account notices).

## Capabilities and Constraints

- Built and tested against fakes through Phase 7: multi-platform publishing, Notion OAuth onboarding and template v2, teams and roles, Stripe plans with limits, campaigns, recurring and evergreen series, first comments, UTM and short links, opt-in approvals, per-post analytics with weekly report and best-time suggestions, AI variants/repurposing/drafts/alt text (human-approved, per-workspace switches, plan budgets, generation log), public API, webhooks, Enterprise plan with per-tenant keys, OIDC SSO and audit export.
- Live verification is pending: X API keys, Meta app review, Notion public integration review, Stripe configuration. Do not claim a platform is live-verified until docs/pilot-checklist.md says so.
- Terminology is fixed by the Notion contract: Status values, Postelyo Status values (`Awaiting schedule`, `Validation error`, `Scheduled`, `Publishing`, `Published`, `Published late`, `Failed`, `Needs review`, `Needs re-authorization`). UI copy uses these names exactly.
- Tokens are never shown in the browser, Notion or logs. Media: text-only plus images; video, GIF and carousels are out of scope.
- Plans and prices come from the API (`loadPlans`), never hardcoded in pages.
- Stack: Next.js 16, React 19, Tailwind 4 in `apps/web`; the web app holds no business logic.

## Brand Commitments

- Name: Postelyo. Tagline in use: "Plan in Notion, publish everywhere."
- Voice observed in shipped copy (to keep unless changed): plain, concrete and mechanism-first; says what happens and what doesn't ("an outage delays a post, it never doubles it"; "Nothing is scheduled without you"). No hype.
- AI is always framed as drafting for humans to approve; nothing is published by AI on its own.
- Visual preference (confirmed 2026-12-25): the familiar modern SaaS look, as attractive as popular SaaS sites, at the craft level of Buffer / Later, Linear / Vercel and Stripe. Preferred over a distinctive but plain visual world.

## Evidence on Hand

None yet (confirmed 2026-12-23): no customers, testimonials, logos, case studies or usage metrics. Do not invent any. Pages lean on product mechanics, the Notion workflow and reliability guarantees. Real content available: the product docs in `docs/`, the Notion template (`docs/notion-template.md`), and the running app in `PROVIDER_MODE=fake`.

## Product Principles

1. Notion is the editor. Postelyo never competes with it; the dashboard stays a control plane.
2. Correctness over speed: never publish twice, fail closed on ambiguity, show every failure with a human-readable reason.
3. Results go where the team works: status, links and metrics are written back to the Notion page.
4. Humans approve. AI and automation propose; people decide what goes live.
5. Additive and calm: Notion template changes are additive, warnings come before errors.

## Accessibility & Inclusion

WCAG 2.2 AA for the public site and the dashboard (confirmed 2026-12-23). Enterprise buyers are a target, so it must hold up to a buyer's review.
