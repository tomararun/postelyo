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
  alarm-hover: "#a8221a"
  alarm-tint: "#fdf0ee"
  alarm-ink: "#7d1a12"
  go: "#1d7a3a"
  go-tint: "#edf7f0"
  go-ink: "#14552a"
  ground: "#eef1f5"
  panel: "#ffffff"
  row-hover: "#f5f7fa"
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
  page-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  card-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: "28px"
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
  body-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "24px"
  value:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "24px"
    fontFeature: "tnum"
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
  row-time:
    fontFamily: "Archivo Narrow, Archivo, ui-sans-serif, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1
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
  card-pad: "20px"
  card-pad-sm: "24px"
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
  button-destructive:
    backgroundColor: "{colors.alarm}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-destructive-hover:
    backgroundColor: "{colors.alarm-hover}"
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
  input-field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "40px"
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
  dashboard-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.navy}"
    typography: "{typography.card-title}"
    rounded: "{rounded.none}"
    padding: "20px"
  nav-item:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
    height: "40px"
  nav-item-active:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.panel}"
  filter-tab:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
    height: "32px"
  filter-tab-active:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.panel}"
  badge-neutral:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "2px 6px"
  band:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    padding: "8px 20px"
  band-alarm:
    backgroundColor: "{colors.alarm-tint}"
    textColor: "{colors.alarm-ink}"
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

The material is flat enamel and printed rules. Corners are square, rows are separated by hairlines, panels are outlined rather than lifted, and the one bit of motion is a single status flip on the board, the way a split-flap sign changes a line. Status is never a colour on its own: every Postelyo status is the exact word plus a drawn shape marker.

One world covers the public site (inside `.site`) and the dashboard (inside `.app`, set by `Shell`). The dashboard is the same board in a light and calm register: white panels on the cool ground, navy actions, time-first rows, and the navy board itself kept for the public site. The dashboard's `:root` names (`--primary`, `--muted`, `--border` and friends in `globals.css`) are kept as aliases and now carry Station board values; Archivo is the only sans.

**Key Characteristics:**
- Navy board, yellow times, white enamel panels on a cool ground.
- Archivo for headlines and UI; Archivo Narrow for board rows, times, labels and figures, with tabular numbers.
- Square corners everywhere; outlines and hairline rules instead of shadows.
- Status is always word plus shape marker, via one component.
- One motion moment: the board flip.

## Colors
A two-ground signage palette: navy board and light cool ground, with yellow as the only accent and red held back for alarms.

### Primary
- **Board Navy** (#0d2240): the departures board, dark sections (platforms, close, footer, enterprise strip), primary buttons, outlines, the active nav item and filter tab, the 2px header rule on dashboard panels, body text on light grounds, and the native `accent-color` for radios and checkboxes. Hover for navy buttons is **Navy Lift** (#1a3561).
- **Board Stripe** (#12294b): the alternating (odd) row fill on navy tables.
- **Board Rule** (#27446f): hairlines between rows on navy.

### Secondary
- **Signal Yellow** (#ffcc00): board times, the header-plate underline (2px), footer column heads, the "on time" headline plate, Notion property plates, the final stop marker, the yellow CTA on navy (hover #ffd633), the icon of the active dashboard nav item, the next-departure time plate and the in-flight attempt marker in the dashboard, link-underline hover in the dashboard, selection highlight, and the focus ring on navy.

### Tertiary (status)
- **Alarm Red** (#c8291d): alarm states and errors (Failed, Partially failed, Needs review, Needs re-authorization, Validation error, revoked, error messages) and the error notice border. On the board an alarm is a red plate with white text. Error notices and the "Needs action" band use a pale tint (#fdf0ee) with deep red ink (#7d1a12). The one fill outside alarms is the `destructive` button (hover #a8221a).
- **Departed Green** (#1d7a3a): done states (Published, Published late, posted) on light grounds and the success notice border; success notices use #edf7f0 with #14552a ink. On navy the done colour is **Board Green** (#8fe3a2).

### Neutral
- **Cool Ground** (#eef1f5): the page ground on public pages and the dashboard, featured plan card, notion-card key column, even rows in the pricing comparison, hover on menus, nav items and secondary buttons, the neutral Badge, the "Everything else" band, inline `code`.
- **Enamel White** (#ffffff): panels, cards, sections, inputs, the header bar and the dashboard side rail.
- **Row Hover** (#f5f7fa): hover fill on dashboard table rows only.
- **Hairline** (#d3d9e2): rules between rows and sections on light grounds, the 1px outline of dashboard panels and the rail, the gap colour in the plan grid.
- **Secondary Ink** (#3a4d68): supporting copy, labels, table heads, nav group labels and links at rest on light grounds.
- **Placeholder** (#5a6a80): input placeholders only.
- **Board Muted** (#a9bad3): column heads, secondary copy and the Demo tag on navy; Cancelled status on the board.
- **Board Text** (#d6e0ee): platform and Notion-status cells on navy.

Note: the direction contract named red as #e2382b; the build ships #c8291d, which holds about 5.5:1 against white both as text and as a plate under white text. The build is the record.

### Named Rules
**The Plate Rule.** Signal yellow is never text on a light ground. On white or ground it appears only as a plate behind navy text, a bar, an underline, an icon on a navy plate, or a marker fill; as text it lives on navy only.

**The Reserved Red Rule.** Red text and fills mark alarm states and errors only, plus the error notice and band that explain them. The single exception is the `destructive` button (red fill, white text), used only for typed-confirmation deletes (delete account, delete workspace). Reversible removals (`danger`: disconnect, revoke, leave) render as navy secondary buttons. Nothing decorative is red.

## Typography
**Display Font:** Archivo (fallback ui-sans-serif, system-ui, sans-serif), loaded through `next/font/google` as `--font-archivo` and mapped to Tailwind's `font-sans` and `font-display`. A sturdy grotesque that reads like signage at heavy weights; it is the body face on both the site and the dashboard.
**Board Font:** Archivo Narrow (fallback Archivo, ui-sans-serif, sans-serif), `--font-archivo-narrow`, Tailwind `font-narrow`. The condensed face for board rows, times, table heads, band labels, prices, counts and caps labels; numbers use tabular figures (`.tnum`).

### Hierarchy
- **Display** (800, 44px mobile to 76px at xl, line-height 0.98, -0.03em): public page h1s only. The homepage h1 carries a yellow plate on "on time".
- **Headline** (800, 36px to 60px, line-height 1.02, -0.025em): public section h2s; often paired with a 18px lead at max-w-2xl.
- **Page title** (800, 28px mobile to 34px from 640px, line-height 1.25, -0.025em): the dashboard h1, named after the active nav entry.
- **Title** (700, 20 to 24px, -0.01em): stop titles, feature terms, FAQ questions (18px, 600) on the site.
- **Card title** (700, 18px, -0.01em): dashboard panel and section headings.
- **Body** (400, 16px/28px; lead 18px/28px; legal 17px/32px; max 68ch for prose): supporting copy in Secondary Ink. The dashboard runs 16px for post titles and empty states and 14px (24px line) for table cells, descriptions, notices and form text.
- **Value** (Archivo 600, 16px, tabular): values in dashboard key-value rows; they hold names, emails and URLs as often as numbers, so they stay in Archivo, not Narrow.
- **Board title** (Narrow 700, 28 to 32px, 0.04em, caps): "DEPARTURES".
- **Board time / row** (Narrow 600, 24px and 22px on desktop, 22px and 18px on mobile, line-height 28px): time in yellow, post title in white.
- **Row time** (Narrow 700, 24px, line-height 1, tabular): the lead time of each dashboard post row and the inline counts of the Posts summary line; publication times under it are Narrow 700 16px.
- **Figure** (Narrow 700, 48px, -0.01em, tabular): plan prices; timeline times at 20px bold.
- **Label** (Narrow 600 to 700, 12px, 0.12em to 0.14em, uppercase): table column heads, band labels, footer column heads, notice words (Note / Problem / Done), the Demo tag. Plain 12px 600 Archivo in Secondary Ink is used for key-value terms, nav group labels and stacked-table cell labels.

The dashboard uses exactly these steps: 34/28, 18, 16, 14 and 12px.

## Layout
Public content sits in a 1280px container (`max-w-7xl`) with 16px gutters on mobile, 24px from 640px and 48px from 1024px. Sections stack full-bleed in alternating grounds (cool ground, white, navy) separated by a 1px Hairline, with 80px vertical padding rising to 112px at 1024px. Two-column compositions use asymmetric grids (`1fr` plus a 440 to 520px column, or `1fr 2fr` for FAQ) aligned to the bottom edge. Breakpoints are Tailwind defaults (640, 768, 1024, 1280). Board rows have 14px vertical padding and 28px side insets on desktop; below 768px the board collapses each row into a two-column grid with column heads moved to screen-reader only, so there is no horizontal scroll at 390px. The auth pages split the screen (navy board aside at 1.05fr, form at 1fr, form max 448px) and drop the aside below 1024px.

The dashboard frame is a 256px white side rail (wordmark, workspace switcher, grouped nav, account links under a Hairline) beside a 1152px content column (`max-w-6xl`) with 16px, 24px and 40px gutters and 24px gaps between panels. Panels pad 20px, 24px from 640px. Below 1024px the rail becomes a 56px sticky top bar holding the wordmark and a Menu button labelled with the current page's name; it opens a drawer under the bar with the workspace switcher, the nav and the account links. Below 640px tables stack: the head moves to screen-reader only and each cell shows its column name as a 12px label above its value.

**The Time First Rule.** A dashboard row about a post starts with when it departs: an 88px time column (Narrow tabular time over the day) before the title, and a 56px time column before each platform line. Rows that need a person come first under a "Needs action" band.

## Elevation & Depth
Flat. Depth comes from the two grounds (navy against cool ground and white) and from outlines and rules. Public panels, cards, inputs and the pricing table carry a 1.5px navy border. Dashboard panels are the calm variant, adopted for the "light and calm" steer: a 1px Hairline outline with a 2px navy rule under the panel header (the workspace list carries the same 2px navy rule on top). Inputs, the workspace switcher, the Menu button and the setup prompt keep the 1.5px navy border in the dashboard too.

**Shadow Vocabulary**
- `0 12px 28px -10px rgb(13 34 64 / 0.35)` (`--shadow-raised`): menus that overlay the page only, the public mobile dropdown and the dashboard mobile drawer.

**The Hairline Rule.** Rows are separated by 1px rules (Hairline on light, Board Rule on navy), never by gaps, cards or shadows. Heavier rules are deliberate: 2px yellow under a board header, 2px navy under a dashboard panel header and over each key-value field, 1px navy under table heads, 2px navy over the FAQ list, 3px navy over each feature term, a 3px navy line through the attempt timeline.

## Shapes
**The Square Corner Rule.** Every corner is square (0px): buttons, inputs, plates, cards, notices, badges, filter tabs, nav items, the board, the wordmark plate and the stop markers (25px squares with a 3px navy border on the site, 19px in the attempt timeline; filled yellow for the current or final stop). No pills, no rounding.

Recurring forms: the plate (a solid rectangle behind text: yellow behind navy, navy behind white, red behind white on the board), the outlined panel, the timetable row, and the line-with-stops (a 3px navy track: the site journey, and the dashboard attempt timeline where in flight is yellow, success navy and error white). Icons are drawn inline as SVG strokes with square caps.

## Components

### Status Label (signature)
The status word and its shape marker, always together. `MarkedLabel` renders a word in 600 weight after a 12px SVG marker with a 6px gap, sentence case, unboxed. Five marker kinds: wait (ring), active (half disc), done (disc with tick), alarm (diamond with bar), off (struck ring). On light grounds: navy, navy, Departed Green, Alarm Red, Secondary Ink. On the board: white, Signal Yellow, Board Green, a red plate with white text and 8px side padding, Board Muted. Cut-outs inside markers use `--status-cut` set to the ground beneath.
- `StatusLabel` draws the exact Notion status words (Awaiting schedule, Scheduled, Publishing, Published, Published late, Failed, Needs review, Needs re-authorization, Validation error, Cancelled).
- `StateLabel` maps internal post and publication states to words for people: `blocked` is Needs re-authorization, `ambiguous` is Needs review, `retry_wait` is Retrying, `partially_failed` is Partially failed; unknown states are humanized with a wait marker.
- `Badge` has two jobs kept apart: `neutral` is a plain tag for things that are not states (a role, "AI assisted", a click count), 12px 600 Secondary Ink on Cool Ground with 6px by 2px padding; `success` / `warning` / `danger` are states and render exactly like a Status Label (done, active, alarm markers; 14px).

**The Word and Shape Rule.** A state is shown as its word plus a shape marker, never as colour alone and never as a coloured box; one marker component draws every state, and a boxed tag only ever means "not a state".

### Departures Board (signature, public site)
Navy panel. A header plate (DEPARTURES in board-title type, the Notion database name in Board Muted, an outlined Demo tag, a yellow tabular clock) sits over a 2px yellow rule. Columns: Time, Post, Platform, Notion status (from 1024px), Postelyo status. Rows alternate navy and Board Stripe with Board Rule hairlines; optional notes under a post title in 14px Archivo, Board Muted. Demo content is labelled Demo and captioned for screen readers. A smaller version (three rows, no header plate) fills the auth aside.

### Posts Board (signature, dashboard)
The departures board in its calm light form. A summary line in a Hairline-outlined white strip gives counts as inline Narrow 24px figures followed by words ("2 need action", "5 scheduled", "12 published"); the need-action figure turns Alarm Red only when above zero. The Posts panel carries filter tabs in its header and lists posts in bands: a "Needs action" band (Label type on alarm tint, alarm ink) first, then "Everything else" (Label type on Cool Ground) when both exist. Each row: a Row-time time with the day under it, the post title (16px bold), "In Notion: <status>" and an optional neutral badge, the post's StateLabel at right, validation errors in red, then one line per platform (time, platform and account, StateLabel, the error reason under it, Details and View post links). The earliest waiting departure's time sits on a yellow plate, announced as "(next departure)" for screen readers.

### Buttons
Square, 600 weight, no border radius, `active` nudges down 1px, colour transitions on hover, 50% opacity when disabled.
- **Primary** navy with white text, 40px tall at 16px padding (14px text in the dashboard, 15px on the site), or 52px tall at 24px padding (16px text); hover Navy Lift.
- **Secondary** white with a 1.5px navy border and navy text; hover Cool Ground. The `danger` variant (reversible removals) renders identically.
- **Destructive** Alarm Red fill with white text, hover #a8221a; only for typed-confirmation deletes.
- **Link** navy text with a 1.5px underline at 4px offset; on hover the underline turns yellow and 3px thick.
- **Signal** yellow with navy text, used only on navy grounds; hover #ffd633.
Focus: a 3px navy outline at 2px offset (yellow on navy).

### Inputs
The site's email field: 52px tall, white, 1.5px navy border (white border on navy), 16px navy text, 16px side padding, placeholder #5a6a80; a 14px 600 Secondary Ink label above and a 14px hint below; on wide screens the field and its submit button join edge to edge. Dashboard fields (`Input`, `Select`): 40px tall, 1.5px navy border, 12px side padding, 14px navy text, 14px 600 Secondary Ink label 6px above. Radios and checkboxes are native, tinted navy through `accent-color`. Focus shows a 3px outline (navy, or yellow on navy) at 2px offset.

### Navigation
Public: a sticky white header, 64px tall, with a 1px Hairline beneath: wordmark at left, plain 15px links in Secondary Ink that turn navy and underline (6px offset) on hover, Sign in as a text link and Start free as a primary button at right. Below 768px the links move into a 40px square outlined menu button that opens a 224px navy-outlined dropdown with 48px rows. The wordmark is a 32px navy plate with a white narrow "P" and a 3px yellow bar near its base (colours swap on navy), followed by "Postelyo" in 800 weight. The footer is navy with yellow caps column heads and white links.

Dashboard: the side rail lists nav items in groups (Content, Workspace, Platform; Account outside a workspace) under 12px 600 Secondary Ink group labels. Items are 40px min, 15px 600 navy with a Secondary Ink icon; hover Cool Ground; the current item is a navy plate with white text and a yellow icon. The workspace switcher above is a 1.5px navy outlined block with the workspace name (14px bold) and role (12px), linking to the workspace list. On phones the Menu button (40px, 1.5px navy border) names the current page and becomes Close when open; the drawer has a 2px navy bottom rule and the raised shadow, and closes when a link is followed.

Filter strips (Posts states, Analytics ranges): square tabs, 32px min, 14px 600 Secondary Ink with a transparent 1px border; hover draws a navy border; the active tab is a navy plate with white text.

### Cards and panels
Outlined, never lifted. Public plan cards sit in a 1px-gap grid on Hairline inside a 1.5px navy border (1, 2 then 4 columns); each has 24px padding, the plan name in 24px Narrow bold, the price in figure type, a Hairline over the feature list, and a square-capped navy check per line. The featured plan (Team) uses Cool Ground and a primary button. Enterprise sits beneath as a navy strip with the Signal button. Notion property cards are definition lists in a 1.5px navy border: key column in Cool Ground and Narrow type, values in white.

Dashboard `Card`: white with a 1px Hairline outline; an optional header (card title, 14px Secondary Ink description, actions at right) over a 2px navy rule; body padded 20px (24px from 640px) with 16px between blocks.

### Tables and key-value rows
`Table` heads use the Label type in Secondary Ink over a 1px navy rule; rows are 14px text divided by Hairlines, padded 12px by 20px (24px from 640px), with Row Hover on hover. Below 640px each row stacks into labelled lines (see Layout). Key-value rows (`dl.grid` inside `.app`) put a 2px navy rule over each field, a 12px 600 Secondary Ink term, and the value in Value type, wrapping long URLs anywhere.

### Notices
1.5px border, 12px by 16px padding, 14px text, square, with a small leading icon. Each begins with a caps Label word (Note, Problem, Done) so the meaning is in words first. Info: Hairline border on Cool Ground (`role="status"`); error: Alarm Red border on #fdf0ee with #7d1a12 ink (`role="alert"`); success: Departed Green border on #edf7f0 with #14552a ink. The local-development link notice is a yellow plate with a navy border and a navy button.

### Motion: the board flip
The one authored motion. After 2.2s the board clock turns 08:29 to 08:30 and the Publishing row's status flips to Published once: `board-flip`, 520ms, `cubic-bezier(0.16, 1, 0.3, 1)`, a rotateX half turn through 90deg with opacity dipping to 0.2, origin 50% 55%. Under `prefers-reduced-motion: reduce` the end state is rendered immediately and the animation is removed. The change is announced once through a polite live region. Small affordances are not authored moments: colour transitions on links, buttons and nav items, the 1px press, the 2px nudge of the workspace-list arrow on hover, and the FAQ plus rotating 45deg when open.

**The One Flip Rule.** Only the row whose status changes moves, once; reduced motion shows the end state.

## Do's and Don'ts

### Do:
- **Do** wrap every public page in `.site` and every dashboard page in `Shell` (`.app`), so each gets Archivo, navy text and the navy focus ring.
- **Do** draw every state with the shared marker (`StatusLabel`, `StateLabel`, or a toned `Badge`): the word in sentence case plus its shape.
- **Do** keep every corner square (0px) and separate rows with 1px rules (#d3d9e2 on light, #27446f on navy).
- **Do** put yellow (#ffcc00) on navy as text, or behind navy text as a plate on light grounds.
- **Do** set times, prices and counts in Archivo Narrow with tabular numbers, and lead dashboard post rows with the time.
- **Do** outline public panels with a 1.5px navy (#0d2240) border, and dashboard panels with a 1px Hairline plus a 2px navy header rule, instead of lifting them.
- **Do** set table heads and band labels in the Label type (Archivo Narrow, 12px, 0.12em, caps), and start every notice with its caps word (Note, Problem, Done).
- **Do** build dashboard pages from the `ui.tsx` primitives so tables stack on phones and panels keep one shape.
- **Do** label demo content as Demo or "example".

### Don't:
- **Don't** show a state as colour alone or as a coloured box, or invent a status name the Notion contract does not have.
- **Don't** use alarm red (#c8291d) for anything other than alarm states, errors and their notices, except the `destructive` button on typed-confirmation deletes.
- **Don't** set yellow (#ffcc00) text on white or Cool Ground (#eef1f5).
- **Don't** round corners, add gradients, glows or glassy blur, or add shadows beyond menus that overlay the page.
- **Don't** build a gradient hero with a floating dashboard screenshot, or icon-tile feature cards; features are timetable rows.
- **Don't** animate anything except the row whose status changes; never loop the flip.
- **Don't** add dashboard type sizes outside 34/28, 18, 16, 14 and 12px.
