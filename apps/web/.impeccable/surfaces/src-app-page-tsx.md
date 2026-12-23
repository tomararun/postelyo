---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface brief: Postelyo homepage (and the world it seeds)

Scope: apps/web public homepage `/`; the same world then carries pricing, sign-in/sign-up, legal, and (phase B) the dashboard shell and primitives.
Mode: Persuade (homepage). Dashboard work later is Operate.
Audience: teams already planning social content in Notion; no primary segment (see PRODUCT.md).
Job: understand "flip a Notion page to Scheduled, it goes out once, everywhere, result written back", then start free sign-up.
Primary action: Start free (email field into magic-link sign-up). Signed-in visitors get Open dashboard.
Proof: none on hand. Use product mechanics and labelled demo posts only; no logos, testimonials, metrics, or "early access"/"5 minutes" claims unless confirmed.
Constraints: plans from loadPlans(); Postelyo Status names exactly; WCAG 2.2 AA; status always text + colour; mobile first-class; copy may be rewritten, facts unchanged.
User steer (2026-12-23): keep the departure board for the hero and post status; dashboard light and calm; works well on mobile; status shown with text as well as colour.

## Direction contract

THESIS: Postelyo is the departures board for your Notion content calendar: every post has a time, a platform and a status, and leaves exactly once. Refuses the category default of a gradient hero with a floating dashboard screenshot and icon-tile feature cards.

OWN-WORLD: Station signage. Deep board navy #0d2240 carries the board; signal yellow #ffcc00 marks times and the one primary accent; red #e2382b is reserved for Failed / Needs review / Needs re-authorization only; light cool ground #eef1f5 and white enamel panels for everything else. Archivo for headlines and UI, Archivo Narrow for board rows, times and data. Square corners, rows with hairline rules, platform names as plain words, status always a word.

STORY: The visitor sees their own content calendar as a live departures board, understands that Scheduled means it leaves on time and only once, sees the result land back in Notion, and starts free with their email.

FIRST VIEWPORT: White nav bar; left a three-line headline at ~82px ("Plan in Notion. Departs on time, exactly once.") with "on time" on a yellow plate; right the one-line explanation and an email + Start free form. Below, full content width, the navy DEPARTURES board with header plate (title, Notion database name, live clock), column heads Time · Post · Platform · Notion · Status, five labelled demo rows including one Publishing and one red Needs review. The board's top edge sits above the fold at 1440x900 and its rows are visible.

FORM: Station board, IMPECCABLE'S PICK, position 1 of my grounded list (chosen by the user over the assigned Strip board); seed:4012050b265b72a5

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: the board ticks: on load the clock runs and the Publishing row flips to Published once (row-level flip, reduced-motion shows the end state). Motion grammar: only the row whose status changes moves.
