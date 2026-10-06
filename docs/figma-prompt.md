# Figma prompt: yasinskiy.se (final, concept A · Lab notebook)

Paste everything inside the fence into the Figma connector. The copy is the
live copy from `index.html`, so the frames can be implemented without
rewriting text. Markers in `[[...]]` are real gaps (see `PLACEHOLDERS.md`):
keep them visible as placeholder text and don't invent content for them.

**Generated file (2026-10-06):** https://www.figma.com/design/ikFkMMfQhXRTWlgeXOtnSw
- *Components* page: Button, Nav link, Status chip, Section label, Tag chip,
  Row item, Experiment entry (Type × Device), Build card, Metric cell,
  Portrait, Header (Desktop / Mobile closed / Mobile open).
- *Pages* page: Desktop 1280 Light/Dark, Tablet 768 Light, Mobile 360
  Light/Dark, Mobile 360 Menu open.
- Variables: `Color` (Light/Dark, 10 tokens), `Spacing` (4–144, radius);
  21 text styles. Body font is **Inter** (Inter Tight isn't available in
  Figma, so the site switched to Inter too).

Token source: `design-concepts/tokens.css` → `[data-concept="a"]`.
Live reference: `design-concepts/index.html?concept=a`.

---

```
Design a single-page personal website for Dmitriy Yasinskiy, a product
marketing manager in Stockholm who is looking for his next role.

────────────────────────────────────────
1. GOAL AND AUDIENCE
────────────────────────────────────────
The page is not a CV and not a service menu. It shows work in motion:
experiments he is running now, what he built with his own product-marketing
operating system (P2000 OS), and outcomes from companies he worked at.

Primary reader: hiring managers and founders evaluating a senior product
marketer. Secondary: teams wanting a one-off consultation.
In 10 seconds they should get it: he positions and launches products,
thinks in experiments, and builds his own tools.

There is exactly ONE call to action anywhere on the page:
"Request a consultation" → https://calendar.app.google/MUrYiEqL3NLDb85x6
It appears three times (header, hero, closing section). No other buttons.

────────────────────────────────────────
2. DESIGN SYSTEM: "LAB NOTEBOOK"
────────────────────────────────────────
Character: an editorial research notebook. Calm, precise, typographic.
Serif headlines carry the voice, monospace labels carry the data, hairline
rules carry the structure. Lots of air. No decoration that isn't
information.

Create these as Figma variables in a "Color" collection with two modes,
Light and Dark:

  token            Light      Dark       use
  bg               #F1F2EE    #111315    page background (cool paper)
  surface          #FAFBF8    #171A1C    cards, portrait/screenshot fill
  ink              #16181A    #E6E8E4    headings, body, primary button fill
  muted            #5C6166    #9AA0A5    secondary text, labels
  rule             #D3D7D0    #2A2E31    hairlines, borders, chip outlines
  accent           #2B4A8C    #93AAE6    one accent word per headline,
                                         metric numbers, focus ring
  on-ink           #F1F2EE    #111315    text on the primary button (= bg)
  status/running   #2B4A8C    #93AAE6
  status/learned   #3C6B3F    #8DC08F
  status/paused    #7A6A45    #C9B282

Every text/background pair must meet WCAG AA in both modes.

Typography (fonts: Newsreader, Inter, JetBrains Mono; no others):

  style           font / weight           desktop   mobile   line   tracking
  display/h1      Newsreader 500          80px      42px     1.02   -2%
  display/h2      Newsreader 500          48px      32px     1.05   -2%
  display/h3      Newsreader 500          22px      20px     1.2    -1%
  accent word     Newsreader 400 Italic   (inherits h1/h2 size), color accent
  metric          Newsreader 500          56px      40px     1.0    -2%
  body/lg         Inter 400               20px      18px     1.55   0
  body            Inter 400               19px      17px     1.55   0
  body/sm         Inter 400               15px      15px     1.5    0
  label           JetBrains Mono 500      12px      12px     1.3    +14%, UPPERCASE
  label/sm        JetBrains Mono 500      11px      11px     1.3    +10%, UPPERCASE
  button          JetBrains Mono 500      13px      13px     1      +8%, UPPERCASE

Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.
Layout: max content width 1160px; gutter 40px desktop, 24px tablet, 16px
mobile. Desktop sections use a 12-column grid: section label in columns
1–3, content in columns 4–12. Tablet and mobile stack to one column.
Section vertical padding: 144px desktop, 96px tablet, 64px mobile.
Radius: 0 everywhere. Borders: 1px solid rule. No shadows, no gradients.

────────────────────────────────────────
3. COMPONENTS (build as components with variants)
────────────────────────────────────────
- Button (the only one): fill ink, text on-ink, label style "button",
  padding 14×22. Variants: default / hover (opacity 88%) / focus (2px
  accent outline, 3px offset).
- Nav link: body/sm, muted → ink on hover with a 1px underline.
- Header: wordmark "Dmitriy Yasinskiy" (display/h3) with label
  "PRODUCT MARKETING, STHLM" beneath it; nav on the right; button.
  Variants: desktop / mobile (collapsed "Menu" + open state). Sticky, with
  a 1px rule on the bottom.
- Section label: label style, muted, format "01 — NOW RUNNING".
- Status chip: an 8px dot plus label/sm text in the status color, no
  border. Variants: running / learned / paused ("COMING SOON" uses paused).
- Experiment entry: left column (176px) = status chip above a date label;
  right column = h3 title, then a definition list with label/sm terms
  (HYPOTHESIS, MEASURING or RESULT) in a 112px column and body text.
  Hairline above each entry; hairline below the last one.
  Variants: measuring / result.
- Build card: surface fill, 1px rule border. 16:10 screenshot frame on top
  (surface fill, 1px rule bottom border, centred label/sm placeholder
  text), then h3, a body/sm description in muted, and a facts row in
  label/sm joined with " · ". Variants: placeholder / with image.
- Metric cell: metric number in accent, h3 label, one body/sm sentence in
  muted (max 36ch). Hairline under each cell. No boxes.
- Tag chip: body/sm, 1px rule border, padding 5×11.
- Row item: text left, muted value right, hairline below.
- Portrait: 4:5 frame (surface fill, 1px rule), caption row beneath it in
  label style: name on the left, "STOCKHOLM, SE" on the right.

────────────────────────────────────────
4. PAGE CONTENT (in order, use this copy verbatim)
────────────────────────────────────────
HEADER
  Dmitriy Yasinskiy / PRODUCT MARKETING, STHLM
  Nav: Experiments · Built · About · [Request a consultation]

HERO (two columns on desktop: text 7 cols, portrait 4 cols)
  Label: PRODUCT MARKETING · STOCKHOLM
  H1: Product marketing, run as a *system*.      (* = accent word)
  Body/lg: I'm Dmitriy. I position and launch B2B and self-serve products,
    and I build the tools I do it with. Right now I'm running experiments
    on P2000 OS, my own product-marketing operating system.
  [Request a consultation]
  Portrait placeholder with caption DMITRIY YASINSKIY / STOCKHOLM, SE

01 — NOW RUNNING
  H2: Experiments, with the *reasoning* left in.
  Entry 1 · RUNNING · SEP 2026
    Tracing every LLM call in P2000 OS
    HYPOTHESIS  If cost and quality are visible per call, I can choose a
                model per task instead of per habit.
    MEASURING   Cost per task, validation-failure rate and latency, before
                and after adding Langfuse tracing.
  Entry 2 · RUNNING · [[start date]]
    Routing between two model providers under policy
    HYPOTHESIS  Checking outputs against source evidence matters more than
                which model wrote them.
    MEASURING   [[what is measured, or the result if learned]]
  Entry 3 · COMING SOON · PMM.ZONE
    Field notes in public
    HYPOTHESIS  Publishing the reasoning behind decisions starts better
                conversations than a CV does.
    MEASURING   Replies and calls that cite a note.
  Entry 4 · LEARNED · [[date]]
    [[one experiment with a result]]
    HYPOTHESIS  [[hypothesis]]
    RESULT      [[result, one sentence]]

02 — BUILT WITH P2000 OS  (two build cards side by side)
  H2: A product-marketing OS I *built* and use.
  Card: Market Signals
    Collects competitor moves and email evidence into one feed, so
    positioning decisions start from sources, not memory.
    Facts: LIVE MODULE · EVIDENCE-LINKED
    Screenshot: [[screenshot — Market Signals, sanitised]]
  Card: AI Reasoning Router
    Picks OpenAI or Anthropic per task under policy, checks the output
    against source evidence, and logs every decision and its cost.
    Facts: 306 TESTS PASSING · 2 PROVIDERS · EVERY CALL LOGGED
    Screenshot: [[screenshot — AI Reasoning Router, sanitised]]

03 — BUILT OUTSIDE IT  (metric grid: 3 columns desktop, 2 tablet, 1 mobile)
  H2: Launches and levers at real companies.
  50+   deals influenced — Segment feature launches at CtrlPrint (now
        Vicosight), within 3 months, in an enterprise cycle with a
        ~5-month median.
  −3%   relative YoY churn — Built CtrlPrint's PMM function from scratch:
        HubSpot, the Fletch messaging framework, and a campaign that 15
        upsell deals traced back to.
  3     AI-built PMM tools — At CtrlPrint: a release dashboard, an
        interactive persona/ICP map, and on-brand explainer visuals for
        compliance topics. [[cleared to show?]]
  +10%  freemium activation — Freemium and Workspaces launch at
        Mentimeter, across signup, paid and expansion, with +5% paid MAU.
  +10%  revenue from a pricing launch — New pricing tier and mobile
        onboarding at Okko.tv.
  10    infrastructure products launched — Positioning across servers,
        VPC, WAF, Kubernetes and VMware at Selectel.

04 — ABOUT  (narrative 7 cols | ruled sidebar 5 cols, 1px rule on its left)
  H2: A sociologist who ended up *shipping* product.
  Narrative:
    I trained in sociology, and it stuck. Most of what I've shipped
    (pricing changes, onboarding rebuilds, freemium launches) started with
    customer interviews and a claim that needed evidence.
    Fifteen years across infrastructure, consumer apps and compliance SaaS
    taught me that the message has to move as fast as the product. So I
    run product marketing as a system: decisions logged, messages tested
    against real conversations. Lately I build that system myself.
    [[one personal line]]
  Sidebar:
    FOCUS (tag chips): Positioning · Launches · PLG & monetisation ·
      Pricing · Customer research · Sales enablement · AI tooling
    EXPERIENCE (rows): CtrlPrint / Vicosight 2024–now · Mentimeter 2023–24
      · Fishbrain 2021–23 · Okko.tv 2019 · Selectel 2017–19 ·
      Servers.com 2015–16 · Veeam Software 2011–15
      Link below: Full CV on LinkedIn
    LANGUAGES (rows): English Professional · Swedish B1
    EDUCATION (rows): Sociology, MS · SPbU 2010 · Urban informatics · ITMO 2013

05 — CONSULTATION  (full width, generous space above and below)
  H2: Have a launch or a *positioning* problem?
  Body/lg (muted): Thirty minutes, one question, a straight answer.
  [Request a consultation]
  Body/sm (muted): Or write to yasinsky@me.com

FOOTER (3 columns desktop, stacked mobile; hairline above)
  Dmitriy Yasinskiy / Stockholm, Sweden / yasinsky@me.com · LinkedIn
  No cookies. No tracking. No analytics run on this site by default.
  Theme toggle ("Dark mode" / "Light mode", label style, 1px rule border)
  © 2026 Dmitriy Yasinskiy

────────────────────────────────────────
5. FRAMES TO PRODUCE
────────────────────────────────────────
- Desktop 1280 · Light
- Desktop 1280 · Dark
- Tablet 768 · Light
- Mobile 360 · Light
- Mobile 360 · Dark
- Mobile 360 · Menu open
- One component sheet with every component and variant above, both modes
Use auto layout throughout and bind all colors, text styles and spacing
to the variables and styles above.

────────────────────────────────────────
6. CONSTRAINTS
────────────────────────────────────────
- One CTA label only: "Request a consultation". No secondary or ghost
  buttons, no "Learn more" links.
- At most one accent word per headline, set in Newsreader Italic in the
  accent color. Never in body text.
- No stock imagery, no illustrations, no decorative icons, no gradients,
  no shadows, no rounded corners.
- Status is always color + text, never color alone.
- Metric numbers always sit next to a company and context line.
- Do NOT use a cream background or a rust/orange accent: the result
  must not resemble arnaud-caillot.com.
- Keep [[...]] placeholders visible as-is.
```

---

## Before running it

- [x] Concept chosen: A · Lab notebook
- [ ] Experiment list confirmed, at least one with a Learned result
- [ ] P2000 OS screenshots sanitised (can also be dropped into the frames later)
- [ ] CtrlPrint items cleared to show
- [ ] Portrait available
