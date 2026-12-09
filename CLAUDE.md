# Portfolio — Mateo Laureano Hernández

Personal portfolio (neobrutalist style), ES + EN, static, deployed to Firebase Hosting with a custom domain.

## Stack
- Astro (static output) + TypeScript + Tailwind CSS v4 (theme mapped to CSS tokens in `src/styles/tokens.css`)
- Astro native i18n: `es` (default, no prefix) and `en` (`/en/...`)
- Content collections: `src/content/projects/{es,en}/*.md`
- Self-hosted fonts via `@fontsource`
- Firebase Hosting (`firebase.json`) + GitHub Actions

## Commands
- `npm run dev` — dev server (http://localhost:4321)
- `npm run build` — static build to `dist/`
- `npm run preview` — serve the build
- `firebase deploy --only hosting` — deploy (confirm with Mateo first)

## Source of truth
- Facts, contact, voice, privacy: `.claude/skills/mateo-brand/SKILL.md` (from the CV). Never invent metrics, clients or testimonials.
- Visual rules: `.claude/skills/neobrutalism-design-system/SKILL.md`
- Structure, case-study format, i18n: `.claude/skills/dev-portfolio-blueprint/SKILL.md`
- Contact data in code: `src/config/site.ts` only.

## Privacy
Never publish the DNI, birth date or academic transcript (CV pages 2–3). The public CV is page 1 only.

## Agent workflow
web-tech-lead (plan/review) → web-copywriter (copy ES/EN) → ui-ux-designer (tokens/components) → frontend-developer (build) → seo-specialist (+ flyer-designer for OG image) → web-qa-reviewer (audit) → web-deploy.
