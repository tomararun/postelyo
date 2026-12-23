---
name: Postelyo
description: Plan in Notion, publish everywhere. A station-board world where every post has a time, a platform and a status, and leaves exactly once.
colors:
  navy: "#0d2240"
  navy-2: "#12294b"
  navy-rule: "#27446f"
  navy-hover: "#1a3561"
  signal: "#ffcc00"
  signal-hover: "#ffd633"
  alarm: "#c8291d"
  alarm-tint: "#fdf0ee"
  alarm-ink: "#7d1a12"
  go: "#1d7a3a"
  go-tint: "#edf7f0"
  go-ink: "#14552a"
  ground: "#eef1f5"
  panel: "#ffffff"
  rule: "#d3d9e2"
  ink-2: "#3a4d68"
  placeholder: "#5a6a80"
  board-muted: "#a9bad3"
  board-text: "#d6e0ee"
  board-go: "#8fe3a2"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "76px"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "60px"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "28px"
  board-title:
    fontFamily: "Archivo Narrow, Archivo, ui-sans-serif, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  board-time:
    fontFamily: "Archivo Narrow, Archivo, ui-sans-serif, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "28px"
    fontFeature: "tnum"
  board-row:
    fontFamily: "Archivo Narrow, Archivo, ui-sans-serif, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "28px"
  figure:
    fontFamily: "Archivo Narrow, Archivo, ui-sans-serif, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  label:
    fontFamily: "Archivo Narrow, Archivo, ui-sans-serif, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "48px"
  row-y: "14px"
  section-y: "80px"
  section-y-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.navy-hover}"
  button-primary-lg:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.ground}"
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-signal-hover:
    backgroundColor: "{colors.signal-hover}"
  input-email:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "52px"
  departures-board:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.panel}"
    typography: "{typography.board-row}"
    rounded: "{rounded.none}"
  plan-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "24px"
  plan-card-featured:
    backgroundColor: "{colors.ground}"
  notice-info:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  notice-error:
    backgroundColor: "{colors.alarm-tint}"
    textColor: "{colors.alarm-ink}"
  notice-success:
    backgroundColor: "{colors.go-tint}"
    textColor: "{colors.go-ink}"
  signal-plate:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
---

# Design System: Postelyo

## Overview
**Creative North Star: "The Departures Board"**

Postelyo is drawn as station signage: the content calendar is a departures board, and every post has a time, a platform and a status, and leaves exactly once. Deep board navy carries the board and the dark chrome; signal yellow marks times and the one highlight; everything else sits on a light cool ground with white enamel panels. The world refuses the category default of a gradient hero with a floating dashboard screenshot and icon-tile feature cards: features are timetable rows under a heavy rule, platforms are plain words in a board table, and proof is product mechanics shown as labelled demo rows.

The material is flat enamel and printed rules. Corners are square, rows are separated by hairlines, panels are outlined rather than lifted, and the one bit of motion is a single status flip on the board, the way a split-flap sign changes a line. Status is never a colour on its own: every Postelyo status is the exact Notion word plus a drawn shape marker.

Scope: this system is shipped on the public site (homepage, pricing, sign-in, sign-up, welcome, goodbye, legal, OG image). The dashboard (`shell.tsx`, `nav.tsx`, `ui.tsx`, `app/w/**`) still renders the legacy indigo/Inter tokens on `:root` (`--primary` and friends in `globals.css`); those are pending migration in step B and are not part of this system.

**Key Characteristics:**
- Navy board, yellow times, white enamel panels on a cool ground.
- Archivo for headlines and UI; Archivo Narrow for board rows, times, labels and figures, with tabular numbers.
- Square corners everywhere; outlines (1.5px navy) and hairline rules instead of shadows.
- Status is always word plus shape marker, via one component.
- One motion moment: the board flip.

## Colors
A two-ground signage palette: navy board and light cool ground, with yellow as the only accent and red held back for alarms.

### Primary
- **Board Navy** (#0d2240): the departures board, dark sections (platforms, close, footer, enterprise strip), primary buttons, outlines, and body text on light grounds. Hover for navy buttons is **Navy Lift** (#1a3561).
- **Board Stripe** (#12294b): the alternating (odd) row fill on navy tables.
- **Board Rule** (#27446f): hairlines between rows on navy.

### Secondary
- **Signal Yellow** (#ffcc00): board times, the header-plate underline (2px), footer column heads, the "on time" headline plate, Notion property plates, the final stop marker, the yellow CTA on navy (hover #ffd633), selection highlight, and the focus ring on navy.

### Tertiary (status)
- **Alarm Red** (#c8291d): alarm statuses only (Failed, Needs review, Needs re-authorization, Validation error) and the error notice border. On the board an alarm is a red plate with white text. Error notices use a pale tint (#fdf0ee) with deep red ink (#7d1a12).
- **Departed Green** (#1d7a3a): done statuses (Published, Published late) on light grounds and the success notice border; success notices use #edf7f0 with #14552a ink. On navy the done colour is **Board Green** (#8fe3a2).

### Neutral
- **Cool Ground** (#eef1f5): the page ground for public pages, featured plan card, notion-card key column, even rows in the pricing comparison, menu hover.
- **Enamel White** (#ffffff): panels, sections, inputs, the header bar.
- **Hairline** (#d3d9e2): rules between rows and sections on light grounds; the gap colour in the plan grid.
- **Secondary Ink** (#3a4d68): supporting copy, labels and links at rest on light grounds.
- **Placeholder** (#5a6a80): input placeholders only.
- **Board Muted** (#a9bad3): column heads, secondary copy and the Demo tag on navy; Cancelled status on the board.
- **Board Text** (#d6e0ee): platform and Notion-status cells on navy.

Note: the direction contract named red as #e2382b; the build ships #c8291d, which holds about 5.5:1 against white both as text and as a plate under white text. The build is the record.

### Named Rules
**The Plate Rule.** Signal yellow is never text on a light ground. On white or ground it appears only as a plate behind navy text, a bar, or a marker fill; as text it lives on navy only.

**The Reserved Red Rule.** Alarm red marks Failed, Needs review, Needs re-authorization and Validation error, and the error notice that explains them. Nothing decorative is red.

## Typography
**Display Font:** Archivo (fallback ui-sans-serif, system-ui, sans-serif), loaded through `next/font/google` as `--font-archivo`. A sturdy grotesque that reads like signage at heavy weights.
**Board Font:** Archivo Narrow (fallback Archivo, ui-sans-serif, sans-serif), `--font-archivo-narrow`. The condensed face for board rows, times, table labels, prices and caps labels; numbers use tabular figures (`.tnum`).

Public pages opt in through the `.site` wrapper, which sets Archivo, navy text and turns off the dashboard's Inter feature settings.

### Hierarchy
- **Display** (800, 44px mobile to 76px at xl, line-height 0.98, -0.03em): page h1s only. The homepage h1 carries a yellow plate on "on time".
- **Headline** (800, 36px to 60px, line-height 1.02, -0.025em): section h2s; often paired with a 18px lead at max-w-2xl.
- **Title** (700, 20 to 24px, -0.01em): stop titles, feature terms, FAQ questions (18px, 600).
- **Body** (400, 16px/28px; lead 18px/28px; legal 17px/32px; max 68ch for prose): supporting copy in Secondary Ink.
- **Board title** (Narrow 700, 28 to 32px, 0.04em, caps): "DEPARTURES".
- **Board time / row** (Narrow 600, 24px and 22px on desktop, 22px and 18px on mobile, line-height 28px): time in yellow, post title in white.
- **Figure** (Narrow 700, 48px, -0.01em, tabular): plan prices; timeline times at 20px bold.
- **Label** (Narrow 600 to 700, 12px, 0.12em to 0.14em, uppercase): table column heads, footer column heads, notice words (Note / Problem / Done), the Demo tag.

## Layout
Content sits in a 1280px container (`max-w-7xl`) with 16px gutters on mobile, 24px from 640px and 48px from 1024px. Sections stack full-bleed in alternating grounds (cool ground, white, navy) separated by a 1px Hairline, with 80px vertical padding rising to 112px at 1024px. Two-column compositions use asymmetric grids (`1fr` plus a 440 to 520px column, or `1fr 2fr` for FAQ) aligned to the bottom edge. Breakpoints are Tailwind defaults (640, 768, 1024, 1280). Board rows have 14px vertical padding and 28px side insets on desktop; below 768px the board collapses each row into a two-column grid (time spanning two lines, then post, platform and status stacked) with column heads moved to screen-reader only, so there is no horizontal scroll at 390px. The auth pages split the screen (navy board aside at 1.05fr, form at 1fr, form max 448px) and drop the aside below 1024px.

## Elevation & Depth
Flat. Depth comes from the two grounds (navy against cool ground and white) and from outlines: 1.5px navy borders on panels, cards, inputs and the pricing table, and 1px Hairline rules between rows.

**Shadow Vocabulary**
- `0 12px 28px -10px rgb(13 34 64 / 0.35)`: the mobile menu dropdown only, so it separates from the page it overlays.

**The Hairline Rule.** Rows are separated by 1px rules (Hairline on light, Board Rule on navy), never by gaps, cards or shadows. Heavier rules are deliberate: 2px yellow under a board header, 2px navy over the FAQ list, 3px navy over each feature term.

## Shapes
**The Square Corner Rule.** Every corner is square (0px): buttons, inputs, plates, cards, notices, the board, the wordmark plate and even the journey-stop markers (25px squares with a 3px navy border, the last filled yellow). No pills, no rounding.

Recurring forms: the plate (a solid rectangle behind text: yellow behind navy, navy behind white, red behind white on the board), the outlined panel (1.5px navy), the timetable row, and the line-with-stops (a 3px navy track running vertically on mobile and horizontally from 1024px). Icons are drawn inline as SVG strokes with square caps (check, arrow, plus, menu).

## Components

### Status Label (signature)
The status word and its shape marker, always together. `StatusLabel` renders the exact Notion status name in 600 weight after a 12px SVG marker, with a 6px gap. Five marker kinds: wait (ring: Awaiting schedule, Scheduled), active (half disc: Publishing), done (disc with tick: Published, Published late), alarm (diamond with bar: Failed, Needs review, Needs re-authorization, Validation error), off (struck ring: Cancelled). On light grounds: navy, navy, Departed Green, Alarm Red, Secondary Ink. On the board: white, Signal Yellow, Board Green, a red plate with white text and 8px side padding, Board Muted. Cut-outs inside markers use `--status-cut` set to the ground beneath.

**The Word and Shape Rule.** A status is shown as its exact word plus a shape marker, never as colour alone; one component draws every status.

### Departures Board (signature)
Navy panel. A header plate (DEPARTURES in board-title type, the Notion database name in Board Muted, an outlined Demo tag, a yellow tabular clock) sits over a 2px yellow rule. Columns: Time, Post, Platform, Notion status (from 1024px), Postelyo status. Rows alternate navy and Board Stripe with Board Rule hairlines; optional notes under a post title in 14px Archivo, Board Muted. Demo content is labelled Demo and captioned for screen readers. A smaller version (three rows, no header plate) fills the auth aside.

### Buttons
Square, 600 weight, no border radius, `active` nudges down 1px, colour transitions on hover.
- **Primary** navy with white text, 40px tall at 16px padding (15px text), or 52px tall at 24px padding (16px text); hover Navy Lift.
- **Secondary** white with a 1.5px navy border and navy text; hover Cool Ground.
- **Signal** yellow with navy text, used only on navy grounds; hover #ffd633.
Focus: a 3px navy outline at 2px offset (yellow on navy).

### Inputs
The email field: 52px tall, white, 1.5px navy border (white border on navy), 16px navy text, 16px side padding, placeholder #5a6a80; a 14px 600 Secondary Ink label above and a 14px hint below. On wide screens the field and its submit button join edge to edge; on mobile they stack with an 8px gap. Focus shows a 3px outline (navy, or yellow on navy) at 2px offset.

### Navigation
A sticky white header, 64px tall, with a 1px Hairline beneath: wordmark at left, plain 15px links in Secondary Ink that turn navy and underline (6px offset) on hover, Sign in as a text link and Start free as a primary button at right. Below 768px the links move into a 40px square outlined menu button that opens a 224px navy-outlined dropdown with 48px rows. The wordmark is a 32px navy plate with a white narrow "P" and a 3px yellow bar near its base (colours swap on navy), followed by "Postelyo" in 800 weight. The footer is navy with yellow caps column heads and white links.

### Cards and panels
Outlined, never lifted. Plan cards sit in a 1px-gap grid on Hairline inside a 1.5px navy border (1, 2 then 4 columns); each has 24px padding, the plan name in 24px Narrow bold, the price in figure type, a Hairline over the feature list, and a square-capped navy check per line. The featured plan (Team) uses Cool Ground and a primary button; the others are white with secondary buttons. Enterprise sits beneath as a navy strip with the Signal button. Notion property cards are definition lists in a 1.5px navy border: key column in Cool Ground and Narrow type, values in white.

### Notices
1.5px border, 12px by 16px padding, 14px text, square. Each begins with a caps label word (Note, Problem, Done) so the meaning is in words first. Info: Hairline border on Cool Ground; error: Alarm Red border on #fdf0ee with #7d1a12 ink (`role="alert"`); success: Departed Green border on #edf7f0 with #14552a ink. The local-development link notice is a yellow plate with a navy border and a navy button.

### Motion: the board flip
The one authored motion. After 2.2s the board clock turns 08:29 to 08:30 and the Publishing row's status flips to Published once: `board-flip`, 520ms, `cubic-bezier(0.16, 1, 0.3, 1)`, a rotateX half turn through 90deg with opacity dipping to 0.2, origin 50% 55%. Under `prefers-reduced-motion: reduce` the end state is rendered immediately and the animation is removed. The change is announced once through a polite live region. Small affordances are not authored moments: colour transitions on links and buttons, the 1px press, and the FAQ plus rotating 45deg when open.

**The One Flip Rule.** Only the row whose status changes moves, once; reduced motion shows the end state.

## Do's and Don'ts

### Do:
- **Do** wrap every public page in `.site` so it gets Archivo, navy text and the navy focus ring.
- **Do** use `StatusLabel` for every Postelyo status, with the exact Notion status word and its shape marker.
- **Do** keep every corner square (0px) and separate rows with 1px rules (#d3d9e2 on light, #27446f on navy).
- **Do** put yellow (#ffcc00) on navy as text, or behind navy text as a plate on light grounds.
- **Do** set times, prices and counts in Archivo Narrow with tabular numbers.
- **Do** outline panels with a 1.5px navy (#0d2240) border instead of lifting them.
- **Do** label demo content as Demo or "example".

### Don't:
- **Don't** show a status as colour alone, or invent a status name the Notion contract does not have.
- **Don't** use alarm red (#c8291d) for anything other than Failed, Needs review, Needs re-authorization, Validation error and their error notice.
- **Don't** set yellow (#ffcc00) text on white or Cool Ground (#eef1f5).
- **Don't** round corners, add gradients, glows or glassy blur, or add shadows beyond the mobile menu dropdown.
- **Don't** build a gradient hero with a floating dashboard screenshot, or icon-tile feature cards; features are timetable rows.
- **Don't** animate anything except the row whose status changes; never loop the flip.
- **Don't** pull the legacy dashboard tokens (`--primary` #4f46e5, Inter, rounded cards, pill filters) into public pages; they are pending migration in step B.
