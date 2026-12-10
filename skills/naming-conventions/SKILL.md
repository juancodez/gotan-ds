---
name: gotan-naming-conventions
description: Naming conventions for pages, components, variants, layers, variables, and tokens in the GOTAN DS. Based on Elisa Castro's course + Atomic Design + Gotan-specific conventions. Use whenever creating or renaming any node in Figma or variable/token in code.
metadata:
  source: Elisa Castro — Design System course + Gotan house rules
  version: 0.1.0
---

# Naming Conventions — GOTAN DS

## 1. Pages (Figma)

Use emoji + Title Case. Hidden pages prefix with `_` so they are excluded when the library is published.

| Name | Purpose |
|---|---|
| 🏠 Cover | Title card, version, byline |
| 📜 Principles | 3–5 design principles + house rules |
| ♿ Accessibility | A11y reference (POUR, WCAG target, focus rules) |
| 🧱 Foundations | Color, type, space, radius, shadow, grid |
| 🎨 Tokens | Primitive → semantic → component variables |
| 🧩 Components | The 12 MVP components |
| 🧪 Patterns | Combinations (login, nav bar, etc.) |
| 📋 Changelog | SEMVER history |
| `_🗑 Deprecated` | Hidden — components being retired |

**Rule:** any page prefixed with `_` is excluded from publication.

## 2. Components

### Component name

Title Case, singular, no prefix. The component's role is in its name, not its layer path.

- ✅ `Button`, `Input`, `Checkbox`, `Avatar`, `Alert`
- ❌ `btn`, `btn_primary`, `Buttons`, `ui-button`

### Variant properties

Property names: Title Case. Values: camelCase (or kebab for multi-word if more readable). Match what dev would use in the API.

```
Button
├─ Variant     → primary | secondary | ghost | destructive
├─ Size        → sm | md | lg
├─ State       → default | hover | focus | pressed | disabled
├─ Icon        → none | leading | trailing | iconOnly
└─ FullWidth   → true | false
```

**Rule:** property values become variant row labels in Figma — they must read naturally when sorted.

### Component anatomy layers

Inside a component, layer names describe role, not appearance. Use kebab-case for layers.

- ✅ `button-label`, `icon-leading`, `container`
- ❌ `Text`, `Rectangle 23`, `Frame 128`

## 3. Variables (Figma) / tokens (code)

Three tiers, **one tier per Figma Variable collection**. The collection name does the tier work — variable names inside follow CTI without a `primitive/`/`semantic/`/`comp/` prefix. Separator = slash (Figma auto-groups). See `../tokens/SKILL.md` for the complete taxonomy and the authoritative token list.

**Pattern (locked 2026-12-04):** `type / concept / property / role / state`

### Primitive — collection `01 — Primitives` — raw values

- `color/bordeaux/600`
- `color/neutral/900`
- `space/5`
- `radius/md`
- `typography/size/base`

### Semantic — collection `02 — Semantics` — decisions

Aliases to primitives. Name reads as intent, not value.

- `color/surface/base` → `color/base/white`
- `color/text/primary/default` → `color/neutral/900`
- `color/action/background/primary/default` → `color/bordeaux/600`
- `color/status/text/danger/default` → `color/danger/600`
- `color/focus/outer` → `color/bordeaux/600`
- `radius/action/default` → `radius/md`
- `space/inline/md` → `space/5`

### Component — collection `03 — Components` — scoped overrides

Aliases to semantics. Scoped by component slot.

- `color/button/background/primary/default` → `color/action/background/primary/default`
- `color/button/background/primary/hover` → `color/action/background/primary/hover`
- `color/input/border/focused` → `color/focus/outer`
- `radius/card/default` → `radius/surface/default`
- `space/button/padding/md/x` → `space/7`

**Golden rule:** components **never** reference primitives directly. Components → semantic → primitive. One hop at a time. This is what makes rebranding and theming possible with a single swap.

## 4. Variable modes

Collection modes represent variation axes — never pile them into one collection.

- Collection `Theme`: modes `Light` / `Dark`
- Collection `Density` (optional, later): modes `Comfortable` / `Compact`
- Collection `Brand` (optional, multi-brand later): modes `Gotan` / `Partner`

## 5. Text styles

Namespace: `role/size`. Role describes purpose, size describes scale step.

- `display/2xl`, `display/xl`, `display/lg`
- `heading/h1`, `heading/h2`, `heading/h3`, `heading/h4`
- `body/lg`, `body/md`, `body/sm`
- `label/md`, `label/sm`
- `code/md`, `code/sm` (monospace)

## 6. Effect styles (shadows)

- `shadow/xs`, `shadow/sm`, `shadow/md`, `shadow/lg`, `shadow/xl`
- `focus/ring` (the double-focus composite, if stored as an effect)

## 7. Deprecation naming (Elisa's rule)

When retiring a component:

1. Rename it with the prefix **`[deprecating]`** — keeps it discoverable but signals intent.
   - e.g. `[deprecating] Button` → will be replaced by new `Button`.
2. Add a description linking to the replacement component.
3. Announce in the team channel (Slack/Discord) with a **sunset date** and a grace period.
4. On sunset date: move to the `_🗑 Deprecated` page (hidden from publish).
5. Update every doc/spec referencing the old component.

## 8. File naming (code side)

```
gotan/
├─ tokens/
│  ├─ primitives.ts
│  ├─ semantic.ts
│  └─ themes/{light.ts, dark.ts}
├─ components/
│  ├─ Button/
│  │  ├─ Button.tsx
│  │  ├─ Button.module.css
│  │  └─ Button.spec.md
│  └─ ...
└─ README.md
```

Component folders Title Case. Token files kebab-case.

## 9. Related

- `../accessibility/SKILL.md` — focus/bg/fg token naming must follow a11y rules
- `../standards/SKILL.md` — versioning + deprecation process in full
- `../tokens/SKILL.md` — detailed token architecture (grown in Phase 3)
