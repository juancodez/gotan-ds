---
name: gotan-standards
description: Standards for versioning (SEMVER), maturity level, refactoring and deprecation in the GOTAN DS. Distilled from Elisa Castro's Session 01 + Dan Mall's DS definition. Use before releasing a version, retiring a component, or auditing the system's maturity.
metadata:
  source: Elisa Castro — Session 01 + Dan Mall
  version: 0.1.0
  maturity_target_v1: Level 3 (Figma ↔ code sync)
---

# Standards — GOTAN DS

## 1. What a Design System is (Dan Mall, via Elisa)

> A software product, managed by package and version control, that contains the smallest set of components and guidelines needed to build digital products consistently, efficiently and happily.

**Formula:** `DS = UI Kit + Code Library + Documentation + Governance & People`

A DS is NOT a pretty Figma library. It is a **rule of coexistence** that reduces chaos.

**A DS is never finished.** Publishing v1 is launching a product, not delivering one.

## 2. Maturity levels (Elisa's model)

| Level | State | What it means |
|---|---|---|
| 1 | Isolated UI Kit | No variables, hard-coded, manual changes |
| 2 | Connected library | Figma variables + order, no code sync |
| **3** | **Figma ↔ code sync** ⭐ | Token Studio / Supernova / direct export; changes propagate to code. **Gotan v1 target.** |
| 4 | Governed system | Versioning, roadmap, adoption metrics |
| 5 (ext) | AI-ready | Metadata + usage patterns consumable by LLMs (any level can be AI-ready) |
| 6 (ext) | Agentic | AI agents can author, audit and apply the system |

A DS does not have to reach Level 4. Build each level solidly before moving up.

## 3. Versioning — SEMVER

**Global per DS**, NOT per component. All consumers upgrade one version, not twelve.

```
<MAJOR>.<MINOR>.<PATCH>
```

| Bump | When | Example |
|---|---|---|
| `PATCH` | Bug fix, non-breaking tweak | `0.1.1` — focus ring color fix |
| `MINOR` | New component or additive feature | `0.2.0` — added `Tooltip` |
| `MAJOR` | Breaking change (palette swap, component redesign, token rename) | `1.0.0` — v1 launch; `2.0.0` — rebrand |

**Useful for:** letting dev teams organize their backlog, knowing which update needs attention, aligning design + code versions.

### Pre-release

- `0.y.z` = pre-stable. Breaking changes allowed on MINOR. Gotan lives here until v1.
- `0.1.0-dev` = current working version.
- First public stable: `1.0.0`.

## 4. Refactorization — a continuous activity

Refactor is not a one-off project. Signs that refactor is overdue:

- Team's design agreements no longer match the library (design debt).
- Tokens accumulating unused values.
- Component props diverging across similar components (inconsistent naming).
- Layer names drifting from conventions.

**What to clean during a refactor cycle:**

1. Unused tokens — prune.
2. Over-complex components — simplify.
3. Layer names — rename to spec.
4. Atom ↔ molecule dependencies — update.
5. Documentation — bring in sync with reality.

## 5. Deprecation process (Elisa's 6-step method)

Never delete a component that is still in use somewhere. Deprecate it.

1. **Rename** with the prefix `[deprecating] ComponentName`.
2. **Add description** + link to the replacement component.
3. **Announce** in the team channel (Slack/Discord) with the sunset date and migration instructions.
4. **Grace period** — give design + dev time to migrate (typical: 2–4 weeks for small changes, 1–2 sprints for large).
5. **Sunset day** — move the component to `_🗑 Deprecated` page (hidden from publish).
6. **Update** every doc/spec mentioning the old component. Record the change in the Changelog.

## 6. Release checklist (before any version bump)

- [ ] All touched components meet the **4 component conditions** (see `../components/SKILL.md`).
- [ ] All new tokens follow the **naming conventions** (see `../naming-conventions/SKILL.md`).
- [ ] All contrast pairings pass the **AA targets** (see `../accessibility/SKILL.md`).
- [ ] Changelog entry written with a clear "what changed, why, impact".
- [ ] Cover page version updated.
- [ ] If MAJOR: migration guide written + stakeholders notified.

## 7. Governance (sketch — grows in Phase 5)

- **Who decides** what enters Gotan: owner (Juan, v1).
- **Where proposals go**: `#gotan-ds` channel + `proposals/` folder in the repo.
- **Contribution flow**: audit → proposal → prototype → review → merge → release.
- **SLA for triage**: 1 week acknowledgement.

## 8. Related

- `../naming-conventions/SKILL.md` — naming rules governed by this doc
- `../components/SKILL.md` — 4 conditions each component must pass before release
- `../accessibility/SKILL.md` — a11y rules that MUST pass before any release
