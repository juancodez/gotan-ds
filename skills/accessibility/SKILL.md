---
name: gotan-accessibility
description: Accessibility rules for the GOTAN DS, distilled from Elisa Castro's Design System course (Session 02). Use whenever touching color, type, interactive states, focus behavior, or any component in Gotan DS. These rules are set BEFORE foundations so every token is born compliant.
metadata:
  source: Elisa Castro — Curso Design System - Sesión 02 — Accesibilidad
  target: WCAG 2.2 Level AA
  version: 0.1.0
---

# Accessibility — GOTAN DS

> Elisa's method: define a11y before foundations. If contrast rules exist first, every color token in Phase 2 is born compliant — no retrofit, no exception list.

## 1. POUR — the 4 principles

Every a11y decision must ladder up to one of these.

| Letter | Principle | Means |
|---|---|---|
| **P** | Perceivable | Information + UI reach the senses (sight/hearing/touch). Text alternatives, contrast, captions. |
| **O** | Operable | Any input device — keyboard, switch, touch. Nothing relies exclusively on hover or precise pointer. |
| **U** | Understandable | Predictable text + behavior. No surprising navigation, no inconsistent patterns. |
| **R** | Robust | Works with assistive tech, old + new browsers. Semantic markup, no custom controls without ARIA. |

## 2. WCAG target — WCAG 2.2 Level AA

| Level | Meaning | Use |
|---|---|---|
| A | Basic minimum | Insufficient for modern products — excludes users with special needs. |
| **AA** ⭐ | **Industry standard — our target** | Real objective for any viable inclusive digital product. |
| AAA | Extreme (7:1) | Breaks visual hierarchy. Only mandatory for Gov / Health / Emergency. |

**Decision for Gotan: AA for all tokens and components in v1.**

## 3. Contrast ratios (hard rules, no exceptions)

| Element | Ratio | WCAG |
|---|---|---|
| Normal text (<24px or <18.66px bold) | **≥ 4.5 : 1** | 1.4.3 |
| Large text (≥24px or ≥18.66px bold) | **≥ 3 : 1** | 1.4.3 |
| UI components, icons, form field boundaries | **≥ 3 : 1** | 1.4.11 |
| Focus indicator vs adjacent color | **≥ 3 : 1** | 2.4.13 |
| Inner ring vs outer ring (double focus) | **≥ 9 : 1** | — (technique) |

Validate every color pairing in Phase 2 against this table before adding the variable.

## 4. Focus rings — WCAG 2.4.13 (Focus Appearance)

> The focus ring is to keyboard users what the mouse cursor is to mouse users.

### Use `:focus-visible` — not `:focus`

- `:focus` fires on **any** input method (mouse/keyboard/touch) — visual noise for mouse users.
- `:focus-visible` fires **only during keyboard navigation** — clean UI for mouse users, keyboard users still get the guide.
- Rule: **always `:focus-visible`** unless there is an explicit reason otherwise.

### Construction rules

| Rule | Value |
|---|---|
| Minimum thickness | **2 px** (3 px for stronger brand presence is allowed) |
| Minimum contrast | **3 : 1** vs adjacent colors |
| Position | Prefer `outline-offset` (contrast only vs outer bg) — recommended |

### The double focus ring technique (Gotan default)

Two layers with **≥ 9 : 1** contrast between them so one is always visible on any background.

```css
:focus-visible {
  /* inner indicator */
  outline: 2px solid var(--focus-inner); /* light, e.g. #FFFFFF */
  outline-offset: 0;
  /* outer indicator */
  box-shadow: 0 0 0 4px var(--focus-outer); /* brand, e.g. #0A2996 */
}
```

### Focus not obscured

- **WCAG 2.4.11 (AA)**: the focused component must remain at least partially visible — nothing can fully cover it.
- **WCAG 2.4.12 (AAA)**: no component in a focus state may be hidden at all.

Applies to modals, cookie banners, floating notifications.

## 5. Focus order — WCAG 2.4.3

### Default order

Top → bottom, left → right. Reverse for RTL languages.

### Document the order on complex components

Number the focus order inside the component spec sheet (e.g. DatePicker: #1 label, #2 trigger, #3 month, #4 ‹, #5 ›, #6 day grid, #7 Cancel, #8 Apply).

### Modal focus pattern — 5 steps

1. **Trigger activation** — user activates the button.
2. **Focus shift** — focus moves to the first interactive element inside (typically the close button).
3. **Focus isolation (trap)** — Tab/Shift+Tab stay inside the modal until it closes.
4. **Component close** — user dismisses (close button, Esc, backdrop).
5. **Focus restoration** — focus returns to the trigger that opened the modal.

Document all 5 steps on the Modal spec sheet. Pattern applies to any floating container (sidesheet, popover with dismiss).

## 6. Other decorative / interactive conventions

- **Decorative icons** must be `aria-hidden="true"`. **Interactive icons** need an accessible label (`aria-label` or visible text).
- **Live regions** (toast/alert) must declare role appropriately: `role="status"` for info/success, `role="alert"` for error/warning.
- **Hit area** minimum 24×24 CSS pixels (WCAG 2.5.8 Target Size Minimum, AA). Prefer 44×44 (iOS) / 48×48 (Android) for primary actions.

## 7. Tooling (Elisa's recommendations)

- Figma plugin: **Stark** — colorblindness + low-vision simulation.
- Figma plugin: **Checklist Accesibilidad en Español** (Alicia Parras).
- Browser: DevTools accessibility pane + Lighthouse.

## 8. How to apply this skill

When building any Gotan DS token, component, or page:

1. Check **contrast** against §3 before adding a color variable.
2. Design the **focus-visible** state with the double-ring technique (§4) for every interactive component.
3. Document the **focus order** (§5) on the component spec sheet when it has >1 interactive child.
4. Reach **AA** everywhere; flag any exception in the component's spec sheet with a written rationale.

## 9. Related

- `../standards/SKILL.md` — SEMVER, deprecation, maturity (how a11y rules are versioned)
- `../components/SKILL.md` — the 4 conditions per component (accessibility is condition #1)
- `../tokens/SKILL.md` — token architecture (how focus/bg/text relate semantically)
