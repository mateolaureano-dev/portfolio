---
name: dev-portfolio-blueprint
description: Use when planning, writing or building a developer portfolio site — the section order that converts recruiters AND freelance clients, the Problem→Solution→Result case-study format, the Astro i18n (ES/EN) pattern with content collections, and the conversion checklist (CTAs, CV download, WhatsApp/email). Trigger on "portfolio", "portafolio", "caso de estudio", "sección de proyectos", "i18n del sitio", "versión en inglés", "qué secciones lleva", "proyecto destacado".
---

# Developer Portfolio Blueprint

## Why this structure
Recruiters and clients skim: the first screen must answer **who, what value, proof, how to contact**. Depth beats volume: 4–6 projects with real outcomes > 15 thumbnails. Real numbers and live links are the strongest proof.

## Section order (home)
1. **Header** — monogram, nav (Proyectos · Cómo trabajo · Stack · Experiencia · Contacto), ES/EN toggle, "Hablemos" CTA.
2. **Hero** — value headline (not just a job title), one-line proof, photo, CTAs: primary *Ver proyectos* · secondary *Descargar CV* · tertiary WhatsApp. "Disponible" sticker.
3. **Metrics band** — 4–6 real numbers from the CV.
4. **Featured projects** — 1 flagship case (big) + grid of cards. Each card: name, one-liner, role, stack chips, live link, "Ver caso".
5. **How I work** — process steps (clients care), with deliverables per step.
6. **Stack** — grouped, chips; highlight what's used in production.
7. **Differentiators** — Security by design + AI-assisted development (concrete practices, not buzzwords).
8. **Experience & education** — timeline, plus volunteering.
9. **Contact** — big headline, email, WhatsApp, CV, GitHub.
10. **Footer** — small, repeat links, year.

## Case study format (`/proyectos/[slug]`, `/en/projects/[slug]`)
Frontmatter (Zod schema in `src/content.config.ts`):
```yaml
title: string; summary: string; client: string; role: string; year: string
stack: string[]; url?: string; featured: boolean; order: number; accent: yellow|coral|mint|blue|violet|pink
metrics: { value: string, label: string }[]   # only facts from the CV
cover?: image
```
Body sections: **Contexto / Problema** → **Qué hice (solución)** → **Decisiones técnicas** (stack, security, testing) → **Resultado** (metrics, live link) → CTA "¿Tenés un proyecto parecido?".

## i18n pattern (Astro native)
- `astro.config.mjs`: `i18n: { locales: ['es','en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } }`.
- UI strings in `src/i18n/{es,en}.ts` + helper `t(locale, key)` / `useTranslations(locale)`.
- Projects in `src/content/projects/{es,en}/<slug>.md` — same slug in both languages.
- Section components receive `lang` prop; pages `src/pages/index.astro` and `src/pages/en/index.astro` both render the same `Home` component.
- `<link rel="alternate" hreflang="es|en|x-default">` on every page; language switcher maps to the equivalent route.

## Conversion checklist
- [ ] Primary CTA visible above the fold at 375px.
- [ ] WhatsApp link with prefilled, context-specific message (`wa.me/<intl number>?text=`).
- [ ] CV PDF downloads (`download` attribute) — page 1 only, no personal IDs.
- [ ] Email as `mailto:` with subject.
- [ ] Every project has a live link or a clear note why not.
- [ ] Contact repeated at the end of each case study.
- [ ] No invented testimonials, clients or metrics.
