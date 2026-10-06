# Design-system concepts

Three restrained directions for the same content and components. Open
`index.html` with a local server from the repo root
(`python3 -m http.server 8000` → `http://localhost:8000/docs/design-concepts/`)
and switch concepts / light-dark from the top bar. Deep links:
`?concept=b`, `?concept=c&mode=dark`.

- `tokens.css` — tokens only, one `[data-concept]` block per concept plus a
  mode override. Pick one block and it becomes the site's `:root`.
- `specimen.css` — the shared component set, reading tokens only. The small
  concept-specific sections at the bottom are the *structural* differences.
- Fonts: only the self-hosted families already in `/fonts` (Newsreader,
  Inter, JetBrains Mono). No new assets; CSP-compatible.
- This folder is excluded from deploy via `.assetsignore`.

## Component inventory (same in every concept)

| Component | States / variants |
|---|---|
| Header: wordmark + mono descriptor, nav, CTA | default, hover, mobile |
| Button — "Request a consultation" | default, hover, focus. The only button. |
| Label (eyebrow / section index / fact) | — |
| Display headline with one accent word | h1, h2 |
| Portrait with mono caption row | image, placeholder |
| Experiment entry | status chip `running` / `learned` / `paused`; with Measuring or Result |
| Build card (P2000 OS) | screenshot frame, title, sentence, facts row |
| Metric cell (outside P2000 OS) | number, label, context sentence |
| About: narrative + facts sidebar | chips (focus, tools), rows (experience, languages) |
| Consultation block | heading, sentence, CTA, email fallback |
| Footer | — |

## A — Lab notebook

The current site, sharpened. Newsreader display with one italic accent word,
Inter body, JetBrains Mono for labels, dates and facts. Label-left /
content-right sections. Experiments read as dated log entries.

| Token | Light | Dark |
|---|---|---|
| bg / surface | `#F1F2EE` / `#FAFBF8` | `#111315` / `#171A1C` |
| ink / muted | `#16181A` / `#5C6166` | `#E6E8E4` / `#9AA0A5` |
| rule | `#D3D7D0` | `#2A2E31` |
| accent | `#2B4A8C` ink blue | `#93AAE6` |
| status running / learned / paused | accent / `#3C6B3F` / `#7A6A45` | lighter tints |
| display | Newsreader 500, −0.02em, h1 clamp(2.6→5.2rem) | |
| radius | 0 | |

**Pick it if** you want the warmth and credibility of editorial type. **Risk:**
it's the closest to arnaud-caillot.com — the cool paper and blue accent are
what keeps it distinct; don't drift back to cream + rust.

## B — Operator console

The site looks like the system it's about. Mono display, dark by default,
faint 48px grid, glowing status dots, screenshot frames with window chrome,
green signal accent.

| Token | Dark (default) | Light |
|---|---|---|
| bg / surface | `#0B0D0C` / `#121513` | `#F2F3F0` / `#FFFFFF` |
| ink / muted | `#D8E0D9` / `#85908A` | `#121513` / `#58615B` |
| rule | `#242A26` | `#DADFD8` |
| accent | `#7BE0A0` signal green | `#11703F` |
| status running / learned / paused | green / `#8FB8FF` / `#E8C06A` | darker equivalents |
| display | JetBrains Mono 500, −0.03em, h1 clamp(2.1→4.2rem) | |
| radius | 3px | |

**Pick it if** the AI-builder / operator story is the lead and the target
roles are at technical, product-led companies. **Risk:** reads as an engineer's
site; the marketing half of the profile has to be carried by the copy.

## C — Swiss index

The purest restraint. Inter only, very tight display tracking, huge
type, numbered rows, no boxes, near-monochrome with one red.

| Token | Light | Dark |
|---|---|---|
| bg / surface | `#FFFFFF` / `#F6F6F6` | `#0A0A0A` / `#151515` |
| ink / muted | `#0A0A0A` / `#6A6A6A` | `#F4F4F4` / `#9C9C9C` |
| rule | `#E2E2E2` | `#262626` |
| accent | `#C8241A` | `#FF5A45` |
| status | running = accent, learned = ink, paused = grey | |
| display | Inter 500, −0.045em, h1 clamp(2.8→6.4rem) | |
| radius | 0 | |

**Pick it if** you want the site to disappear behind the work and read as
senior and calm. **Risk:** with little decoration, weak screenshots show — it
needs good P2000 OS captures.

## Decision

**Chosen: A · Lab notebook** (2026-09-25). The final Figma prompt with A's
tokens and the live copy is in `../figma-prompt.md`. Generated Figma file:
https://www.figma.com/design/ikFkMMfQhXRTWlgeXOtnSw

Original recommendation: **A** for a PMM role search (it signals a writer and strategist first), with
**B's screenshot frames and status dots** borrowed for the P2000 OS section
only. That gives one "operator" moment without turning the site into a
developer portfolio. C is the fallback if A feels too close to the reference.
