# Figma prompt — yasinskiy.se (draft)

Paste the block below into the Figma connector once a concept is chosen.
Replace `{{CONCEPT}}` with the matching token table from
`design-concepts/README.md`. Everything else stays.

---

```
Design a single-page personal website for Dmitriy Yasinskiy, a product
marketing manager in Stockholm who is looking for his next role.

GOAL
The page is not a CV and not a service menu. It shows work in motion:
experiments he is running, what he built with his own product-marketing
operating system (P2000 OS), and outcomes from companies he worked at.
There is exactly ONE call to action everywhere: "Request a consultation",
linking to a Google Calendar booking page.

AUDIENCE
1. Hiring managers and founders evaluating a senior PMM (primary).
2. Teams who want a one-off consultation (secondary).
They should understand in 10 seconds: positions and launches products,
thinks in experiments, builds his own tools.

SECTIONS (in order)
0. Header: wordmark "Dmitriy Yasinskiy" + small label "Product marketing,
   Sthlm"; nav Experiments · Built · About; CTA button.
1. Hero: small label "Now · <month year>", headline with ONE accent word
   ("Product marketing, run as a system."), 2-sentence intro, CTA button,
   4:5 portrait with a caption row (name left, city right).
2. 01 Now running: 3–4 experiment entries. Each: status chip
   (Running / Learned / Paused), date, title, "Hypothesis", then
   "Measuring" or "Result". Reads like a dated log, not cards of totals.
3. 02 Built with P2000 OS: 2 build cards (Market Signals, AI Reasoning
   Router). Each: 16:10 screenshot frame, title, one sentence, a facts row
   in small label type ("306 tests passing · 2 providers · every call logged").
4. 03 Built outside it: 3–6 metric cells. Big number, short label, one
   context sentence naming the company (e.g. "50+ / deals influenced /
   Segment feature launches at CtrlPrint within 3 months").
5. 04 About: headline with one accent word. Left: 2–3 paragraph narrative.
   Right: ruled sidebar with Focus (outlined chips), Experience
   (company/years rows), Languages (name/level rows), Tools (chips),
   Education.
6. 05 Consultation: headline, one sentence, CTA button, email fallback.
7. Footer: name · city, email, LinkedIn, "No cookies. No tracking.",
   light/dark toggle.

DESIGN SYSTEM
{{CONCEPT}}
Use these tokens as Figma variables (color modes: Light, Dark), text styles
for display h1/h2/h3, body, label, metric, and a 4px spacing scale
(4, 8, 12, 16, 24, 32, 48, 64, 96, 144).

COMPONENTS (build as Figma components with variants)
- Button: default / hover / focus
- Status chip: running / learned / paused
- Experiment entry: with-measuring / with-result
- Build card: with screenshot / placeholder
- Metric cell
- Tag chip, Fact row item
- Section header: index label + h2 with accent word
- Header: desktop / mobile (menu)

FRAMES
- Desktop 1280, Tablet 768, Mobile 360 — Light and Dark for each (6 frames).
- One component sheet.

CONSTRAINTS
- One CTA label only: "Request a consultation". No secondary buttons.
- One accent word per headline, maximum.
- No stock imagery, no icons for decoration, no gradients, no shadows
  except where the concept defines them.
- WCAG AA contrast for text in both modes.
- Fonts: Newsreader, Inter Tight, JetBrains Mono only.
- Must not resemble arnaud-caillot.com's cream + rust palette.
```

---

## Before running it

- [ ] Concept chosen (A / B / C / hybrid) and tokens pasted
- [ ] Experiment list confirmed, at least one with a Learned result
- [ ] P2000 OS screenshots sanitised
- [ ] CtrlPrint items cleared to show
- [ ] Portrait available
