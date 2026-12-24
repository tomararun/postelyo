---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface brief: Postelyo homepage (revision 2, and the world it seeds)

Scope: apps/web public homepage `/`; the same look carries pricing, sign-in/sign-up, welcome, legal, OG image (step C) and the dashboard (step D).
Mode: Persuade (homepage). Dashboard later is Operate.
Audience: teams already planning social content in Notion; no primary segment (PRODUCT.md).
Job: understand "set a Notion page to Scheduled, it goes out once to every platform, the result comes back", then start free.
Primary action: Start free (email into magic-link sign-up). Signed-in visitors get Open dashboard.
Proof: none on hand. Mechanism shown with labelled demo mockups and example values; no logos, testimonials, metrics or unconfirmed claims ("early access" badge, "5 minutes", "Most popular" stay removed).
Constraints: plans from loadPlans(); statuses as word + icon; WCAG 2.2 AA; mobile first-class; copy may be rewritten, facts unchanged.
User steer (2026-12-25): "still website ui is not looking that great. It is looking like a plain website. Make it more attractive and visually good looking like all the other websites out there." Chosen: Modern SaaS look; references Buffer / Later, Linear / Vercel, Stripe; website and dashboard.

## Direction contract

THESIS: The familiar modern SaaS landing page, executed at the finish of Stripe, Linear and Buffer: Postelyo's own Notion-to-platform flow is the hero image. Refuses the plain, text-only page and any invented social proof.

OWN-WORLD: Ink #0b1020 hero band with drifting indigo/violet/coral glow and a faint masked grid; light paper #f7f8fc body with white rounded cards (12–32px radii), hairline #e6e8f0 rings and soft layered shadows; one indigo #4f46e5 for actions; the signature gradient (indigo → violet → coral → sun) on gradient text, the brand mark, step badges, the featured plan ring and chart bars. Geist for UI and headings (semibold, tight tracking), Geist Mono for times and figures. Status pills: soft tint, ring, icon + word.

STORY: The visitor sees their Notion calendar turn into live LinkedIn and X posts (one flips from Publishing to Published and the link is written back), reads the three steps, sees the features in a bento grid and the outage timeline, compares plans, and starts free with their email.

FIRST VIEWPORT: Dark ink hero under a translucent dark sticky header: centred integration pill (Notion → LinkedIn, X, Facebook, Instagram icons), two-line 76px headline with "Publish everywhere." in gradient text, one-line explanation, pill-shaped email + Start free form, and the top of the glass-framed product mockup (Notion table → "Exactly once" → post previews) entering the fold at 1440x900.

FORM: Modern SaaS canon, chosen by the user over a re-roll; seed: none (pinned) — "Make it more attractive and visually good looking like all the other websites out there"; "Modern SaaS look"; references "Buffer / Later, Linear / Vercel, Stripe".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: the hero mockup's Q4 roadmap post flips Publishing → Published in both the Notion row and the LinkedIn preview, once, with "Link written back to Notion" appearing; reduced motion shows the end state. Motion grammar: slow hero glow drift, the one flip, hover lifts; no scroll-triggered hiding.
