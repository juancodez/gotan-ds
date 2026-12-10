---
name: gotan-components
description: The 12 MVP components for GOTAN DS and the 4 conditions every component must meet before shipping. From Elisa Castro's "Proyecto final de curso". Use when designing, auditing, or reviewing any Gotan component.
metadata:
  source: Elisa Castro — Proyecto final de curso
  version: 0.1.0
  total: 12
---

# Components — GOTAN DS

## 1. The 4 conditions — non-negotiable

Every Gotan component must pass **all four** before it is published.

| # | Condition | Means |
|---|---|---|
| 1 | **Accessible** | Contrast passes AA on every variant + every mode. Focus-visible + double-ring applied. Keyboard operable. See `../accessibility/SKILL.md`. |
| 2 | **Only variables** | No loose color, no loose px. Every property pulls from semantic tokens. See `../tokens/SKILL.md`. |
| 3 | **Auto layout + component properties** | Adapts to content. Configured without detaching. Variants + props cover every state. |
| 4 | **Description + spec sheet** | Written WHEN the component is done. Includes: when to use, anatomy, rules, do/don't. See §4 below. |

## 2. The 12 MVP components

Build order: top to bottom. Each row shows the minimum variants the component must ship.

| # | Level | Component | Minimum variants |
|---|---|---|---|
| 1 | Base | **Button** | `variant: primary / secondary / ghost` × `size: sm / md / lg` × `icon: none / leading / trailing / iconOnly` |
| 2 | Base | **Icon** | Small set in one base size, scalable (16/20/24). Stroke style decided in Phase 2. |
| 3 | Base | **Badge / Tag** | `tone: neutral / success / warning / error` |
| 4 | Forms | **Input (text)** | With `label`, `helper`, `error`; `size: sm / md` |
| 5 | Forms | **Checkbox + Radio** | `state: checked / unchecked / disabled` (+ indeterminate for checkbox) |
| 6 | Forms | **Switch** | `on / off / disabled` |
| 7 | Forms | **Select** | `closed / open`, `with error` |
| 8 | Content | **Avatar** | 3 sizes; `image` + `initials` fallback |
| 9 | Content | **Card** | `with image / without`, `with actions` |
| 10 | Feedback | **Alert / Toast** | `info / success / warning / error` |
| 11 | Navigation | **Tabs** | `active / inactive / hover` |
| 12 | Structure | **Modal** | With `title`, `content`, `actions` |

## 3. Per-component check before "done"

For each component, work this checklist in order:

1. **Anatomy**
   - Name every sub-element (label, icon-leading, container, trailing-affix…).
   - Decide which slots are fixed vs. configurable.
2. **Variants + properties**
   - Define property set + values. Use `../naming-conventions/SKILL.md` §2.
   - Build the Figma variant matrix.
3. **States**
   - default, hover, focus-visible, pressed, disabled. (Loading if relevant.)
4. **Tokens**
   - Replace every color/radius/space/font with a semantic variable.
5. **Accessibility**
   - Contrast on every variant. Focus ring (double, 2px, 3:1). Keyboard reachable.
6. **Autolayout**
   - Hug/fill set correctly. Resizes gracefully from `sm` to `lg`.
7. **Spec sheet** (see §4).

## 4. Spec sheet template

Every Gotan component has a spec sheet beside it on the Components page. Use this structure:

```md
# <ComponentName>

## When to use
One-line purpose. Include a "don't use when" if non-obvious.

## Anatomy
- Labelled image of parts.
- List each slot (label, icon, trailing, …) with "fixed / optional / configurable".

## Variants + properties
| Property | Values | Default |
|---|---|---|
| … | … | … |

## States
default, hover, focus-visible, pressed, disabled (+ others)

## Tokens used
- `semantic/color/accent/default`
- `semantic/radius/control`
- `semantic/space/md`
- …

## Accessibility
- Minimum hit area: …
- Focus pattern: …
- Keyboard: Tab / Space / Enter / Esc behavior
- Screen reader label: …

## Do / Don't
- ✅ Do: short, specific guidance
- ❌ Don't: common misuse

## Changelog
- v0.1.0 — created
```

## 5. Review before release

Reviewer answers YES or sends back:

- [ ] Meets all 4 conditions?
- [ ] Spec sheet complete?
- [ ] Changelog entry drafted?
- [ ] Zero detach required for any supported state?

## 6. Related

- `../accessibility/SKILL.md` — condition #1
- `../naming-conventions/SKILL.md` — variant + property naming
- `../tokens/SKILL.md` — condition #2 depends on this
- `../standards/SKILL.md` — SEMVER + deprecation when a component is replaced
