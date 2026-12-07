# Portfolio maintenance instructions

## Required context before any task
Read `docs/CAREER_CONTEXT.md` and `docs/PORTFOLIO_CONTEXT.md` before editing, reviewing, or advising on this project. They record Jane's hiring goal, professional background, prior comments, approved decisions, and evidence boundaries. They are internal documents, never publish them in `public/`. Apply the owner's newest explicit instruction when it supersedes older history, and update the documentation when lasting decisions change. If a fact is missing, verify it rather than inventing it. Do not assume access to this chat or any other agent's memory.

## Approved baseline
- V50 is the approved design and content baseline: six Design cases and three AI Automation cases. Web/Product Design and AI Automation have equal importance.
- Preserve the visual identity, layout, typography, navigation, Skills, contact information and every unrelated case. Edit only what the owner explicitly requests. Never redesign or rewrite unrelated sections.
- Preserve image quality, native proportions, responsive behavior and existing interactions. Keep anonymization intact; do not restore identifying client data, contact details, recordings or confidential materials. SaaS platform branding was explicitly retained by the owner; do not change it without a request.
- Professional content is in English. Explain changes to the owner in Russian. Do not invent metrics, credentials, implementation details or results. Distinguish commercial work from demonstrations and targets from achieved results.

## Source of truth
- `src/home.html`, `src/header.html`, `src/footer.html`, `src/dialog.html`: shared markup.
- `src/styles.css`: approved visual styling.
- `src/projects/*.json`: individual project content and asset references; order is `src/project-order.json`.
- `src/runtime.js`: renderers and interaction logic; some case-specific copy is here.
- `public/assets/`: publication-approved image files; names are content hashes. Do not recompress or crop unless requested. Add only anonymized, publication-approved assets.
- `build.mjs`: generates the indexable homepage and individual static case pages under `public/`. Generated files are not the editing source.

## Changes and publishing
1. Read the relevant source and inspect affected assets before editing.
2. Make the smallest scoped change, run `node build.mjs`, then check the rendered result (desktop and mobile), links, images and JavaScript. Verify unrelated content and assets are unchanged.
3. Keep the Git repository private. The deployed website is publicly accessible and intended to be indexable; only publish materials approved for public use. Never commit secrets, raw customer data or unredacted source exports.
4. Commit scoped changes with descriptive messages; prefer a review branch for substantial changes. Do not publish unrequested changes.
5. Cloudflare Pages uses `node build.mjs` and output directory `public`. Set `SITE_URL` to the actual production HTTPS origin to generate the sitemap and canonical URLs. No domain should be invented.
