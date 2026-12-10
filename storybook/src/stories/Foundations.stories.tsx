import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: '0 — Foundations',
  parameters: { layout: 'fullscreen' },
};
export default meta;

const SectionWrap = ({ eyebrow, title, desc, children }: { eyebrow: string; title: string; desc: string; children: React.ReactNode }) => (
  <section style={{ padding: '48px 64px', fontFamily: 'var(--gds-font-family)' }}>
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontSize: 11, letterSpacing: '0.08em',
        fontWeight: 600, color: 'var(--color-bordeaux-600)',
        marginBottom: 8,
      }}>{eyebrow.toUpperCase()}</div>
      <h2 style={{
        fontSize: 48, lineHeight: '56px', fontWeight: 700,
        margin: '0 0 8px', color: 'var(--color-neutral-900)',
        letterSpacing: '-0.01em',
      }}>{title}</h2>
      <p style={{
        fontSize: 15, lineHeight: '22px', margin: 0, maxWidth: 720,
        color: 'var(--color-neutral-600)',
      }}>{desc}</p>
    </div>
    {children}
  </section>
);

const BORDEAUX = ['50','100','200','300','400','500','600','700','800','900'];
const GOLD = BORDEAUX;
const NEUTRAL = ['0','25','50','100','200','300','400','500','600','700','800','900','950'];

const Swatch = ({ token, lightInk }: { token: string; lightInk?: boolean }) => (
  <div style={{
    background: `var(${token})`,
    color: lightInk ? 'var(--color-neutral-900)' : 'var(--color-neutral-0)',
    borderRadius: 10,
    padding: 12,
    height: 100,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    fontSize: 11,
    fontFamily: 'var(--gds-font-family)',
    fontWeight: 600,
    border: lightInk ? '1px solid var(--color-neutral-100)' : 'none',
  }}>
    <span>{token.replace('--color-', '').replace('-', ' ')}</span>
  </div>
);

const Ramp = ({ title, note, steps, family, lightSteps }: { title: string; note: string; steps: string[]; family: string; lightSteps: string[] }) => (
  <div style={{
    background: 'var(--color-base-white)',
    border: '1px solid var(--color-neutral-200)',
    borderRadius: 20,
    padding: 32,
    marginBottom: 16,
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
      <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--color-neutral-900)' }}>{title}</h3>
      <span style={{ fontSize: 13, color: 'var(--color-neutral-500)' }}>{note}</span>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: 8 }}>
      {steps.map(s => <Swatch key={s} token={`--color-${family}-${s}`} lightInk={lightSteps.includes(s)} />)}
    </div>
  </div>
);

export const Colors: StoryObj = {
  render: () => (
    <div style={{ background: 'var(--color-neutral-50)', minHeight: '100vh', paddingBottom: 64 }}>
      <SectionWrap
        eyebrow="01 — Calibración cromática"
        title="Color"
        desc="Three primitive ramps + four semantic families. 50–200 surfaces · 300–400 decorative · 500 base · 600–700 text-safe · 800–900 emphatic. Every pairing validated against WCAG 2.2 AA minimum."
      >
        <Ramp title="Bordeaux — primary" note="600 is brand · 9.28:1 on white" family="bordeaux" steps={BORDEAUX} lightSteps={['50','100','200','300']} />
        <Ramp title="Gold — accent" note="Text-safe only from 600" family="gold" steps={GOLD} lightSteps={['50','100','200','300','400','500']} />
        <Ramp title="Warm Neutrals" note="Red undertone, not cool greys" family="neutral" steps={NEUTRAL} lightSteps={['0','25','50','100','200','300']} />
      </SectionWrap>
    </div>
  ),
};

const SCALE: [string, number, number, string, string][] = [
  ['text-4xl', 127, 128, 'ExtraBold', 'Foundations'],
  ['text-3xl', 90, 96, 'ExtraBold', 'Design systems'],
  ['text-2xl', 64, 72, 'Bold', 'Calibración cromática'],
  ['text-xl', 45, 52, 'Bold', 'Spacing & radius'],
  ['text-lg', 32, 40, 'Bold', 'Semantic families'],
  ['text-md', 23, 32, 'SemiBold', 'Sample subheading text'],
  ['text-base', 16, 24, 'Regular', 'The quick brown fox jumps over the lazy dog.'],
  ['text-sm', 14, 20, 'Regular', 'Smaller UI label and caption text'],
  ['text-xs', 11, 16, 'Regular', 'TINY META · 11PX'],
];
const weightMap: Record<string, number> = { Regular: 400, SemiBold: 600, Bold: 700, ExtraBold: 800 };

export const Typography: StoryObj = {
  render: () => (
    <div style={{ background: 'var(--color-neutral-50)', minHeight: '100vh', paddingBottom: 64 }}>
      <SectionWrap
        eyebrow="02 — Nunito Sans · 1.414"
        title="Typography"
        desc="Single family · 5 weights (300/400/600/700/800) · 9-step cinematic scale from 11 to 127px. Line-height ≥ 1.5× (WCAG 1.4.12 AA)."
      >
        <div style={{
          background: 'var(--color-base-white)',
          border: '1px solid var(--color-neutral-200)',
          borderRadius: 20,
          padding: 32,
        }}>
          {SCALE.map(([tok, px, lh, weight, sample], i) => (
            <div key={tok} style={{
              display: 'flex',
              gap: 32,
              paddingTop: i === 0 ? 0 : 24,
              paddingBottom: i === SCALE.length - 1 ? 0 : 24,
              borderTop: i === 0 ? 'none' : '1px solid var(--color-neutral-100)',
            }}>
              <div style={{ width: 180, flexShrink: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-neutral-900)' }}>{tok}</div>
                <div style={{ fontSize: 11, color: 'var(--color-neutral-500)', marginTop: 4 }}>{px}/{lh} · {weight}</div>
              </div>
              <div style={{
                fontSize: px, lineHeight: `${lh}px`, fontWeight: weightMap[weight],
                color: 'var(--color-neutral-900)', flex: 1,
                letterSpacing: px >= 90 ? '-0.02em' : px >= 32 ? '-0.01em' : 0,
              }}>{sample}</div>
            </div>
          ))}
        </div>
      </SectionWrap>
    </div>
  ),
};

const SPACE: [string, number, string][] = [
  ['space-0', 0, 'reset'], ['space-1', 2, 'hairline'], ['space-2', 4, 'inline icon gap'],
  ['space-3', 8, 'tight gap · chip py'], ['space-4', 12, 'button py sm'], ['space-5', 16, 'base gap · card pad'],
  ['space-6', 20, 'card pad-md'], ['space-7', 24, 'section inner pad'], ['space-8', 32, 'row gap · modal pad'],
  ['space-9', 40, 'section gap'], ['space-10', 48, 'hero inner'], ['space-11', 64, 'page gutter'],
  ['space-12', 80, 'desktop page margin'], ['space-13', 96, 'section vertical'],
  ['space-14', 128, 'hero vertical'], ['space-15', 160, 'brand hero'],
  ['space-16', 192, 'campaign-grade'], ['space-17', 256, 'max'],
];

export const Spacing: StoryObj = {
  render: () => (
    <div style={{ background: 'var(--color-neutral-50)', minHeight: '100vh', paddingBottom: 64 }}>
      <SectionWrap
        eyebrow="03 — 4px base · 18 steps"
        title="Spacing"
        desc="Every dimension (padding, margin, gap, size) divisible by 4. 18 steps · 0 → 256px. Any value outside is a smell — fix the smell, not the token."
      >
        <div style={{
          background: 'var(--color-base-white)',
          border: '1px solid var(--color-neutral-200)',
          borderRadius: 20,
          padding: 32,
        }}>
          {SPACE.map(([tok, px, use], i) => (
            <div key={tok} style={{
              display: 'flex', gap: 24, alignItems: 'center',
              paddingTop: 14, paddingBottom: 14,
              borderTop: i === 0 ? 'none' : '1px solid var(--color-neutral-100)',
              fontFamily: 'var(--gds-font-family)',
            }}>
              <div style={{ width: 100, fontWeight: 600, fontSize: 13 }}>{tok}</div>
              <div style={{ width: 50, color: 'var(--color-neutral-500)', fontSize: 13 }}>{px}px</div>
              <div style={{ flex: 1 }}>
                <div style={{
                  height: 20,
                  width: Math.max(px, 2),
                  background: px === 0 ? 'transparent' : 'var(--color-bordeaux-200)',
                  border: px === 0 ? '1px dashed var(--color-bordeaux-600)' : 'none',
                  borderRadius: 4,
                }} />
              </div>
              <div style={{ width: 200, color: 'var(--color-neutral-500)', fontSize: 12 }}>{use}</div>
            </div>
          ))}
        </div>
      </SectionWrap>
    </div>
  ),
};

const RADIUS: [string, number, string][] = [
  ['radius-none', 0, 'reset'],
  ['radius-xs', 4, 'chips · inline badges'],
  ['radius-sm', 8, 'small buttons · input tight'],
  ['radius-md', 12, 'button · input · select'],
  ['radius-lg', 20, 'card · modal · panel'],
  ['radius-xl', 28, 'hero cards'],
  ['radius-2xl', 36, 'marketing visuals'],
  ['radius-full', 9999, 'avatar · pill'],
];

export const Radius: StoryObj = {
  render: () => (
    <div style={{ background: 'var(--color-neutral-50)', minHeight: '100vh', paddingBottom: 64 }}>
      <SectionWrap
        eyebrow="04 — Round · md 12 · lg 20"
        title="Radius"
        desc="Round character — echoes Nunito Sans counters. Buttons default to radius-md (12). Cards & panels to radius-lg (20)."
      >
        <div style={{
          background: 'var(--color-base-white)',
          border: '1px solid var(--color-neutral-200)',
          borderRadius: 20,
          padding: 32,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}>
          {RADIUS.map(([tok, r, use]) => {
            const emphasize = tok === 'radius-md' || tok === 'radius-lg';
            return (
              <div key={tok} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: '100%',
                  height: 120,
                  background: emphasize ? 'var(--color-bordeaux-600)' : 'var(--color-bordeaux-100)',
                  border: emphasize ? 'none' : '1px solid var(--color-bordeaux-200)',
                  borderRadius: r === 9999 ? 9999 : Math.min(r, 60),
                }} />
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-neutral-900)', fontFamily: 'var(--gds-font-family)' }}>{tok}</div>
                <div style={{ fontSize: 11, color: 'var(--color-neutral-500)', fontFamily: 'var(--gds-font-family)' }}>{r === 9999 ? '9999 (pill)' : `${r}px`}</div>
                <div style={{ fontSize: 10, color: 'var(--color-neutral-500)', textAlign: 'center', fontFamily: 'var(--gds-font-family)' }}>{use}</div>
              </div>
            );
          })}
        </div>
      </SectionWrap>
    </div>
  ),
};
