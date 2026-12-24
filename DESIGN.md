---
name: Postelyo
description: Plan in Notion, publish everywhere. Modern SaaS look, revision 2.
colors:
  ink: "#0b1020"
  ink-soft: "#4b5470"
  ink-faint: "#6a7290"
  mist: "#c9cfe3"
  paper: "#f7f8fc"
  surface-muted: "#f3f4fa"
  card: "#ffffff"
  line: "#e6e8f0"
  line-strong: "#cfd3e3"
  brand: "#4f46e5"
  brand-deep: "#4338ca"
  brand-soft: "#eef0ff"
  violet: "#8b5cf6"
  coral: "#ff7a59"
  coral-glow: "#ff8a6a"
  sun: "#ffc83d"
  ok: "#15803d"
  ok-soft: "#e8f6ee"
  warn: "#a16207"
  warn-soft: "#fdf4e3"
  bad: "#c2261c"
  bad-soft: "#fdeeec"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "76px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  card-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.78
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.33
  figure:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  mono-time:
    fontFamily: "Geist Mono, ui-monospace, 'Cascadia Code', monospace"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "\"tnum\""
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  2xl: "24px"
  3xl: "32px"
  full: "9999px"
spacing:
  card-x: "20px"
  card-x-sm: "24px"
  row-y: "12px"
  section-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.card}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 14px"
  button-primary-hover:
    backgroundColor: "{colors.brand-deep}"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 14px"
  button-secondary-hover:
    backgroundColor: "{colors.paper}"
  button-destructive:
    backgroundColor: "{colors.bad}"
    textColor: "{colors.card}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 14px"
  cta-site:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.card}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 18px"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 12px"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
    padding: "24px"
  status-pill:
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  nav-item-active:
    backgroundColor: "{colors.brand-soft}"
    textColor: "{colors.brand-deep}"
    rounded: "{rounded.md}"
  filter-tab-active:
    backgroundColor: "{colors.brand-soft}"
    textColor: "{colors.brand-deep}"
    rounded: "{rounded.full}"
    height: "32px"
    padding: "4px 12px"
  next-departure-chip:
    backgroundColor: "{colors.brand-soft}"
    textColor: "{colors.brand-deep}"
    typography: "{typography.mono-time}"
    rounded: "{rounded.sm}"
    padding: "0 6px"
---

# Design System: Postelyo

## Overview

**Creative North Star: "The Bright Control Room"**

Postelyo wears the familiar modern SaaS look, executed at the finish level of Buffer and Later (friendly post previews), Linear and Vercel (crisp product UI, restrained motion) and Stripe (rich layered gradients). The public site opens on a deep ink hero lit by slow indigo and violet glow, with a large product mockup built in code that shows the actual mechanism: a Notion content database, Postelyo in the middle, and post previews on LinkedIn, X, Facebook and Instagram, one of which flips from Publishing to Published. Below the hero the site turns light: paper ground, white rounded cards, hairline rings, soft layered shadows, and one indigo for every action.

The dashboard is the same world in a light and calm register: a white sidebar with a soft indigo active pill, white rounded cards on the paper ground, flat label-over-value fields separated by space, and states drawn as soft pills with an icon and a word. Differentiation comes from the Notion-to-platform mechanism and the exactly-once story, not from novel styling. Truth is part of the look: no invented customers, logos, testimonials or metrics; every mockup is labelled "Demo content" or "Example values"; platform icons appear only to name integrations.

Public pages sit inside `.site` (Geist, indigo focus ring, inline-link styling); dashboard pages sit inside `Shell`, which sets `.app` and gives filter strips, key-value rows and tables their shape. The dashboard's `:root` names (`--primary`, `--muted`, `--border`, `--card` and friends) carry the same values as the `@theme` colour tokens. Light theme only.

**Key Characteristics:**
- Ink hero with slow indigo/violet glow and a built, labelled product mockup; light paper body with white rounded cards.
- One indigo (#4f46e5) for actions and links; the signature gradient (indigo → violet → coral → sun) for brand moments only.
- Geist for everything; Geist Mono for times, figures and code, with tabular numerals.
- Rounded shapes, hairline rings, soft layered shadows; a gradient ring marks the featured item.
- Status is always a soft pill with an icon and a word, never colour alone.
- Motion is slow and singular: glow drift, one beam and one Publishing → Published flip, small hover lifts.

## Colors

Cool ink and paper neutrals, one electric indigo for action, and a warm-ending signature gradient reserved for brand moments.

### Primary
- **Electric Indigo** (#4f46e5): primary buttons, site CTAs, links, focus rings, active icon in the sidebar, chart accents. Hover and pressed text sit on **Indigo Deep** (#4338ca).
- **Indigo Wash** (#eef0ff): active nav pill, active filter tab, next-departure chip, info notice, inline `code` background, scheduled pill.

### Secondary (gradient stops)
- **Violet** (#8b5cf6): second gradient stop; hero and CTA-band glow; the Publishing pill's tone family (#f3efff / #5b3fc4); AI labels.
- **Coral** (#ff7a59): third gradient stop. Its glow variant **Coral Glow** (#ff8a6a) appears once, low behind the hero mockup.
- **Sun** (#ffc83d): final gradient stop only; never used alone.

### Neutral
- **Ink** (#0b1020): all primary text, the hero band, footer, enterprise panel and CTA band.
- **Ink Soft** (#4b5470): supporting copy and inactive tab text (7.6:1 on white).
- **Ink Faint** (#6a7290): labels, table heads, captions, placeholders (4.8:1 on white).
- **Mist** (#c9cfe3): body text on ink (12:1).
- **Paper** (#f7f8fc): page ground, band backgrounds, row hover. **Surface Muted** (#f3f4fa): tab hover.
- **Card** (#ffffff): every card, input and the sidebar.
- **Line** (#e6e8f0): hairline rings, dividers, card header rules. **Line Strong** (#cfd3e3): ring on hover.

### Status
- **OK** (#15803d on #e8f6ee), **Warn** (#a16207 on #fdf4e3), **Bad** (#c2261c on #fdeeec). Each pill also carries a 1px inset ring one step darker than its tint.

### Named Rules
**The Signature Gradient Rule.** The gradient (100deg: indigo 0%, violet 38%, coral 72%, sun 100%) is for brand moments only: the brand mark, the "Publish everywhere." headline text (a lightened variant #a5b4fc → #c4b5fd → #ffb199 → #ffe08a for the ink ground), step badges, the featured plan ring, chart bars, workspace avatars, welcome progress and the footer hairline. Actions are never gradient; they are solid indigo.

**The Cool Glow Rule.** Glows are indigo or violet. Coral glows only once, low behind the hero mockup, at 30% opacity with `mix-blend-mode: screen`, so it adds light rather than tint and nothing reads rust-brown.

**The Reserved Red Rule.** Bad red marks failure states, errors and the error notice. The only red fill is the `destructive` button, used solely for typed-confirmation deletes.

## Typography

**Sans:** Geist (`--font-geist`, fallback ui-sans-serif, system-ui). Large, tight, semibold headings; comfortable body.
**Mono:** Geist Mono (`--font-geist-mono`, fallback ui-monospace, Cascadia Code). Times, counts, figures and `code`, always with tabular numerals.

### Hierarchy
- **Display** (600, 44px → 60px at sm → 76px at lg, 1.02, -0.04em): the homepage h1 only.
- **Headline** (600, 36px → 48px at sm, 1.08, -0.03em, balanced): section h2s on public pages.
- **Page Title** (600, 24px → 30px at sm, -0.03em): dashboard h1, named after the active nav entry.
- **Card Title** (600, 15px, -0.01em): dashboard card headings; homepage card titles step up to 16–18px.
- **Lead** (400, 18px, 32px line): hero and section intro paragraphs, Mist on ink, Ink Soft on paper.
- **Body** (400, 15px, 24–28px line, prose max 65ch): supporting copy.
- **Body Small** (14px): dashboard cells, descriptions, notices, form text, buttons.
- **Label** (500, 12px; 11px inside mockups): table heads, key-value labels, nav group labels, status pills, captions. Sentence case, no tracking, no caps.
- **Figure** (600, 44px, -0.03em): plan prices.
- **Mono Time** (Geist Mono 600, 20px for a post row's lead time, 24px for the Posts summary counts, 14px for platform-line times): tabular.

## Layout

Content width is `max-w-6xl` (1152px) with 16px gutters on phones and 24px from 640px; the dashboard main column adds 40px side padding and 40px top padding at 1024px. Breakpoints are Tailwind defaults (640, 768, 1024, 1280). Public sections alternate the ink hero, paper bands and white cards; the homepage body uses a bento grid of feature cards with mini visuals and a three-step how-it-works row.

The dashboard frame is a 256px white sidebar from 1024px; below that a translucent sticky top bar holds the wordmark and a pill Menu button that opens a rounded drawer with the workspace switcher at the top. Cards stack with 24px gaps; card bodies pad 20px (24px from 640px). A table that is the first child of a card body sits flush under the card header (negative top margin matching the body padding); tables elsewhere keep normal spacing. Under 640px tables stack into labelled, left-aligned rows (labels drawn from the table head).

### Named Rules
**The Needs Action First Rule.** The Posts board opens with a one-line summary (Geist Mono counts: needs action, scheduled, published today), then a "Needs action" band (Bad Soft) above everything else. Each post row leads with its time (88px column, Geist Mono over the day), lists platform lines with icons, marks the next departure as an indigo chip, and shows the error reason directly under the status.

**The Flat Rows Rule.** Inside a card, details are flat label-over-value fields separated by space only (4px vertical padding, no border): a 12px label in Ink Faint over a 15px semibold tabular value, so the first row lines up under the card header at any column count. Never tiles, nested cards or per-field rules.

## Elevation & Depth

Layered and soft: white surfaces lift off paper with a hairline ring plus a low two-part shadow; overlays and showcase panels lift further; the hero mockup floats on an indigo glow.

**Shadow Vocabulary**
- **soft** (`0 1px 2px rgb(11 16 32 / 0.05), 0 4px 16px -4px rgb(11 16 32 / 0.08)`): cards, inputs, secondary buttons, the Posts summary, plan cards.
- **lift** (`0 2px 4px rgb(11 16 32 / 0.06), 0 24px 48px -16px rgb(11 16 32 / 0.22)`): menus, mobile drawer, mockup panels, bento hover.
- **glow** (`0 30px 80px -20px rgb(79 70 229 / 0.55)`): the hero mockup frame only.
- **Indigo button shadow** (`0 6px 16px -8px rgb(79 70 229 / 0.8)`; site CTA `0 8px 20px -8px rgb(79 70 229 / 0.7)`): under primary buttons. The featured plan carries `0 24px 60px -24px rgb(79 70 229 / 0.45)`.

Translucency is limited to chrome over content: the sticky site header and dashboard top bar (`backdrop-blur-xl`), the hero mockup frame and auth preview panel on ink.

## Shapes

Everything is rounded. Inline `code` and the next-departure chip use 6px; buttons, inputs, nav items use 8px; notices, workspace switcher and small inner panels use 12px; dashboard cards and drawers use 16px; public cards, plan cards and bento tiles use 24px; the CTA band uses 32px and the hero mockup frame 28px outside / 22px inside. Pills (status, filter tabs, site CTAs, header links, the signup field from 640px) are fully round. The brand mark is a 28% squircle. Borders are 1px hairline rings (`ring-1 ring-line`), inset on pills and notices.

**The Gradient Ring Rule.** A featured or invitational item (the Team plan, the "create workspace" panel) gets a 1px gradient border (`.gradient-ring`: indigo → violet → coral at 120deg over a white padding box) instead of a grey ring. One per view.

## Components

### Buttons
Solid, compact and quiet. Dashboard `Button`: 36px high, 14px horizontal padding, 8px radius, 14px semibold. **Primary** is indigo with the indigo shadow, Indigo Deep on hover. **Secondary** is white with a Line ring and soft shadow; hover turns the ring Line Strong and the fill Paper. **danger** (reversible removals: disconnect, revoke, leave) renders exactly as secondary. **destructive** (red fill, #a51f17 hover) is only for typed-confirmation deletes. All press down 1px on `:active`; disabled is 50% opacity. Public `CtaLink` is the pill version (40px, 48px at lg size) and lifts 1px on hover; a `light` variant (white on ink) and `ghost-dark` (white ring on ink) serve dark grounds.

### Inputs
40px white fields with an 8px radius, Line ring and soft shadow; hover ring Line Strong; focus a 2px indigo ring. Labels sit above in 14px medium Ink. The public signup is one white (or translucent on ink) container holding the field and an indigo Start free button, stacked on phones and a single pill from 640px.

### Status Pills
The site `StatusPill` and dashboard `MarkedLabel` share one look: a full-round pill, 12px medium text, 2px × 10px padding, a 1px inset ring, and a 12px icon before the exact word. Tones: scheduled/waiting (indigo wash, clock), publishing/active (violet wash, live dot), published (ok, tick), failed and needs review (bad, exclamation), draft/cancelled (grey, dot), in review (warn, dashes on site). A dark variant tints each tone on ink. Neutral `Badge` tags (role, "you", "AI assisted") are grey pills without an icon, meaning "not a state".

### Cards
White, 16px radius, Line ring, soft shadow. Optional header with a 15px title, 14px description and actions, separated by a hairline. Notices are 12px-radius tinted boxes with an icon and a leading word ("Note:", "Problem:", "Done:").

### Navigation
Dashboard sidebar: white, groups under 12px Ink Faint labels, items 36px with an icon and 14px medium text; the active item is an Indigo Wash pill with Indigo Deep text and an indigo icon. Workspace switcher: a Paper box with a ring showing name and role. Filter strips: pill tabs, the active one Indigo Wash and semibold. Site header: sticky, translucent (white on paper pages, ink on the hero), pill nav links, Sign in and a Start free pill.

### Signature: Hero Mockup
A 28px-radius translucent frame on the glow shadow containing a gradient-dark inner panel: a Notion-style content table, a connector with a single travelling beam, and platform post previews with platform icons. One post flips Publishing → Published once. Captioned "Demo content".

### Signature: Posts Board
See The Needs Action First Rule: summary line, Needs action band, time-first rows in Geist Mono, platform icons, the indigo next-departure chip, error reason under the status.

## Do's and Don'ts

### Do:
- **Do** wrap public pages in `.site` and dashboard pages in `Shell` (`.app`), and build dashboard pages from the `ui.tsx` primitives so tables stack on phones and cards keep one shape.
- **Do** draw every state as a pill with an icon and its word through `StatusPill`, `MarkedLabel`, `StateLabel` or a toned `Badge`.
- **Do** use solid indigo (#4f46e5) for every action and link, and reserve the signature gradient for brand moments.
- **Do** keep glows indigo or violet; coral glow (#ff8a6a) only low behind the hero mockup with `mix-blend-mode: screen`.
- **Do** set times, counts and figures in Geist Mono or with tabular numerals.
- **Do** show details as flat label-over-value fields separated by space, and lead post rows with the time, needs-action rows first.
- **Do** label every mockup "Demo content" or "Example values", and show platform icons only to name integrations.
- **Do** wrap every animation in `prefers-reduced-motion: reduce` handling that shows the end state.

### Don't:
- **Don't** show a state as colour alone, or invent a status name outside the Notion contract.
- **Don't** fill a button red unless it confirms a typed delete; reversible removals use `danger` (secondary look).
- **Don't** invent customers, logos, testimonials, metrics or "early access" claims.
- **Don't** put tiles or nested cards inside a card.
- **Don't** hide content behind scroll-triggered reveals; everything is visible without scrolling into view.
- **Don't** loop or repeat the hero beam and flip; glow drift is the only continuous motion.
- **Don't** make actions gradient, or use sun or coral as text or a solid fill on their own.
