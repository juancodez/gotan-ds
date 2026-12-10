---
name: gotan-tokens
description: Design token architecture for GOTAN DS. 3-tier Figma Variable model (Primitives → Semantics → Components), CTI naming, light-mode-only (dark in Phase 4), and the Figma ↔ code sync pipeline. Use when creating, aliasing, or binding any variable, and when deciding which tier a new token belongs in.
metadata:
  source: Elisa Castro — Curso Design System · Sesión 04 — Design Tokens
  version: 0.3.0
  status: active
  phase: 3
  maturity_target: Level 3 (Figma ↔ code sync)
  naming: CTI / Style Dictionary
  separator: slash (Figma groups)
---

# Tokens — GOTAN DS

> "Design tokens are design decisions translated into data." — Adobe Spectrum
> "…decisions that propagate through a system." — Nathan Curtis

## 1. The chain (Elisa, Sesión 04)

```
VALUE        →    NAME            →    DECISION             →   OVERRIDE
#8A1A2B           color/bordeaux/600   color/action/background/   color/button/background/
                                       primary/default            primary/default
   (hex)          (primitive)          (semantic)                 (component)
```

Three levels, one direction. **Components never reference primitives.** A primitive can split into many semantics (one `bordeaux-600` → `brand-primary` background AND `link` text).

## 2. The 3 collections

Each level is a separate Figma Variable collection. Collection name does the tier work — no `primitive/`/`semantic/` prefix inside variable names.

| Collection | Figma panel label | Contains | References |
|---|---|---|---|
| **Primitives** | `01 — Primitives` | Raw values. Hex, px, number, string. | Nothing. |
| **Semantics** | `02 — Semantics` | Role aliases. "The accent of the brand." | Only primitives. |
| **Components** | `03 — Components` | Per-component scoped tokens. | Only semantics. |

**Golden rule (never violate):** a Component variable aliases to a Semantic. A Semantic aliases to a Primitive. One hop at a time. This is what makes rebranding and theming possible with a single swap.

## 3. Naming — CTI / Style Dictionary (locked 2026-12-04)

### Pattern

```
type / concept / property / role / state
```

Separator: **slash** → Figma auto-groups the panel.

| Slot | What it is | Values we use | Examples |
|---|---|---|---|
| **type** | Token category (always first) | `color`, `space`, `radius`, `shadow`, `typography`, `size`, `opacity`, `motion` | `color/…`, `space/…` |
| **component** | UI component the token scopes to (L3 only) | `button`, `input`, `select`, `card`, `modal`, `badge`, `tag`, `tooltip`, `alert`, `checkbox`, `radio`, `switch` | `color/button/…` |
| **element** | Part inside the component | `label`, `icon-left`, `icon-right`, `placeholder` | `color/button/icon-left/…` |
| **concept** | Functional family (L2 only) | `action`, `status`, `surface`, `text`, `border`, `focus`, `decorative` | `color/action/…`, `color/status/…` |
| **property** | Visual property painted | `background`, `text`, `border`, `icon`, `surface`, `radius`, `size`, `width`, `height`, `padding`, `gap`, `line-height`, `family`, `weight` | `color/action/background/…` |
| **role** | Scale / variant | `primary`, `secondary`, `tertiary`, `brand`, `neutral`, `success`, `warning`, `danger`, `info`, `subtle`, `strong`, `inverse`, scale steps `50..950` | `color/action/background/primary/…` |
| **state** | Interaction state (L2/L3) | `default`, `hover`, `active`, `focused`, `disabled`, `read-only` | `color/action/background/primary/default` |

**Generic → specific, left → right.** Omit any slot that doesn't apply. Never reorder.

### Examples per tier

```
# PRIMITIVE  (no concept, no state)
color/bordeaux/600
color/neutral/900
space/5
radius/md
typography/size/xl
shadow/md

# SEMANTIC   (adds concept + role + state)
color/action/background/primary/default
color/text/primary/default
color/surface/base
color/border/default
color/focus/outer
radius/action/button
space/inline/md

# COMPONENT  (component slot, aliases to semantic)
color/button/background/primary/default
color/button/background/primary/hover
color/input/border/focused
color/card/background/default
space/button/padding/md/x
```

## 4. Modes

| Collection | Modes (now) | Modes (Phase 4+) |
|---|---|---|
| Primitives | `Default` (1 mode) | stay 1 |
| Semantics | `Light` (1 mode) | add `Dark`, `High-contrast` |
| Components | `Default` (1 mode) | add `Density: compact` only if needed |

**Rule:** each collection represents ONE axis of variation. Don't pile brand + theme + density into one collection.

## 5. Primitives — full list

### 5.1 Color (43 vars)

```
color/bordeaux/{50,100,200,300,400,500,600,700,800,900}      — 10
color/gold/{50,100,200,300,400,500,600,700,800,900}          — 10
color/neutral/{0,25,50,100,200,300,400,500,600,700,800,900,950} — 13
color/success/{500,600}                                       — 2
color/warning/{500,600}                                       — 2
color/danger/{500,600}                                        — 2
color/info/{500,600}                                          — 2
color/base/{white,black,transparent}                          — 3  (structural)
```

Exact hex values: see `../foundations/SKILL.md` §3.

### 5.2 Space — 18 vars

```
space/{0..17}   → 0,2,4,8,12,16,20,24,32,40,48,64,80,96,128,160,192,256
```

### 5.3 Radius — 8 vars

```
radius/{none,xs,sm,md,lg,xl,2xl,full}  → 0,4,8,12,20,28,36,9999
```

### 5.4 Typography — 28 vars

```
typography/size/{xs,sm,base,md,lg,xl,2xl,3xl,4xl}       — 9 (float)
typography/line-height/{xs,sm,base,md,lg,xl,2xl,3xl,4xl} — 9 (float)
typography/weight/{light,regular,semibold,bold,extrabold} — 5 (float: 300,400,600,700,800)
typography/letter-spacing/{display,heading,body,caption}  — 4 (float, %)
typography/family/sans                                    — 1 (string: "Nunito Sans")
```

### 5.5 Shadow — 4 (effect styles, not variables)

Figma Variables don't natively hold shadow composites yet. Shadows stay as **effect styles** named:

```
shadow/xs, shadow/sm, shadow/md, shadow/lg
```

When the Variables API supports shadow composites, migrate these.

### 5.6 Opacity — 5 vars

```
opacity/{0,25,50,75,100}  → 0, 0.25, 0.5, 0.75, 1
```

## 6. Semantics — the decision layer (light mode)

### 6.1 Surface

| Semantic | → Primitive | Role |
|---|---|---|
| `color/surface/base` | `color/base/white` | page / app background |
| `color/surface/raised` | `color/neutral/25` | elevated card over base |
| `color/surface/sunken` | `color/neutral/50` | recessed area, muted panel |
| `color/surface/overlay` | `color/neutral/900` @ 50% | modal scrim |
| `color/surface/inverse` | `color/neutral/900` | dark hero / inverse section |

### 6.2 Text

| Semantic | → Primitive | Role |
|---|---|---|
| `color/text/primary/default` | `color/neutral/900` | body text, default headings |
| `color/text/secondary/default` | `color/neutral/500` | captions, meta |
| `color/text/tertiary/default` | `color/neutral/400` | de-emphasized hints |
| `color/text/disabled/default` | `color/neutral/400` | disabled UI text |
| `color/text/on-brand/default` | `color/base/white` | text on bordeaux/dark surfaces |
| `color/text/link/default` | `color/bordeaux/700` | inline link |
| `color/text/link/hover` | `color/bordeaux/800` | link hover |

### 6.3 Border

| Semantic | → Primitive | Role |
|---|---|---|
| `color/border/subtle` | `color/neutral/100` | table rows, soft dividers |
| `color/border/default` | `color/neutral/200` | card, input, divider |
| `color/border/strong` | `color/neutral/300` | emphasized separator |
| `color/border/inverse` | `color/neutral/700` | borders on dark surfaces |

### 6.4 Action (button-y surfaces + their text)

| Semantic | → Primitive | Role |
|---|---|---|
| `color/action/background/primary/default` | `color/bordeaux/600` | brand button bg |
| `color/action/background/primary/hover` | `color/bordeaux/700` | +1 step darker |
| `color/action/background/primary/active` | `color/bordeaux/800` | +2 steps darker |
| `color/action/background/primary/disabled` | `color/neutral/200` | disabled |
| `color/action/background/secondary/default` | `color/base/white` | outline bg |
| `color/action/background/secondary/hover` | `color/neutral/50` | hover tint |
| `color/action/background/secondary/active` | `color/neutral/100` | pressed tint |
| `color/action/background/secondary/disabled` | `color/neutral/50` | disabled |
| `color/action/background/tertiary/default` | `color/base/transparent` | ghost button |
| `color/action/background/tertiary/hover` | `color/neutral/50` | ghost hover |
| `color/action/background/tertiary/active` | `color/neutral/100` | ghost active |
| `color/action/text/primary/default` | `color/base/white` | text on primary bg |
| `color/action/text/secondary/default` | `color/neutral/900` | text on outline bg |
| `color/action/text/tertiary/default` | `color/neutral/900` | text on ghost bg |
| `color/action/text/disabled/default` | `color/neutral/400` | disabled text |
| `color/action/border/secondary/default` | `color/neutral/300` | outline button stroke |
| `color/action/border/secondary/hover` | `color/neutral/400` | outline stroke hover |

### 6.5 Status (success / warning / danger / info)

For each role `{success, warning, danger, info}`:

| Semantic | → Primitive |
|---|---|
| `color/status/background/<role>/subtle` | `color/<role>/500` @ 10% tint (via `color/<role>/500` with opacity) |
| `color/status/background/<role>/solid` | `color/<role>/500` |
| `color/status/text/<role>/default` | `color/<role>/600` |
| `color/status/border/<role>/default` | `color/<role>/500` |
| `color/status/icon/<role>/default` | `color/<role>/600` |

### 6.6 Focus

| Semantic | → Primitive | Role |
|---|---|---|
| `color/focus/inner` | `color/base/white` | 2px inner ring |
| `color/focus/outer` | `color/bordeaux/600` | 2px outer ring (9.28:1 vs white) |

### 6.7 Radius (semantic)

| Semantic | → Primitive |
|---|---|
| `radius/action/default` | `radius/md` (12) |
| `radius/action/compact` | `radius/sm` (8) |
| `radius/surface/default` | `radius/lg` (20) |
| `radius/surface/large` | `radius/xl` (28) |
| `radius/overlay/pill` | `radius/full` |

### 6.8 Space (semantic — inline/stack/inset)

Follow Steve Schoger's spacing roles:

| Semantic | → Primitive | Use |
|---|---|---|
| `space/inline/xs` | `space/2` (4) | icon ↔ icon |
| `space/inline/sm` | `space/3` (8) | icon ↔ text |
| `space/inline/md` | `space/5` (16) | default inline gap |
| `space/inline/lg` | `space/7` (24) | wide inline gap |
| `space/stack/xs` | `space/3` (8) | tight vertical rhythm |
| `space/stack/sm` | `space/5` (16) | paragraph gap |
| `space/stack/md` | `space/7` (24) | section inner |
| `space/stack/lg` | `space/9` (40) | section outer |
| `space/stack/xl` | `space/13` (96) | hero vertical |
| `space/inset/xs` | `space/3` (8) | chip padding |
| `space/inset/sm` | `space/4` (12) | button-sm padding |
| `space/inset/md` | `space/5` (16) | card padding |
| `space/inset/lg` | `space/7` (24) | modal padding |

## 7. Component tokens — the 12 MVP

Pattern: `type / component / property / role / state`. Component tokens alias to semantics.

### 7.1 Button

| Variant × State × Property | → Semantic |
|---|---|
| `color/button/background/primary/{default,hover,active,disabled}` | → `color/action/background/primary/{same state}` |
| `color/button/background/secondary/{default,hover,active,disabled}` | → `color/action/background/secondary/{same state}` |
| `color/button/background/tertiary/{default,hover,active,disabled}` | → `color/action/background/tertiary/{same state}` |
| `color/button/text/primary/default` | → `color/action/text/primary/default` |
| `color/button/text/secondary/default` | → `color/action/text/secondary/default` |
| `color/button/text/tertiary/default` | → `color/action/text/tertiary/default` |
| `color/button/border/secondary/default` | → `color/action/border/secondary/default` |
| `color/button/border/secondary/hover` | → `color/action/border/secondary/hover` |
| `radius/button/default` | → `radius/action/default` |
| `space/button/padding/sm/x` | → `space/5` (16) |
| `space/button/padding/sm/y` | → `space/3` (8) |
| `space/button/padding/md/x` | → `space/7` (24) |
| `space/button/padding/md/y` | → `space/4` (12) |
| `space/button/padding/lg/x` | → `space/8` (32) |
| `space/button/padding/lg/y` | → `space/5` (16) |
| `space/button/gap` | → `space/inline/sm` (8) |

### 7.2 Input

| Token | → Semantic |
|---|---|
| `color/input/background/default` | `color/surface/base` |
| `color/input/background/disabled` | `color/surface/sunken` |
| `color/input/border/default` | `color/border/default` |
| `color/input/border/hover` | `color/border/strong` |
| `color/input/border/focused` | `color/focus/outer` |
| `color/input/border/error` | `color/status/border/danger/default` |
| `color/input/border/disabled` | `color/border/subtle` |
| `color/input/text/default` | `color/text/primary/default` |
| `color/input/text/placeholder` | `color/text/tertiary/default` |
| `color/input/text/disabled` | `color/text/disabled/default` |
| `radius/input/default` | `radius/action/default` |
| `space/input/padding/x` | `space/5` (16) |
| `space/input/padding/y` | `space/4` (12) |

### 7.3 Select

Same tokens as Input + 2 extras:

| Token | → Semantic |
|---|---|
| `color/select/icon/default` | `color/text/secondary/default` |
| `color/select/menu/background` | `color/surface/raised` |

### 7.4 Checkbox

| Token | → Semantic |
|---|---|
| `color/checkbox/background/unchecked` | `color/surface/base` |
| `color/checkbox/background/checked` | `color/action/background/primary/default` |
| `color/checkbox/background/disabled` | `color/surface/sunken` |
| `color/checkbox/border/unchecked` | `color/border/strong` |
| `color/checkbox/border/checked` | `color/action/background/primary/default` |
| `color/checkbox/icon/checked` | `color/base/white` |
| `radius/checkbox` | `radius/xs` (4) |

### 7.5 Radio

| Token | → Semantic |
|---|---|
| `color/radio/background/unchecked` | `color/surface/base` |
| `color/radio/background/checked` | `color/action/background/primary/default` |
| `color/radio/border/unchecked` | `color/border/strong` |
| `color/radio/border/checked` | `color/action/background/primary/default` |
| `color/radio/dot/checked` | `color/base/white` |
| `radius/radio` | `radius/full` |

### 7.6 Switch

| Token | → Semantic |
|---|---|
| `color/switch/track/off` | `color/neutral/300` |
| `color/switch/track/on` | `color/action/background/primary/default` |
| `color/switch/track/disabled` | `color/neutral/200` |
| `color/switch/thumb/default` | `color/base/white` |
| `radius/switch/track` | `radius/full` |
| `radius/switch/thumb` | `radius/full` |

### 7.7 Badge

| Token | → Semantic |
|---|---|
| `color/badge/background/brand` | `color/bordeaux/100` |
| `color/badge/background/success` | `color/status/background/success/subtle` |
| `color/badge/background/warning` | `color/status/background/warning/subtle` |
| `color/badge/background/danger` | `color/status/background/danger/subtle` |
| `color/badge/background/info` | `color/status/background/info/subtle` |
| `color/badge/background/neutral` | `color/neutral/100` |
| `color/badge/text/brand` | `color/bordeaux/700` |
| `color/badge/text/success` | `color/status/text/success/default` |
| `color/badge/text/warning` | `color/status/text/warning/default` |
| `color/badge/text/danger` | `color/status/text/danger/default` |
| `color/badge/text/info` | `color/status/text/info/default` |
| `color/badge/text/neutral` | `color/text/secondary/default` |
| `radius/badge` | `radius/full` |
| `space/badge/padding/x` | `space/4` (12) |
| `space/badge/padding/y` | `space/1` (2) |

### 7.8 Tag

Same as Badge but with a stronger stroke (uses `radius/sm` instead of `full`):

| Token | → Semantic |
|---|---|
| `color/tag/background/*` | same as Badge background |
| `color/tag/text/*` | same as Badge text |
| `color/tag/border/*` | `color/<role>/500` |
| `radius/tag` | `radius/sm` (8) |

### 7.9 Card

| Token | → Semantic |
|---|---|
| `color/card/background/default` | `color/surface/base` |
| `color/card/background/raised` | `color/surface/raised` |
| `color/card/border/default` | `color/border/default` |
| `radius/card/default` | `radius/surface/default` (20) |
| `space/card/padding` | `space/inset/md` (16) |
| `space/card/padding/large` | `space/inset/lg` (24) |
| `space/card/gap` | `space/stack/sm` (16) |
| `shadow/card/default` | (effect style) `shadow/sm` |

### 7.10 Modal

| Token | → Semantic |
|---|---|
| `color/modal/background/default` | `color/surface/base` |
| `color/modal/overlay` | `color/surface/overlay` |
| `color/modal/border/default` | `color/border/default` |
| `radius/modal/default` | `radius/surface/default` (20) |
| `space/modal/padding` | `space/inset/lg` (24) |
| `space/modal/gap` | `space/stack/md` (24) |
| `shadow/modal/default` | (effect style) `shadow/lg` |

### 7.11 Tooltip

| Token | → Semantic |
|---|---|
| `color/tooltip/background/default` | `color/surface/inverse` (neutral-900) |
| `color/tooltip/text/default` | `color/text/on-brand/default` |
| `radius/tooltip/default` | `radius/sm` (8) |
| `space/tooltip/padding/x` | `space/4` (12) |
| `space/tooltip/padding/y` | `space/3` (8) |
| `shadow/tooltip/default` | (effect style) `shadow/md` |

### 7.12 Alert

| Token | → Semantic |
|---|---|
| `color/alert/background/info` | `color/status/background/info/subtle` |
| `color/alert/background/success` | `color/status/background/success/subtle` |
| `color/alert/background/warning` | `color/status/background/warning/subtle` |
| `color/alert/background/danger` | `color/status/background/danger/subtle` |
| `color/alert/text/<role>` | `color/status/text/<role>/default` |
| `color/alert/border/<role>` | `color/status/border/<role>/default` |
| `color/alert/icon/<role>` | `color/status/icon/<role>/default` |
| `radius/alert/default` | `radius/action/default` (12) |
| `space/alert/padding` | `space/inset/md` (16) |
| `space/alert/gap` | `space/inline/sm` (8) |

## 8. Scopes (Figma Variable scopes)

Restrict where a variable appears in pickers. Keep clutter low.

| Variable type | Default scopes |
|---|---|
| `color/surface/*` | `FRAME_FILL`, `SHAPE_FILL` |
| `color/text/*` | `TEXT_FILL` |
| `color/border/*` | `STROKE_COLOR` |
| `color/action/background/*` | `FRAME_FILL`, `SHAPE_FILL` |
| `color/action/text/*` | `TEXT_FILL` |
| `color/focus/*` | `STROKE_COLOR` |
| `space/*` (primitive) | `GAP`, `WIDTH_HEIGHT` (left broad — primitives can appear anywhere) |
| `space/button/padding/*` | `GAP` |
| `space/*/gap` | `GAP` |
| `radius/*` | `CORNER_RADIUS` |
| `typography/size/*` | `FONT_SIZE` |

**Rule:** semantic + component variables should be scope-restricted. Primitives stay open (someone will always need to reach for one).

## 9. Export pipeline (Level 3 target)

```
Figma Variables
      ↓  (export via Figma REST API or Tokens Studio plugin)
tokens.json  (DTCG format — W3C design tokens community group)
      ↓  (Style Dictionary build)
      ├─ css/tokens.css      — CSS custom properties
      ├─ css/light.css       — semantic Light mode
      ├─ ts/tokens.ts        — typed exports
      └─ tailwind.config.js  — if a consumer uses Tailwind
```

DTCG format for Primitives example:

```json
{
  "color": {
    "bordeaux": {
      "600": {
        "$type": "color",
        "$value": "#8A1A2B",
        "$description": "Brand primary, button-primary-bg, focus-outer"
      }
    }
  }
}
```

Alias (Semantic → Primitive):

```json
{
  "color": {
    "action": {
      "background": {
        "primary": {
          "default": {
            "$type": "color",
            "$value": "{color.bordeaux.600}"
          }
        }
      }
    }
  }
}
```

## 10. The hard rules

1. **No component references a primitive directly.** Must go through a semantic. If the semantic doesn't exist, create it.
2. **Semantic names are intent, not value.** `color/text/primary` NOT `color/text/neutral-900`.
3. **One collection per variation axis.** Theme ≠ Density ≠ Brand.
4. **Every semantic has a scope.** Prevents `color/text/primary/default` from showing up in a fill picker for a rectangle.
5. **Every component token has a semantic parent.** If you can't find one, the semantic layer has a hole.
6. **CTI order is fixed.** Never reorder slots.
7. **Slash separator** — `color/action/background/primary/default`, not `color-action-…`.
8. **AA contrast is proven BEFORE a semantic is added.** Check against `../accessibility/SKILL.md` §3.

## 11. Related

- `../foundations/SKILL.md` — feeds every primitive value (§3 color, §4 type, §5 space, §6 radius, §7 shadow)
- `../accessibility/SKILL.md` — governs every semantic color pairing (contrast gate)
- `../naming-conventions/SKILL.md` — naming scheme in prose (this file is the authoritative token-by-token list)
- `../components/SKILL.md` — components only reference §7 of this file
