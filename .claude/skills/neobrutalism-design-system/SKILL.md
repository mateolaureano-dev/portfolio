---
name: neobrutalism-design-system
description: Use when designing, styling or reviewing any UI in this portfolio (or any web page meant to look neobrutalist / neubrutalism) — design tokens (palette, thick borders, hard offset shadows, type scale, spacing), component recipes (buttons, cards, badges, stickers, marquee, nav, inputs), motion rules and the accessibility guardrails that keep the style usable. Trigger on "neobrutalismo", "neubrutalism", "brutalist", "sombra dura", "bordes gruesos", "estilo del portfolio", "tokens", "cómo se ve el botón/card", "diseñá la sección".
---

# Neobrutalism Design System

Neobrutalism = **flat saturated color + thick black outlines + hard offset shadows (0 blur) + huge grotesque type**, laid on a **disciplined grid**. NN/g's finding: the look only works when hierarchy and layout stay orderly — chaos kills usability. Raw *look*, rigorous *structure*.

## 1. Tokens (single source: `src/styles/tokens.css`)

Every color/size in components comes from a token. Never hard-code hex/px in components.

**Palette = blues. Light theme = blues + white; dark theme = blues + black.** Theme via `data-theme="light"|"dark"` on `<html>` (set by a pre-paint script); no attribute → `prefers-color-scheme`. Components use ONLY semantic tokens (never hex, never raw accents for text/borders).

```css
:root {
  /* Accents — same in both themes; ALWAYS paired with --nb-on-accent (#0a0f1f) */
  --nb-electric:   #3b82ff;  /* 5.3:1 — primary CTA */
  --nb-sky:        #7cc4ff;  /* 10.2:1 */
  --nb-cyan:       #22d3ee;  /* 10.6:1 — also WhatsApp button */
  --nb-ice:        #dbeafe;  /* 15.7:1 */
  --nb-periwinkle: #a5b4fc;  /* 9.6:1 */
  --nb-cobalt:     #5b78ff;  /* 5.1:1 */
  --nb-on-accent:  #0a0f1f;

  /* Semantic — LIGHT (default) */
  --nb-bg: #f7faff;  --nb-paper: #ffffff;
  --nb-ink: #0a0f1f;       /* 18.3:1 bg / 19.1:1 paper */
  --nb-ink-soft: #3d4a68;  /* 8.4:1 bg / 8.8:1 paper */
  --nb-line: #0a0f1f;      /* borders */
  --nb-shadow-c: #0a0f1f;  /* hard shadows */
  --nb-band: #0b2a8a; --nb-on-band: #ffffff;  /* full-bleed bands (12.3:1) */
  --nb-dot: …;  --nb-focus: #0a0f1f;

  /* Lines & depth (shadows use --nb-shadow-c, borders use --nb-line) */
  --nb-border-w: 3px;
  --nb-border: var(--nb-border-w) solid var(--nb-line);
  --nb-shadow-sm: 3px 3px 0 0 var(--nb-shadow-c);
  --nb-shadow:    6px 6px 0 0 var(--nb-shadow-c);
  --nb-shadow-lg: 10px 10px 0 0 var(--nb-shadow-c);
  --nb-radius: 10px;       /* use 0 for "raw" pieces like marquee/tags if desired */
  --nb-radius-pill: 999px;

  /* Type */
  --font-display: "Archivo Black", "Arial Black", sans-serif;
  --font-body: "Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace;
  --fs-hero: clamp(2.75rem, 8vw + 0.5rem, 7rem);
  --fs-h2:   clamp(2rem, 4.5vw + 0.5rem, 4rem);
  --fs-h3:   clamp(1.35rem, 1.5vw + 0.9rem, 1.9rem);
  --fs-lead: clamp(1.1rem, 0.6vw + 1rem, 1.4rem);
  --fs-body: 1.0625rem;
  --fs-small: 0.875rem;
  --lh-tight: 1.02;  --lh-body: 1.6;

  /* Space (4px base) */
  --sp-1: .25rem; --sp-2: .5rem; --sp-3: .75rem; --sp-4: 1rem; --sp-6: 1.5rem;
  --sp-8: 2rem; --sp-12: 3rem; --sp-16: 4rem; --sp-24: 6rem;
  --container: 1200px;

  /* Motion */
  --dur-fast: 120ms; --dur: 200ms;
  --ease-snap: cubic-bezier(.2, .9, .3, 1.3);
}
```

**Dark overrides** (`:root[data-theme="dark"]` and `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }`): `--nb-bg #05070d`, `--nb-paper #0f1730` (deep navy), `--nb-ink #eaf1ff` (17.8:1 / 15.7:1), `--nb-ink-soft #a9b8d9` (10.1:1 / 9.0:1), `--nb-line #c9d6f2` (light borders), `--nb-shadow-c #3b82ff` (electric hard shadows — black on black is invisible), `--nb-focus #7cc4ff`. Accents unchanged.

**Decorative utilities**: `.halftone` (dot screen), `.outline-cutout` (transparent PNG with hard outline + offset shadow), `.grid-lines` (graph paper), `.dot-grid`, `.marquee-sep` (✦ in sky). Theme changes animate 200ms (off under reduced motion).

**Temporary aliases** (`yellow→electric, coral→sky, mint→cyan, blue→cobalt, violet→periwinkle, pink→ice`, `border-nb-ink→line`) exist in `global.css` marked `TEMP alias — remove after migration`.

Fonts are self-hosted with `@fontsource` (latin subset only). Display font only for h1/h2 and big numbers; body font for everything else; mono for labels, chips, metadata.

## 2. Component recipes

**Button (the signature interaction)**
```css
.btn { font: 700 1rem/1 var(--font-body); padding: .9rem 1.4rem; border: var(--nb-border);
  border-radius: var(--nb-radius); background: var(--nb-yellow); color: var(--nb-ink);
  box-shadow: var(--nb-shadow); transition: transform var(--dur-fast), box-shadow var(--dur-fast);
  min-height: 48px; display: inline-flex; align-items: center; gap: .5rem; }
.btn:hover { transform: translate(-2px,-2px); box-shadow: 8px 8px 0 0 var(--nb-ink); }
.btn:active { transform: translate(6px,6px); box-shadow: 0 0 0 0 var(--nb-ink); }  /* "se hunde" */
.btn:focus-visible { outline: 3px dashed var(--nb-ink); outline-offset: 4px; }
```
Variants change only `background` (primary = yellow, secondary = paper, whatsapp = mint).

**Card**: `background: var(--nb-paper); border: var(--nb-border); border-radius: var(--nb-radius); box-shadow: var(--nb-shadow);` Optional colored header strip (accent bg + bottom border). Interactive cards get the button hover lift.

**Badge / chip**: mono font, `--fs-small`, 2px border, pill radius, accent bg, no shadow (or `--nb-shadow-sm`).

**Sticker**: absolutely positioned badge rotated `-6deg…8deg`, accent bg, shadow-sm. Max 1–2 per viewport.

**Marquee**: full-bleed band with top/bottom borders, accent bg, display font, CSS `@keyframes` translateX loop with duplicated content (`aria-hidden` on the copy). Paused under reduced motion.

**Section header**: mono eyebrow label ("// 02 — Proyectos") + display h2. Optional highlighted word with accent background + slight rotation.

**Image frame**: border + shadow-lg, optionally an accent block offset behind it.

**Nav**: sticky, cream bg, bottom border; links underline with 3px accent bar on hover/active.

## 3. Layout rules (the "disciplined" part)

- 12-col grid / container `--container`, consistent `--sp-24` section padding (`--sp-16` mobile).
- One focal point per section; one primary CTA per viewport.
- Alternate section backgrounds sparingly (cream ↔ one accent band) — never more than one full-accent section in a row.
- Mobile-first: design at 375px, then scale. No horizontal scroll (watch offset shadows + rotations at edges: add right padding ≥ shadow size).
- Rotations ≤ 8deg, only on decorative elements, never on body text.

## 4. Accessibility guardrails (non-negotiable)

- Text on any accent is always `--nb-on-accent` (every accent ≥ 4.5:1, ratios annotated in `tokens.css`). Never `--nb-ink` on accents (it turns white in dark) and never white text on accents. Any new/changed accent must be re-checked with the WCAG formula.
- `--nb-ink` and `--nb-ink-soft` must be ≥ 4.5:1 on both `--nb-bg` and `--nb-paper` in BOTH themes.
- Body text never on large accent areas for long paragraphs — use paper/bg.
- Focus visible everywhere (dashed `--nb-focus` outline). Tap targets ≥ 48px.
- `prefers-reduced-motion: reduce` → no marquee animation, no lift transforms, no scroll reveals.
- Decorative shapes `aria-hidden="true"`. Semantic headings in order.
- Don't rely on color alone for state (active nav = color + underline bar).

## 5. Anti-patterns

- Blurred/soft shadows, gradients, glassmorphism, thin 1px borders — off-style.
- More than 3 accent colors visible in one viewport.
- Random overlapping, tilted paragraphs, clashing font stacks (max 3 families).
- Heavy JS animation libraries — CSS transitions are enough.
