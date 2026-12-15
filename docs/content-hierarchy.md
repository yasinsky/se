# yasinskiy.se — content hierarchy

**Goal:** get hired. The site is not a CV and not a service menu. It shows
work in motion — experiments I'm running, what I built with P2000 OS, what
I built outside it — and gives one way to start a conversation.

**Single conversion:** "Request a consultation" →
<https://calendar.app.google/MUrYiEqL3NLDb85x6>. Appears three times (nav,
hero, closing block) and nowhere else. Email is a quiet fallback in the
closing block and footer.

**Source of truth for claims:** Notion *Proof Points Library*. Only rows
marked *Strong* or *Moderate* go on the page. *Thin* rows stay off.

---

## Current home page order (supersedes the table below where they differ)

Hero → **01 Experience** (CV: skills legend + 7 roles, bullets in native
`<details>`; roles with 8+ bullets show colour-coded focus labels above the
toggle) → **02 Tools I built** → **03 Problems** → **04 Consultation**.
Nav: Experience · Built · Request a consultation. Experiments, Track record
and About stay hidden in comments.

## Page order

| # | Section | Job | Components | Source |
|---|---|---|---|---|
| — | Header | Identify, navigate, convert | Name + mono descriptor ("PRODUCT MARKETING, STHLM"), nav (Experiments · Built · About), CTA button | — |
| 0 | Hero | Say who I am and what I'm doing *right now* | Mono eyebrow, display headline with one accent word, 2-sentence intro, one CTA, portrait with mono caption row | New copy |
| 1 | Now running | Prove I think in experiments, not deliverables | Experiment entries: status chip · start date · hypothesis · what I measure · result (when learned) | P2000 OS row; `[[confirm experiment list]]` |
| 2 | Built with P2000 OS | Show I can build the system, not just use tools | 2 build cards: screenshot frame, what it does, 1–2 facts | "P2000 OS – AI-Builder / Operator" |
| 3 | Built outside it | Show commercial outcomes at real companies | 4–6 build cards: name, context, one metric, one sentence | Strong/Moderate rows |
| 4 | About | CV material, presented well | Narrative (left) + facts sidebar (right): focus areas as chips, languages as rows, tools as chips, experience as a compact list, education | Current About + Qualifications, condensed |
| 5 | Consultation | Convert | Heading, one sentence, one CTA, email fallback | — |
| — | Footer | Housekeeping | Name, city, email, LinkedIn, theme toggle, "no tracking" | Current footer minus org/VAT |

### 1 — Now running (experiment log)

Each entry answers four questions in a fixed order so readers can scan:

```
[RUNNING] · SEP 2026
Hypothesis   Tracing every LLM call makes cost and quality visible enough
             to choose models per task, not per habit.
Measuring    cost per task, validation-failure rate, latency — before/after
Result       (only on LEARNED entries)
```

Draft entries (confirm before launch):

1. **LLM tracing on P2000 OS** — Langfuse trial on the AI router. *Running, Sep 2026.*
2. **Model routing under policy** — OpenAI vs Anthropic chosen per task by rules, outputs validated against source evidence. *Running.*
3. **Field notes in public (pmm.zone)** — does writing the reasoning publicly
   produce better inbound than a CV? *Paused / coming soon.*
4. `[[one more experiment — ideally with a LEARNED result]]`

Status chips: `RUNNING`, `LEARNED`, `PAUSED`. At least one `LEARNED` entry
at launch — a log with nothing learned reads as a to-do list.

### 2 — Built with P2000 OS

- **Market Signals** — collects competitor moves and email evidence into one
  feed, so positioning decisions start from sources, not memory.
- **AI Reasoning Router** — picks OpenAI or Anthropic per task under policy,
  checks outputs against the source evidence, logs every decision and its cost.
- Facts row: `306 tests passing` · `2 providers` · `every call logged`.
- Screenshots: sanitised (no client names, no email addresses).

### 3 — Built outside it

| Card | Metric | Context line |
|---|---|---|
| Segment feature launches | 50+ deals influenced in 3 months | CtrlPrint (now Vicosight) · enterprise sales-led, ~5-month median cycle |
| AI-built PMM tools | release dashboard · persona/ICP map · explainer visuals | CtrlPrint · built with Claude to speed up campaign production `[[cleared to show?]]` |
| PMM function from scratch | churn −3% YoY · 15 upsell deals from one campaign | CtrlPrint · HubSpot, Fletch messaging across Marketing/Sales/Product |
| Freemium & monetisation | +5% paid MAU · +10% activation | Mentimeter · signup → paid → expansion |
| Pricing launch | +10% revenue | Okko.tv · new tier + mobile onboarding |
| Infrastructure launches | 10 products | Selectel · servers, VPC, WAF, Kubernetes, VMware |

Cards 1–4 on first view; the rest behind nothing — just below. No "view more"
toggle.

### 4 — About (CV material, presented well)

Pattern from the reference: narrative in the wide column, facts in a
narrow ruled sidebar. The reader who wants the CV gets it in ten seconds; the
reader who doesn't is never slowed down by it.

- **Left:** 3 short paragraphs — sociology → research-first PMM → builds the
  tools. Ends with what I want to bring to the next role.
- **Right sidebar:**
  - *Focus* — chips: Positioning, Launches, PLG & monetisation, Pricing,
    Customer research, Sales enablement, AI tooling
  - *Experience* — rows: company · years (CtrlPrint, Mentimeter, Fishbrain,
    Okko, Selectel, Servers.com, Veeam) + "Full CV on LinkedIn"
  - *Languages* — rows: English · Professional; Swedish · B1; Russian · Native `[[confirm]]`
  - *Tools* — chips `[[confirm which tools to name publicly]]`
  - *Education* — Sociology MS, SPbU · Urban informatics, ITMO

### Removed from the current site

Output list, fit filter, the "Lumen" illustrative examples (loop, messaging
stack, storytelling, signal brief), priced engagement rows, org number / VAT,
the hero's second CTA, the Qualifications table.

## Content rules

- Every number has a company and a timeframe next to it.
- No client names or internal data in screenshots unless cleared.
- Link out only where a public destination exists.
- One accent word per headline, max.
