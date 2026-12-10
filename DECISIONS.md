# GOTAN DS — Decisions Log

Every meaningful decision locked while building Gotan, in chronological order. Decisions that only affect one file are in that file's SKILL.md; the ones here shape the whole system or crossed a one-way door.

Format: **ADR-style.** Status · Decision · Context · Why · Trade-off accepted.

---

## ADR-001 — Project identity

**Date:** 2026-12-03
**Status:** Active
**Decision:** Design System is named **GOTAN**.
**Context:** Needed a brand name for the DS before building anything.
**Why:** Tango reference (expressive, Latin character), personal to Juan, distinctive from the Linear/Vercel navy-greyscale cliché, short enough for file/variable namespacing.
**Trade-off:** Non-English, requires explanation for international portfolio viewers — acceptable; the explanation is part of the story.

---

## ADR-002 — Maturity target: Level 3 (Figma ↔ code sync)

**Date:** 2026-12-03
**Status:** Active
**Decision:** Target **Level 3** maturity — Figma Variables and shipped code tokens stay in sync via an export pipeline.
**Context:** Elisa defines 4 maturity levels (1 = ad-hoc; 2 = Figma lib; 3 = Figma + code sync; 4 = dedicated team + infra).
**Why:** Juan is building Gotan to feed his portfolio projects (Klaro, Protonic bridge). Without code sync, the DS is a pretty Figma file that doesn't ship. Level 4 overshoots — there's no team.
**Trade-off:** Requires DTCG export + build pipeline. Every token decision has code consequences. Accepted — forces rigor.

---

## ADR-003 — Accessibility target: WCAG 2.2 Level AA

**Date:** 2026-12-03
**Status:** Active
**Decision:** Every color pairing in Gotan passes **WCAG 2.2 Level AA minimum**; AAA preferred for text.
**Context:** Needed a minimum contrast bar before defining the palette.
**Why:** AA is the legal/industry default. Picking AAA-first would narrow the usable palette (hard to find brand-colored UI that still passes AAA on body text).
**Trade-off:** AA allows large text on 3:1 — not all our 400-step colors are text-safe on white. Documented in Foundations §3 (which steps are text-safe vs decorative).

---

## ADR-004 — Phase flow: Read PDF → teach → decide → build

**Date:** 2026-12-03 (locked for Phase 2+, applied to all remaining phases)
**Status:** Active
**Decision:** For every course session, I read Elisa's PDF in full first, teach the key concepts in ≤ 250 words, present the Gotan-specific decisions via AskUserQuestion, then build only after Juan has locked each one.
**Context:** Juan wants to learn the method, not be surprised by a finished deliverable.
**Why:** The learning is the point; shipping a DS without understanding why each piece exists would miss the goal.
**Trade-off:** Slower per phase. Accepted — the whole project is a learning artifact for Juan's portfolio.

---

## ADR-005 — Palette: tango-inspired warm (bordeaux + gold + warm neutrals)

**Date:** 2026-12-04
**Status:** Active
**Decision:** Primary = **bordeaux `#8A1A2B`** (600 step). Accent = **gold `#D4A14A`** (400 step). Neutrals = **warm red undertone** (not cool greys). Full ramps in `skills/foundations/SKILL.md` §3.
**Context:** Phase 2 identity choice. Alternative was the navy-greyscale default.
**Why:** Expressive Latin character matches the GOTAN name. Differentiator in a portfolio DS market dominated by Vercel/Stripe navy. Bordeaux-600 hits exactly 9.28:1 on white — satisfies the ≥9:1 double-focus-ring rule from `skills/accessibility/SKILL.md` §4 without any adjustment.
**Trade-off:** Warmer palettes are harder to pair with photography or 3rd-party imagery. Accepted — Gotan is UI-first.

---

## ADR-006 — Type family: Nunito Sans solo

**Date:** 2026-12-04
**Status:** Active
**Decision:** One family — **Nunito Sans** — weights 300/400/600/700/800. No serif, no mono (yet).
**Context:** Choosing between mono+sans, serif+sans, or solo sans.
**Why:** Rounded humanist counters match the round radius direction (ADR-009) and the warm palette. Solo family = lowest friction: one import, no mix-and-match rules to teach.
**Trade-off:** No serif for editorial moments, no mono for code snippets. Accepted — can add later in a MINOR release.

---

## ADR-007 — Spacing base: 4px

**Date:** 2026-12-04
**Status:** Active
**Decision:** All dimensions divisible by 4. 18 steps: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192, 256.
**Context:** 8px grid is the common default. 4px gives finer control.
**Why:** Gotan feeds product UI (dashboards, forms, tables). 4px is enough resolution for input padding, badge chips, table cell alignment. 8px-only would force Button medium = 48 or 40, nothing in between.
**Trade-off:** Twice as many steps to remember. Mitigated by semantic scale (`space/inline/md`, `space/stack/sm`) — designers don't reach for primitive steps.

---

## ADR-008 — Type scale: 1.414 (Augmented Fourth)

**Date:** 2026-12-04
**Status:** Active
**Decision:** Modular scale ratio **1.414** (Augmented Fourth). Base 16, range 11 → 127 px across 9 steps.
**Context:** Options: 1.125 (minor second, conservative) / 1.200 (minor third, common) / 1.333 (perfect fourth) / 1.414 (augmented fourth, cinematic).
**Why:** Gotan's first use case is Juan's portfolio — hero-first typography. 127 px display sets the stage. On narrower viewports the compressed 1.200 mobile scale (`skills/foundations/SKILL.md` §4.4) takes over.
**Trade-off:** 1.414 jumps are big — some H2 → H3 transitions feel aggressive. Compensated by the narrower mobile ratio.

---

## ADR-009 — Radius character: round (md 12, lg 20)

**Date:** 2026-12-04
**Status:** Active
**Decision:** Playful round radii. Button default = 12, card default = 20. Full scale: none / xs 4 / sm 8 / md 12 / lg 20 / xl 28 / 2xl 36 / full.
**Context:** Options: sharp (0–4), moderate (6–12), round (12–20+), fully pill (9999 everywhere).
**Why:** Echoes Nunito Sans's rounded counters. Signals the warmth of the palette. Consumer-leaning — fits the first downstream consumers (Klaro fiscal assistant, portfolio).
**Trade-off:** Less professional/enterprise-coded than sharp corners. Accepted — Gotan is not targeting fintech-serious UIs.

---

## ADR-010 — Shadow: subtle warm-tinted, 4 levels

**Date:** 2026-12-04
**Status:** Active
**Decision:** 4 elevation levels (xs/sm/md/lg) at 4–10% opacity, tinted with neutral-900 `rgba(23, 18, 15, …)` instead of pure black.
**Context:** Options: no shadows (flat), subtle (Material-light), Material-heavy (large soft offsets), inset for skeuomorphism.
**Why:** Warm tint blends with the palette instead of punching through it. 4 levels covers input / card / dropdown / modal needs without over-choice.
**Trade-off:** Harder to see shadows on warm neutral surfaces than on pure white. Accepted — intentional softness.

---

## ADR-011 — Phase 3: do Tokens as its own phase, in 3 collections

**Date:** 2026-12-04
**Status:** Active
**Decision:** Phase 3 = **Design Tokens** with 3 Figma Variable collections (`01 — Primitives`, `02 — Semantics`, `03 — Components`). Not folded into Foundations.
**Context:** Elisa's canonical course order is Foundations → Components; tokens are implied not scheduled.
**Why:** For Level-3 maturity (ADR-002), tokens are the sync spine. Making them a first-class phase surfaces the derivation chain (bordeaux-600 → brand-primary → button-bg) and prevents accidental primitive-to-component shortcuts.
**Trade-off:** Adds a build phase. Accepted — this is portfolio artifact, not time-boxed delivery.

---

## ADR-012 — Naming: full CTI / Style Dictionary pattern, slash separator

**Date:** 2026-12-04
**Status:** Active
**Decision:** Variable names follow Nathan Curtis / Style Dictionary CTI pattern — `type / concept / property / role / state` — separated by **forward slashes** (Figma auto-groups).
**Context:** Alternatives: abbreviated Tailwind-style (`bg-brand-primary`), hyphen flat (`color-action-background-primary-default`), dot (`color.action.background.primary.default`).
**Why:** Zero ambiguity; maps 1:1 to DTCG JSON export. Slash groups the Figma panel into a navigable tree — essential at 317 variables.
**Trade-off:** Verbose. Accepted — grep-ability and codegen clarity beat terseness.

---

## ADR-013 — Collection naming: tier in the collection, NOT in the variable name

**Date:** 2026-12-04
**Status:** Active
**Decision:** No `primitive/` / `semantic/` / `comp/` prefix inside variable names. Tier is the collection (`01 — Primitives`, `02 — Semantics`, `03 — Components`).
**Context:** The earlier stub `skills/tokens/SKILL.md` (v0.1.0-stub) had used `primitive/color/blue/500`. Elisa's canonical examples don't prefix.
**Why:** Cleaner. The Variables panel already shows the collection. Prefixing duplicates information.
**Trade-off:** Need to look at the collection column to know the tier. Mitigated — Figma shows it by default.

---

## ADR-014 — One tier per collection (Elisa's axis rule)

**Date:** 2026-12-04
**Status:** Active
**Decision:** Each Variable collection represents **one axis of variation**. Don't pile theme + brand + density into one collection.
**Context:** Figma allows multiple modes per collection. Tempting to put dark + compact + partner-brand all under `Semantics`.
**Why:** Modes multiply combinatorially. 3 themes × 2 densities × 2 brands = 12 modes on every variable, most of which are copies of defaults. Keeping axes separate = add Dark mode in Phase 5 without touching other collections.
**Trade-off:** More collections to manage. Accepted — clarity > fewer collections.

---

## ADR-015 — Phase 3 modes scope: Light-only now, dark later (then CANCELLED)

**Date:** 2026-12-04 (locked), 2026-12-04 (same-day change)
**Status:** Superseded by ADR-020
**Decision (original):** Semantics collection ships with Light mode only; Dark mode added in Phase 4 once components exist to theme.
**Why (original):** Faster to ship Phase 3; dark semantics are easier to design when you can test them against real components.
**Superseded by ADR-020:** Juan decided to skip Dark mode entirely for the course deliverable. Reason moved to ADR-020.

---

## ADR-016 — Component token coverage: all 12 MVP from day 1

**Date:** 2026-12-04
**Status:** Active
**Decision:** The `03 — Components` collection ships with tokens for all 12 MVP components, not just a subset.
**Context:** Alternative: ship Button + Input tokens first, add others as each component is built.
**Why:** Elisa's "variables only, no loose values" rule (final-project §4) requires a component's every value to come from a token BEFORE the component is drawn. Pre-shipping tokens enforces this gate.
**Trade-off:** Some tokens may rev/rename in Phase 4 as components get built. Accepted — easier to rename than to retro-token.

---

## ADR-017 — Alias exception: `color/surface/overlay`

**Date:** 2026-12-04
**Status:** Active
**Decision:** `color/surface/overlay` in Semantics is a **direct `rgba(23, 18, 15, 0.5)` value**, not an alias.
**Context:** Figma Variable aliases can't modify the alpha of their referenced primitive.
**Why:** Modal scrim needs neutral-900 at 50% opacity. Workarounds (create a `color/neutral/900-50a` primitive) proliferate primitives for one use case. One documented exception is cleaner than a parallel ramp.
**Trade-off:** Breaks the "semantics only alias primitives" rule. Documented in `skills/tokens/SKILL.md` §6.1 and here. If Figma ships alpha-override aliases, migrate.

---

## ADR-018 — Phase 4 naming: Sentence case for Figma properties + values

**Date:** 2026-12-04
**Status:** Active
**Decision:** Figma component property names and values use **Sentence case**: `Variant` / `Primary`, `Size` / `Small`, `State` / `Hovered`, `Has leading icon` / `True`.
**Context:** Elisa's recommendation per Session 05. Alternatives: lowercase/camelCase (`variant` / `primary`, `hasLeadingIcon`).
**Why:** Most readable in Figma's variant row labels. Juan is the first consumer; dev code can map Sentence case → camelCase at the codegen boundary.
**Trade-off:** One case transformation at export time. Accepted — readability wins where humans spend most of their time (Figma).

---

## ADR-019 — Phase 4 docs depth: Minimum viable per component

**Date:** 2026-12-04
**Status:** Active
**Decision:** Every component ships with **Minimum viable** docs: Property · Values · Tokens used · When to use · Don't.
**Context:** Elisa's 3 levels — Minimum / Standard / Complete. Standard adds anatomy + Do/Don't + a11y per component.
**Why:** Minimum fits in a side panel next to the component. Can promote individual components to Standard later as they stabilize. "Better a small doc that's alive than a complete one that's dead" (Elisa).
**Trade-off:** No visual anatomy diagrams or Do/Don't examples in Phase 4. Accepted.

---

## ADR-020 — Skip Dark mode for v1.0.0 (supersedes ADR-015)

**Date:** 2026-12-04
**Status:** Active
**Decision:** Gotan DS v1.0.0 ships **Light mode only**. No Dark mode. Can be added later as a MINOR release when a downstream consumer actually needs it.
**Context:** ADR-015 had planned Dark for Phase 5. Juan chose to skip and close the course exercise.
**Why:** No consumer needs it yet. Every neutral/bordeaux step already supports dark surfaces (neutral-900 = `#17120F` as ink/dark-mode-bg; bordeaux-600 inverts cleanly). Adding Dark doesn't block anything downstream — it's a theme file away whenever a consumer needs it.
**Trade-off:** Portfolio piece doesn't demo a theme swap. Accepted — the derivation chain on the 🎨 Tokens page already demonstrates the architecture would support it.

---

## ADR-021 — Final component scope: 15 total (canonical 12 + Tooltip + Field)

**Date:** 2026-12-04
**Status:** Active
**Decision:** Gotan ships **15 components** at v1.0.0: Elisa's canonical 12 (Button, Icon, Badge, Tag, Input, Checkbox, Radio, Switch, Select, Avatar, Card, Alert, Tabs, Modal) plus **Tooltip** (built early) plus **Field** (Input + Label + Help/Error composite, required by Elisa's Input brief).
**Context:** Elisa's final-project lists exactly 12 (with Badge/Tag counted as one, and no Tooltip). Our early build shipped Tooltip and treated Badge/Tag as separate components.
**Why:** We separate Badge and Tag because our semantic model distinguishes them (Tag has a border, Badge doesn't; Tag often removable, Badge passive). Tooltip was worth keeping — it's used by icon-only Button hover and small UI affordances. Field composite exists because Elisa explicitly asks Input to ship "con label, ayuda y error" and keeping Label-rules inside Input would bloat Input itself.
**Trade-off:** 15 > 12 to document. Mitigated by Minimum viable docs (ADR-019).

---

## ADR-022 — Code export format: DTCG tokens.json only

**Date:** 2026-12-04
**Status:** Active
**Decision:** Code artifact is a single **`tokens.json`** in **DTCG format** (W3C Design Tokens Community Group spec). CSS variables, TypeScript, Tailwind presets are downstream of this — Style Dictionary can derive all of them.
**Context:** Options: DTCG only · CSS vars direct · TS direct · Tailwind preset · all of the above.
**Why:** DTCG is the portable canonical source. Every other format can be generated from it via Style Dictionary (`npm install style-dictionary`). Shipping multiple formats by hand introduces drift — DTCG-only means one source of truth, consumers generate what they need.
**Trade-off:** Consumers need one build step (Style Dictionary) to get CSS or TS. Accepted — matches the Level 3 architecture goal (ADR-002).

---

## ADR-023 — Documentation deliverables: README + DECISIONS + per-skill SKILL.md

**Date:** 2026-12-04
**Status:** Active
**Decision:** Code-side documentation lives in three places: project `README.md` (quick-start + what shipped), this `DECISIONS.md` (all ADRs), per-feature `skills/<name>/SKILL.md` (authoritative taxonomies and rules). Figma-side docs are the Minimum panels inside each component section (ADR-019).
**Context:** Elisa recommends per-component docs + governance + changelog. For a solo portfolio project, full per-component docs duplicate what's already in SKILL.md tables.
**Why:** SKILL.md files are already load-bearing (used by Claude in future sessions). Promoting them to the public docs layer avoids double-writing. DECISIONS.md gives the "why" context that SKILL.md leaves out.
**Trade-off:** No single auto-generated docs site. Accepted — Juan's consumers are Juan, Klaro, and a Protonic bridge. A docs site is premature.

---

## Change control going forward

- Any change to a Primitive = MAJOR bump (ADR-002 + semver rule in `skills/standards/SKILL.md` §4).
- Any change to a Semantic = MINOR if additive (new token), MAJOR if existing alias retargeted.
- Any change to a Component token = MINOR if additive, MAJOR if existing token value changed.
- New ADRs land here with the next ADR number; superseded ADRs stay in file with a Status line and a pointer to what replaced them (ADR-015 → ADR-020 is the first example).
