---
name: gotan-foundations
description: Foundations (color, typography, space, radius, shadow, grid, icons) for GOTAN DS. Written in Phase 2 after ingesting Elisa Castro's "Auditoría y Foundations" PDF. Use whenever building or auditing any foundation value, or when a component picks a primitive.
metadata:
  source: Elisa Castro — Curso Design System - Sesión 03 — Auditoría y Foundations
  version: 0.2.0
  status: active
  phase: 2
---

# Foundations — GOTAN DS

> Foundations are the DS's DNA. Everything else inherits from here. Every value below is a **primitive** — components never reference these directly; they go through semantic (Phase 3).

## 1. Method (Elisa, Sesión 03)

### Audit vs. Inventory (legacy only)

| Term | Nature | Output |
|---|---|---|
| **Inventario** | Quantitative | "We have 10 buttons, 8 greys" |
| **Auditoría** | Qualitative | "Keep this one, it passes AA" |

Three steps on a legacy product: **Recolección** (screenshots incl. hover/focus/disabled) → **Categorización** (dump in FigJam, group by function; isolation exposes debt) → **Consolidación** (clean the values; they become the mathematical start of Foundations).

### Debt signals Elisa calls out
- Three near-identical pinks (`#E7A5CF`, `#D7CDFA`, `#B0A6D4`)
- Random size progressions (13, 14, 15, 18, 22 px)
- Odd spacings (`padding: 13px`, `gap: 11px`)
- Incomplete / inconsistent interactive states
- Mixed type families inside one UI
- A11y-broken color (`contrast: 2.78:1 → FAIL`)

### Gotan = greenfield
No legacy product to audit. Audit replaced by a *look-and-feel* decision pass (recorded in §Decisions below). If Gotan ever consumes a legacy product, come back here and run the 3 steps.

---

## 2. Decisions logged (Juan, 2026-12-04)

| Block | Pick | Why |
|---|---|---|
| Palette | **Tango-inspired warm** (bordeaux primary + gold accent + warm neutrals) | Expressive Latin character; differentiator vs the Linear/Vercel navy cliché |
| Type family | **Nunito Sans solo** (300/400/600/700/800) | Rounded humanist, matches the warm palette; single family = lowest friction |
| Spacing base | **4px** | Finer control for product/SaaS portfolio work (forms, tables) |
| Type scale | **1.414 — Augmented Fourth** | Cinematic hierarchy; portfolio hero-first; 127px display at top |
| Radius | **Round** (md 12, lg 20) | Playful, consumer-leaning; echoes Nunito's rounded counters |
| Shadow | **Subtle, layered** (4 levels, 4–10% opacity) | Modern product elevation, not Material-heavy |

---

## 3. Color — Calibración cromática

Ramps go 50 → 900 (10 steps). 500 is the *base* saturation. Ramp strategy:
- `50–200` → surfaces, subtle fills, pale badges
- `300–400` → hover states, non-text decorative (contrast often too low for body text)
- `500` → maximum saturation reference point
- `600–700` → **text / icon / border defaults** (first step that passes AA on white)
- `800–900` → emphatic text, inverse surfaces

### 3.1 Bordeaux (primary)

| Step | Hex | On white | WCAG | Role |
|---|---|---|---|---|
| 50 | `#FDF5F5` | 1.07:1 | — | surface-primary-subtle |
| 100 | `#FAE5E7` | 1.21:1 | — | badge-primary-bg |
| 200 | `#F2C2C8` | 1.58:1 | — | divider-primary-strong |
| 300 | `#E79BA5` | 2.18:1 | — | state-primary-hover-subtle |
| 400 | `#D56374` | 3.58:1 | AA-large | state-primary-active-subtle |
| **500** | `#B82E44` | 5.98:1 | AA | large-text accent, non-primary CTA |
| **600** | `#8A1A2B` | 9.28:1 | **AAA** | **brand-primary, button-primary-bg, focus-outer** |
| 700 | `#6B1322` | 12.06:1 | AAA | link-primary-default |
| 800 | `#4F0D1A` | 14.95:1 | AAA | heading-emphasis-on-light |
| 900 | `#330814` | 17.71:1 | AAA | ink-primary (dark mode bg) |

### 3.2 Gold (accent — non-text at 400, text only from 600)

| Step | Hex | On white | WCAG | Role |
|---|---|---|---|---|
| 50 | `#FDF8EC` | 1.06:1 | — | surface-accent-subtle |
| 100 | `#FAEDC8` | 1.17:1 | — | badge-accent-bg |
| 200 | `#F5D983` | 1.39:1 | — | decorative-only |
| 300 | `#EFC54F` | 1.64:1 | — | highlight-fill (non-text) |
| **400** | `#D4A14A` | 2.33:1 | — | **accent-decorative, hover-indicator** (non-text) |
| 500 | `#B0872F` | 3.31:1 | AA-large | large-text accent only |
| **600** | `#8A6821` | 5.14:1 | AA | **accent-text-on-light** |
| 700 | `#6B5016` | 7.54:1 | AAA | accent-text-emphasis |
| 800 | `#4F3A0F` | 10.80:1 | AAA | heading-on-gold-surface |
| 900 | `#332508` | 14.91:1 | AAA | ink-accent |

### 3.3 Warm Neutrals (red undertone — not cool greys)

| Step | Hex | On white | WCAG | Role |
|---|---|---|---|---|
| 0 | `#FFFFFF` | 1.00:1 | — | surface-base |
| 25 | `#FDFAF8` | 1.04:1 | — | surface-raised |
| 50 | `#F8F3EF` | 1.10:1 | — | surface-sunken |
| 100 | `#EFE6DE` | 1.23:1 | — | divider-subtle |
| 200 | `#E0D3C7` | 1.47:1 | — | divider-default, border-subtle |
| 300 | `#BFB0A3` | 2.11:1 | — | border-default, placeholder |
| 400 | `#948577` | 3.57:1 | AA-large | icon-disabled, text-disabled |
| **500** | `#6D6055` | 6.08:1 | AA | **text-secondary** |
| **600** | `#4F453D` | 9.33:1 | **AAA** | **text-primary (soft)**, icon-default |
| 700 | `#38302A` | 12.93:1 | AAA | text-primary (strong) |
| 800 | `#26201C` | 16.08:1 | AAA | heading-primary |
| **900** | `#17120F` | 18.59:1 | AAA | **ink-default (default body)** |
| 950 | `#0C0908` | 19.84:1 | AAA | ink-emphasis, dark-mode-bg |

### 3.4 Semantic (reserved hues, Gotan-tuned)

All 600 steps are text-safe on white (AA+).

| Family | 500 (surface / non-text) | 600 (text / icon) | Contrast 600:white |
|---|---|---|---|
| **Success** | `#2E7D5B` | `#1F5A42` | 8.08:1 AAA |
| **Warning** | `#D97706` | `#B45309` | 5.02:1 AA |
| **Danger** | `#DC2626` | `#B91C1C` | 6.47:1 AA |
| **Info** | `#0369A1` | `#075985` | 7.56:1 AAA |

### 3.5 Focus ring (double, from accessibility SKILL)

| Role | Token | Hex | Notes |
|---|---|---|---|
| Focus inner | `--focus-inner` | `#FFFFFF` | 2px |
| Focus outer | `--focus-outer` | `#8A1A2B` (bordeaux-600) | 2px; 9.28:1 vs inner — satisfies ≥9:1 double-ring rule from `../accessibility/SKILL.md` §4 |

---

## 4. Typography

### 4.1 Family + weights

| Role | Family | Weight |
|---|---|---|
| Hero / display | Nunito Sans | 800 (ExtraBold) |
| Heading | Nunito Sans | 700 (Bold) |
| Subheading | Nunito Sans | 600 (SemiBold) |
| UI / label | Nunito Sans | 600 (SemiBold) |
| Body | Nunito Sans | 400 (Regular) |
| Caption / meta | Nunito Sans | 400 (Regular) |

**Letter-spacing**: display -0.02em · heading -0.01em · body 0 · caption 0.01em.

### 4.2 Scale (base 16, ratio 1.414 Augmented Fourth)

| Token | px | rem | Role | Line-height (≥1.5×) |
|---|---|---|---|---|
| `text-xs` | 11 | 0.6875 | tiny meta | 16 (1.45× — AA exception, see §4.3) |
| `text-sm` | 14 | 0.875 | caption / label | 20 |
| `text-base` | 16 | 1 | body default | 24 (1.5×) |
| `text-md` | 23 | 1.4375 | subheading | 32 |
| `text-lg` | 32 | 2 | H3 | 40 |
| `text-xl` | 45 | 2.8125 | H2 | 52 |
| `text-2xl` | 64 | 4 | H1 | 72 |
| `text-3xl` | 90 | 5.625 | display | 96 |
| `text-4xl` | 127 | 7.9375 | hero | 128 |

### 4.3 WCAG 1.4.12 Text Spacing (AA)

Content doesn't require these values natively — but UI must **not break** when the user forces them:
- Line-height ≥ 1.5× font size (exception: `text-xs` caption is 1.45× — only used for non-essential meta)
- Paragraph spacing ≥ 2× font size
- Letter-spacing accepts up to 0.12×
- Word-spacing accepts up to 0.16×

### 4.4 Responsive strategy

Mobile uses a compressed scale (ratio 1.200) from `md` up; `xs`/`sm`/`base` stay fixed.

| Token | Desktop (1.414) | Mobile (1.200) |
|---|---|---|
| `text-base` | 16 | 16 |
| `text-md` | 23 | 19 |
| `text-lg` | 32 | 23 |
| `text-xl` | 45 | 28 |
| `text-2xl` | 64 | 33 |
| `text-3xl` | 90 | 40 |
| `text-4xl` | 127 | 48 |

---

## 5. Spacing — 4px system

Every dimension (padding, margin, gap, size) must be divisible by 4. Scale below has 18 steps.

| Token | px | rem | Typical use |
|---|---|---|---|
| `space-0` | 0 | 0 | reset |
| `space-1` | 2 | 0.125 | hairline, inner icon padding |
| `space-2` | 4 | 0.25 | inline icon gap |
| `space-3` | 8 | 0.5 | tight gap, chip padding-y |
| `space-4` | 12 | 0.75 | button padding-y small |
| `space-5` | 16 | 1 | base gap, card padding |
| `space-6` | 20 | 1.25 | card padding-md |
| `space-7` | 24 | 1.5 | section inner padding |
| `space-8` | 32 | 2 | row gap, modal padding |
| `space-9` | 40 | 2.5 | section gap |
| `space-10` | 48 | 3 | hero inner |
| `space-11` | 64 | 4 | hero / page gutter |
| `space-12` | 80 | 5 | desktop page margin |
| `space-13` | 96 | 6 | section vertical |
| `space-14` | 128 | 8 | hero vertical |
| `space-15` | 160 | 10 | brand hero vertical |
| `space-16` | 192 | 12 | campaign-grade |
| `space-17` | 256 | 16 | max |

---

## 6. Radius

| Token | px | Role |
|---|---|---|
| `radius-none` | 0 | reset |
| `radius-xs` | 4 | chips, inline badges |
| `radius-sm` | 8 | small buttons, inputs tight |
| **`radius-md`** | **12** | **default button, input, select** |
| `radius-lg` | 20 | cards, modal, panel |
| `radius-xl` | 28 | hero cards, floating tiles |
| `radius-2xl` | 36 | marketing visuals |
| `radius-full` | 9999 | avatars, pills, toggle switch |

---

## 7. Shadow (elevation — subtle, layered)

4 levels, warm-tinted (slight red to match the neutral family), low opacity.

| Token | Value | Use |
|---|---|---|
| `shadow-xs` | `0 1px 2px rgba(23, 18, 15, 0.04)` | input, subtle raise |
| `shadow-sm` | `0 2px 4px rgba(23, 18, 15, 0.06)` | card default |
| `shadow-md` | `0 4px 8px rgba(23, 18, 15, 0.08)` | dropdown, popover |
| `shadow-lg` | `0 8px 24px rgba(23, 18, 15, 0.10)` | modal, sheet |

`rgba(23, 18, 15, …)` = `neutral-900` as the shadow tint — warmer than pure black, blends with the palette.

---

## 8. Grid + Breakpoints

### 8.1 Breakpoints (Elisa, Session 03)

| Name | Min | Columns | Gutter | Margin |
|---|---|---|---|---|
| `xs` | 320 | 4 | 16 | 16 |
| `sm` | 360 | 4 | 16 | 16 |
| `md` | 768 | 8 | 24 | 40 |
| `lg` | 1024 | 12 | 24 | 80 |
| `xl` | 1200 | 12 | 24 | 80 |
| `2xl` | 1440 | 12 | 32 | 96 |

### 8.2 Content-width ceiling

- `md` tablet: content max 688px
- `lg` desktop: content max 1120px
- `xl+`: content max 1280px

---

## 9. Icons (defined deeper in Phase 4)

- **Style**: outline, 2px stroke, rounded caps + joins (matches Nunito's roundness)
- **Base grid**: 24×24
- **Sizes**: 16, 20, 24, 32, 48
- **Accessible**: decorative → `aria-hidden="true"`; interactive → `aria-label`

---

## 10. How to apply

Any time you're about to add a value:

1. **Is it a color?** → check §3; must pass §3 of `../accessibility/SKILL.md` before being added as a primitive.
2. **Is it a size?** → it must be divisible by 4 (§5). If it isn't, fix it, don't document the exception.
3. **Is it a type size?** → it must come from §4.2. No custom px.
4. **Is it a shadow?** → must be one of §7's four levels. Don't invent new elevations.
5. **Is it a radius?** → use §6 only; buttons default to `radius-md`.

Any value that wants to live outside these scales is a smell. Fix the smell, not the token.

---

## 11. Related

- `../accessibility/SKILL.md` — contrast gate (§3)
- `../tokens/SKILL.md` — Phase 3 turns these primitives into semantic layer (surface-*, text-*, border-*, state-*)
- `../naming-conventions/SKILL.md` — naming rule for every token above
- `../components/SKILL.md` — how components consume semantic (never primitive)
