# GOTAN — Portfolio Design System

Learning + production DS by Juan Gomez-Vara. Built step-by-step through Elisa Castro's Design System course (@uiux_elisa) with Claude as pair-builder.

- **Target maturity:** Level 3 — Figma ↔ code sync
- **WCAG target:** 2.2 Level AA
- **Status:** v0.2.0-dev (Phase 2 — Foundations, skill complete, Figma build pending)
- **Figma:** `GOTAN DS` — fileKey `chYKTJ71orqQzhcqiMoiG2`

## Phases

| # | Phase | Status | Elisa PDF |
|---|---|---|---|
| 0 | Setup — Figma file + page skeleton + Cover | ✅ done | — |
| 1 | Accessibility (POUR, WCAG AA, focus rules) | ✅ done | Accesibilidad |
| 2 | Foundations — color, type, space, radius, shadow, grid | 🔄 skill done, Figma pending | Auditoría y Foundations |
| 3 | Tokens — primitive → semantic → component | ⏳ | Design Tokens |
| 4 | Components — the 12 MVP | ⏳ | Componentes, Doc, Gobernanza |
| 5 | Documentation + principles + governance | ⏳ | Componentes, Doc, Gobernanza |

## Skills (living rules distilled from Elisa)

Every skill is a `SKILL.md` at `skills/<name>/`. Load the one relevant to the task you're starting.

| Skill | Purpose |
|---|---|
| [accessibility](skills/accessibility/SKILL.md) | POUR, WCAG AA target, contrast table, focus rings, focus order patterns |
| [naming-conventions](skills/naming-conventions/SKILL.md) | Pages, components, variants, layers, variables, deprecation prefix |
| [standards](skills/standards/SKILL.md) | SEMVER, maturity levels, refactor signals, deprecation (6 steps) |
| [components](skills/components/SKILL.md) | The 12 MVP + the 4 conditions + spec sheet template |
| [foundations](skills/foundations/SKILL.md) | Audit method + Gotan's 6 blocks (color, type, space, radius, shadow, grid) — all AA-validated |
| [tokens](skills/tokens/SKILL.md) | STUB — grown in Phase 3 |

## House rules (one-liner each)

1. **A11y first.** No color or component ships without AA contrast + focus-visible double-ring.
2. **Only variables in components.** No loose color or px. Primitive → Semantic → Component. One hop.
3. **Auto-layout + properties; no detach.** If a variant can't cover it, redesign the component.
4. **Spec every component.** Anatomy, rules, tokens used, do/don't. Written when the component is done.
5. **SEMVER is global.** One version per release. Deprecate, never delete.
6. **Hidden pages prefix `_`.** Published pages are clean of WIP.

## How Claude uses this

- Project `CLAUDE.md` tells any Claude session to preload the relevant SKILL.md when a task matches.
- When starting a new phase, the matching skill gets expanded with the PDF content for that session.

## Credits

- **Course:** Elisa Castro — Curso Design System — `@uiux_elisa` / `@ui_solate`
- **DS definition:** Dan Mall
- **Methodology for component derivation:** Cristian (Protonic contract-first) — applied where it adds rigor
