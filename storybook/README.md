# GOTAN DS — Storybook

Live reference implementation of GOTAN DS v1.0.0. All 15 components built in React, styled from the shipped `../tokens.json` via Style Dictionary → CSS custom properties.

## Run it

```bash
cd "C:\Users\tn\Gotan DS\storybook"
npm install                 # one time
npm run dev                 # opens http://localhost:6006
```

`npm run dev` and `npm run build` auto-run `build-tokens` first, so CSS stays in sync if you edit `../tokens.json`.

## Pipeline

```
Figma Variables (317 vars)
      ↓ (handrolled export, Phase 5 ADR-022)
../tokens.json (DTCG format, 1561 lines)
      ↓ (style-dictionary build)
src/tokens/tokens.css (322 CSS custom properties, auto-generated)
      ↓ (imported in .storybook/preview.tsx)
src/components/*.tsx + components.css (all consume var(--token))
      ↓
Storybook stories
```

## What's in it

- **`0 — Foundations`** story: Colors (3 ramps rendered live from CSS vars) · Typography (9-step scale) · Spacing (18 tiles with real-px bars) · Radius (8 tiles, md/lg emphasized)
- **`1 — Components`** story: all 15 components with interactive controls + matrix views
  - Button (primary/secondary/tertiary × sm/md/lg + matrix)
  - Badge · Tag · Checkbox · Radio · Switch
  - Input · Field (composite) · Select · Tooltip (4 placements)
  - Alert · Card · Modal · Icon (8-icon set) · Avatar · Tabs

## Structure

```
storybook/
├─ package.json                  storybook deps + style-dictionary
├─ style-dictionary.config.js    reads ../tokens.json → CSS
├─ .storybook/
│  ├─ main.ts
│  └─ preview.tsx                imports tokens.css + components.css
├─ src/
│  ├─ tokens/tokens.css          (generated, do not edit)
│  ├─ components/
│  │  ├─ components.css          all styles, every property a CSS var
│  │  ├─ Button.tsx / Badge.tsx / ... (16 components incl. Field)
│  │  └─ index.ts
│  └─ stories/
│     ├─ Foundations.stories.tsx
│     └─ Components.stories.tsx
└─ README.md
```

## Editing the system

1. **Change a primitive** (e.g. swap bordeaux hue) → edit Figma Variables → re-export `tokens.json` → re-run `npm run build-tokens`. Every component inherits. No story file needs touching.
2. **Add a new semantic** → add in Figma Semantics collection → re-export → the new CSS var appears, use it in `components.css`.
3. **Add a new component** → create `src/components/NewThing.tsx` + styles in `components.css` + add a story section in `Components.stories.tsx`.

## Known caveats

- `tokens.json` was flattened for Style Dictionary (aliases use dot paths from root). The tiered archive is at `../tokens.tiered.json` for reference. Tier is still visible via namespace: `color/bordeaux/*` = primitive, `color/action/*` = semantic, `color/button/*` = component.
- Storybook 8.3 pinned (8.4+ had a peer-dep conflict with addon-interactions that bit during install).
- Storybook build ships one 884 kB chunk for DocsRenderer — fine for dev, not a prod bundle.

## Deploy

Any static host — the `storybook-static/` output from `npm run build` is a flat folder. Vercel `cd storybook && vercel` works out of the box.
