# Postelyo – Visual redesign plan

Status: **Step A approved 2026-12-23, built 2026-12-24** · **Step B approved and built 2026-12-24** · Revision 2 approved and built 2026-12-25 (see end)
Created: 2026-12-23
Related: [PRODUCT.md](../PRODUCT.md), surface brief `apps/web/.impeccable/surfaces/src-app-page-tsx.md`, decision sketch `.impeccable/mocks/decision/model-pick.html`

---

## 1. Why

The public site and dashboard use a generic SaaS look (indigo accent, Inter, gradient hero, dot grid, icon-tile feature cards, floating screenshot). Problems confirmed on 2026-12-23: it looks generic, the homepage doesn't show what Postelyo does or why to trust it, and the dashboard is hard to scan for what is scheduled, what failed and what needs action.

## 2. Decisions (2026-12-23)

| # | Question | Decision |
|---|----------|----------|
| V1 | Scope | **Public site and dashboard, one shared identity**, delivered in two steps: A (site) then B (dashboard). |
| V2 | Depth | **New visual identity.** Replace the current look; keep every feature, route, fact and behaviour. |
| V3 | Direction | **Station board.** Posts are shown like a railway departures board: time, post, platform, Notion status, Postelyo status. Chosen over "Strip board" (flight strips) and "The usual" (standard SaaS page). |
| V4 | Steer | The departure board carries the homepage hero and post status; the dashboard stays **light and calm**; **mobile is first-class**; **status is always text plus colour**, never colour alone. |
| V5 | Homepage action | **Start free sign-up** (email field into the magic-link sign-up). Signed-in visitors see Open dashboard. |
| V6 | Copy | **May be rewritten and restructured**; no new claims, no invented proof. |
| V7 | Accessibility | WCAG 2.2 AA (recorded in PRODUCT.md). |
| V8 | Build path | Code-first (no image generation in this setup). |
| V9 | Unconfirmed homepage claims | **Removed:** the "Now in early access" badge and "Set up in 5 minutes". |
| V10 | Fake customer content | **Removed:** the "Customer story: Acme" row and "Acme Corp" metrics in the hero illustration; every demo row is labelled Demo. |
| V11 | Familiar metaphor | **Accepted.** The departures board stays; it is made specific to Postelyo through real Notion/Postelyo statuses and the exactly-once story. |

## 3. The visual world

- **Colour.** Board navy `#0d2240` for the departures board, dark UI chrome and primary buttons. Signal yellow `#ffcc00` for times and the single highlight (used on navy or as a plate behind navy text, never as text on white). Red `#e2382b` reserved for `Failed`, `Needs review`, `Needs re-authorization`. Light cool ground `#eef1f5` with white panels. Exact tokens are finalised and contrast-checked during the build.
- **Type.** Archivo (headlines and UI) and Archivo Narrow (board rows, times, tables, numbers), both via `next/font/google`, replacing Inter. No new npm dependencies.
- **Shape.** Square corners, hairline row rules, flat panels; no gradients, glows or glassy blur.
- **Status.** One `StatusLabel` component for every Postelyo status: the exact status word, a shape marker (for colour-blind and greyscale reading) and a colour. Names match the Notion contract exactly (`Scheduled`, `Publishing`, `Published`, `Published late`, `Failed`, `Needs review`, `Needs re-authorization`, `Awaiting schedule`, `Validation error`, `Cancelled`). Raw internal states like `partially_failed` get human labels (`Partially failed`).
- **Motion.** Only a row whose status changes moves (a single flip). `prefers-reduced-motion` shows the end state.
- **Analytics chart palette.** Kept (`#2a78d6 / #eb6834 / #1baf7a / #eda100`); contrast re-checked against the new white panels.

## 4. Step A – public site

| Area | Change |
|------|--------|
| Tokens & fonts | `globals.css` tokens replaced; `layout.tsx` loads Archivo + Archivo Narrow. |
| Header & footer (`components/site.tsx`) | Signage-style header (wordmark plate, plain links, Sign in, Start free), mobile menu; footer rebuilt in the same grammar. |
| Homepage (`app/page.tsx`) | First viewport per the sketch: headline with yellow plate, one-line explanation, email + Start free; the navy **DEPARTURES** board below with labelled demo rows (one Publishing, one Needs review). Below: how it works as the journey of one post (Notion page → Scheduled → Published, link written back); platforms; the exactly-once guarantee explained as what happens during an outage; features rewritten as board-style rows instead of icon cards; pricing from `loadPlans()`; FAQ; closing sign-up. |
| Removed claims | "Now in early access" badge and "Set up in 5 minutes" (unconfirmed); the fake "Customer story: Acme" and "Acme Corp" metrics in the hero illustration. Demo rows are visibly labelled "Demo". |
| Pricing, sign-in, sign-up, legal, welcome, goodbye | Re-skinned to the new world (`plan-cards.tsx`, `auth-layout.tsx`, `legal.tsx`, `email-form.tsx`). Logic unchanged. |
| OG image (`opengraph-image.tsx`) | Redrawn as a departures board. |
| Mobile | Board rows become two-line rows (time + status, then post + platform); no horizontal scroll at 390 px. |

## 5. Step B – dashboard

| Area | Change |
|------|--------|
| Shell & nav (`shell.tsx`, `nav.tsx`) | Light, calm frame: white side rail with navy wordmark plate, workspace switcher, plain nav; on mobile a top bar with a menu drawer instead of the scrolling tab strip. |
| Primitives (`ui.tsx`) | `Button`, `Card`, `Input`, `Select`, `Table`, `Notice` restyled; `Badge` replaced by `StatusLabel` for statuses. Every page inherits these, so all 20 dashboard routes change without page-by-page rewrites. |
| Posts page | Becomes the workspace's **board**: a summary line at the top (needs action · scheduled · published today), filters as plain tabs, rows with time, post, platforms, status word; failed and needs-review rows sorted to the top with their reason inline. Mobile: stacked rows. |
| Publication detail | Timeline of status changes in board grammar; retry/resolve actions unchanged. |
| Setup / connections | Same content, clearer steps and connection states (text + colour). |
| Analytics | Chart palette kept; panels restyled. |

No API, server action, route or data changes in either step.

## 6. Conflicts and risks

1. `globals.css` notes "light theme only"; this stays (V4 asks for light). No dark mode is added.
2. The departure-board metaphor is familiar in scheduling products (noted when chosen); it's kept specific to Postelyo with real Notion/Postelyo statuses and the exactly-once story.
3. Yellow `#ffcc00` fails contrast as text on white; it's only used on navy or as a background plate behind navy text.
4. Dashboard tables with many columns (team, developers, security) need card-style stacking on mobile; this is done inside `Table` so pages don't change.
5. Removing "Now in early access" changes public positioning; reinstate it if it's still true and wanted.

## 7. Verification

- `npm run typecheck`, `npm run lint`, `npm run build` for `apps/web`.
- Screenshots at 1440×900 and 390×844 for each changed page (homepage first-viewport check, sign-up, pricing, dashboard Posts, Connections, Setup), reviewed for overlap, clipping and contrast.
- Keyboard focus visible on every control; status readable in greyscale.
- An independent finish review of the homepage against the direction contract; fixes applied.
- `DESIGN.md` written from the shipped result (tokens, type, components) so later work stays consistent.

## 8. Delivery

Step A is committed and pushed to `staging` after you check it, then step B the same way. Commit messages follow the standing rule (no tool attribution).

---

# Revision 2 – Modern SaaS look (proposed 2026-12-25)

Status: **Approved and built 2026-12-25** (step C website, step D dashboard; both finish reviews: ship)

## R2.1 Why

After using the Station board build locally, the product owner found the website still reads as plain and asked for it to look as attractive and visually rich as other popular SaaS sites. The Station board world (square corners, no gradients, no shadows, no product mockups) is replaced by the familiar modern SaaS look, executed at the craft level of the reference sites.

## R2.2 Decisions (2026-12-25)

| # | Question | Decision |
|---|----------|----------|
| V12 | Direction | **Modern SaaS look.** Replaces the Station board world (V3). Content, copy, routes, features and the accessibility rules stay. |
| V13 | Quality bar | **Buffer / Later, Linear / Vercel, Stripe.** They set the finish level, not a look to copy: friendly social-post previews (Buffer/Later), crisp product UI and motion (Linear/Vercel), rich layered gradients (Stripe). |
| V14 | Scope | **Website and dashboard**, website first (step C), then dashboard (step D). |
| V15 | Kept from revision 1 | Status always as word + icon (never colour alone), WCAG 2.2 AA, no invented customers, logos, testimonials or metrics, demo content labelled, plans from the API, the removed claims (V9, V10) stay removed, the Posts board structure (needs action first, time first, reason inline). |
| V16 | "Early access pricing" | **Removed** from the plan cards, the pricing page note and its description (2026-12-25). |

## R2.3 The new look

- **Colour.** Deep ink `#0b1020` for text and the dark hero band; one brand primary, electric indigo `#4f46e5`, for actions and links; a signature gradient (indigo → violet `#8b5cf6` → coral `#ff7a59` → warm yellow `#ffc83d`) used for the hero glow, the gradient CTA band and highlight borders. Light page ground `#f7f8fc`, white cards. Status colours: green, amber, red, each with an icon. Exact tokens are contrast-checked during the build.
- **Type.** Geist (UI and headings) and Geist Mono (times, figures, code), via `next/font/google`, replacing Archivo. Large, tight headings; comfortable 16–18px body.
- **Shape and depth.** Rounded corners (8px controls, 12px cards, 16–24px large panels, pill badges), soft layered shadows, hairline borders, gradient borders on the featured plan and key panels.
- **Imagery.** Built product mockups in code (crisp, scalable, labelled demo): a Notion-style content database, social post previews for LinkedIn, X, Facebook and Instagram with platform icons, the scheduling board, an analytics chart. Platform icons appear where Postelyo integrates with them (an integrations row, not customer logos).
- **Motion.** Subtle and purposeful: a slowly shifting hero gradient, mockup elements that animate in once (a post moving from Scheduled to Published), fade-up on scroll, hover lift on cards. Everything respects `prefers-reduced-motion`.

## R2.4 Step C – website

| Area | Change |
|------|--------|
| Header / footer | Translucent sticky header with blur, logo mark with gradient, rounded pill CTA; dark footer with gradient hairline. |
| Homepage hero | Dark ink band with the animated gradient glow; centred headline and email + Start free; below it a large layered product mockup (Notion database → Postelyo → post previews on four platforms, one flipping to Published). |
| Homepage body | Integrations row with platform icons; how it works in three steps, each with a small UI visual; feature bento grid with mini visuals (approvals, campaigns, analytics chart, AI drafts, API, security); the exactly-once guarantee as an outage timeline card; pricing cards (featured plan with gradient border); FAQ accordion; gradient CTA band. |
| Pricing, sign-in/up, welcome, legal, OG image | Same look: rounded cards, gradient accents, auth pages with a product-preview side panel. |

## R2.5 Step D – dashboard

Light and calm (V4 stays): white rounded cards on the light ground, soft shadows, indigo primary, sidebar with icons and a rounded active pill, status pills with icon + word, the Posts board restyled with platform icons (post-preview thumbnails are not possible yet: the posts API returns no post text or media to the dashboard; adding them needs an API change), rounded inputs and buttons, mobile drawer kept.

## R2.6 Risks

1. This is the look most competitors share (chosen deliberately, V12); differentiation comes from the Notion-to-platform mockups and the exactly-once story, not the styling.
2. Platform icons (LinkedIn, X, Facebook, Instagram, Notion) are shown only to name integrations, with the existing trademark notice in the footer.
3. DESIGN.md is rewritten from the new build; the Station board rules (square corners, no gradients/shadows, Time First as a typographic rule) are retired, but the Posts board's needs-action-first structure is kept.

## R2.7 Verification and delivery

Same as revision 1 (§7–8): typecheck, lint, build, screenshots at 1440 and 390 (dashboard via a throwaway demo database), independent finish review, DESIGN.md rewrite, then commit to `staging` per step after your check.
