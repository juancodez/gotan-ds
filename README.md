# GOTAN DS

Portfolio design system built step-by-step through Elisa Castro's Design System course. Tango-inspired warm palette, Nunito Sans solo, 4px spacing, WCAG 2.2 AA, Level 3 maturity (Figma ↔ code sync).

**v1.0.0** — 2026-12-04 · light mode · 15 components · 317 Figma Variables · DTCG token export.

---

## What's in this repo

```
Gotan DS/
├─ README.md                 ← you are here
├─ GOTAN.md                  ← project charter
├─ CLAUDE.md                 ← AI collaborator instructions + resume point
├─ DECISIONS.md              ← 23 ADRs — every locked decision from Phase 0 to 5
├─ tokens.json               ← DTCG token export (primitives + semantics + components)
├─ _foundations.txt          ← ingested course notes (Session 03)
└─ skills/
   ├─ accessibility/SKILL.md
   ├─ foundations/SKILL.md   (v0.2.0)
   ├─ tokens/SKILL.md        (v0.3.0 — authoritative token taxonomy)
   ├─ components/SKILL.md
   ├─ naming-conventions/SKILL.md
   └─ standards/SKILL.md
```

Figma file: **GOTAN DS** — `chYKTJ71orqQzhcqiMoiG2`
- 🏠 Cover · 📜 Principles · ♿ Accessibility · 🧱 Foundations · 🎨 Tokens · 🧩 Components · 🧪 Patterns · 📋 Changelog · `_🗑 Deprecated`

---

## The identity (locked 2026-12-04, see ADR-005 → ADR-010)

| Block | Pick |
|---|---|
| Palette | Tango warm — bordeaux `#8A1A2B` primary · gold `#D4A14A` accent · warm neutrals |
| Type family | Nunito Sans solo — 300/400/600/700/800 |
| Spacing base | 4px · 18 steps (0 → 256) |
| Type scale | 1.414 Augmented Fourth · 11 → 127 px across 9 steps |
| Radius | Round — md 12, lg 20 |
| Shadow | Subtle warm-tinted · 4 levels · 4–10% opacity |
| Breakpoints | 6 — xs 320, sm 360, md 768, lg 1024, xl 1200, 2xl 1440 |

---

## Architecture — the 3-tier token model

```
VALUE        →  PRIMITIVE                 →  SEMANTIC                       →  COMPONENT
#8A1A2B         color/bordeaux/600            color/action/background/         color/button/background/
                                              primary/default                  primary/default

  107 tokens      Collection: 01 — Primitives   Collection: 02 — Semantics    Collection: 03 — Components
                  (hex, px, string)             76 vars · aliases primitives  134 vars · aliases semantics
```

**Golden rule:** components never reference primitives directly. Components → Semantics → Primitives, one hop at a time.

Full architecture in `skills/tokens/SKILL.md` and ADR-011 through ADR-014.

---

## Components — 15 total

Per Elisa's canonical 12 (final project brief) + Tooltip + Field composite.

| # | Component | Property axes | Variants |
|---|---|---|---|
| 1 | Badge | Role × 6 | 6 |
| 2 | Tag | Role × 5 (with border) | 5 |
| 3 | Checkbox | State × 3 | 3 |
| 4 | Radio | State × 3 | 3 |
| 5 | Switch | State × 3 | 3 |
| 6 | **Button** | Variant × 3 · Size × 3 · State × 4 | **36** |
| 7 | Input | State × 5 | 5 |
| 7b | **Field** | State × 4 (composite = Label + Input + Helper/Error) | 4 |
| 8 | Select | State × 3 (Default/Focused/Open) | 3 |
| 9 | Tooltip | Placement × 4 | 4 |
| 10 | Alert | Role × 4 | 4 |
| 11 | Card | Elevation × 2 | 2 |
| 12 | Modal | Size × 3 | 3 |
| 13 | Icon | Name × 8 (sample set) | 8 |
| 14 | Avatar | Size × 3 · Content × 2 | 6 |
| 15 | Tabs | State × 3 + composed strip example | 3 |

**97 total variants.** Each component ships with Minimum viable docs: Property · Values · Tokens used · When to use · Don't (see ADR-019).

---

## Using the tokens in code

### Install Style Dictionary

```bash
npm install style-dictionary --save-dev
```

### Minimal `config.json`

```json
{
  "source": ["tokens.json"],
  "platforms": {
    "css": {
      "transformGroup": "css",
      "buildPath": "build/css/",
      "files": [{ "destination": "tokens.css", "format": "css/variables" }]
    },
    "ts": {
      "transformGroup": "js",
      "buildPath": "build/ts/",
      "files": [{ "destination": "tokens.ts", "format": "javascript/es6" }]
    }
  }
}
```

### Build

```bash
npx style-dictionary build
```

Outputs:
- `build/css/tokens.css` — CSS custom properties: `--color-bordeaux-600: #8a1a2b;`
- `build/ts/tokens.ts` — typed exports: `export const ColorBordeaux600 = '#8a1a2b';`

### Downstream wiring

- **Klaro** (`~/users/klaro-web`) — drop `tokens.css` into `src/app/globals.css` under `@layer tokens`, then migrate hard-coded colors to `var(--color-action-background-primary-default)`.
- **Protonic bridge** — drop into the token layer; components inherit automatically.

---

## Versioning

SEMVER (see ADR + `skills/standards/SKILL.md`):
- **MAJOR** — any primitive renamed/removed, or any semantic alias retargeted.
- **MINOR** — new primitive/semantic/component added. Dark mode when it ships is MINOR.
- **PATCH** — token description/metadata changes, docs fixes.

Current: **v1.0.0**.

---

## What's not shipped (yet)

- **Dark mode.** Skipped for v1.0.0 (ADR-020). Can be added as v1.1.0 — Semantics collection gets a `Dark` mode, every alias retargets; primitives + components untouched because components alias through semantics. Zero breakage downstream.
- **Component code artifacts.** React/Svelte component implementations would be a separate package. Tokens ship; components are Figma-only for v1.0.0.
- **Figma pages still empty:** 📜 Principles · 🧪 Patterns · 📋 Changelog · _🗑 Deprecated. Skeletons exist; content lives in `DECISIONS.md` / `skills/*/SKILL.md` / in-component spec panels.

---

## Credits

Built as part of @uiux_elisa's **Curso Design System**. Every architectural decision traces back to Elisa's method (ADR-004, 011, 012, 014, 016, 018, 019, 021). The Gotan-specific identity (palette, type, spacing, radius) is my own.

Juan Gomez Vara · 2026-12-04
