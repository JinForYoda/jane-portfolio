# Jane — Portfolio

Private source repository for Jane's Web & Product Design and AI Automation portfolio. V50 is the approved content and visual baseline; V51 is the structured website source.

## Start here (including AI agents)
- [AGENTS.md](AGENTS.md) — mandatory project editing and verification rules.
- [Career context](docs/CAREER_CONTEXT.md) — Jane's objective, positioning, experience, career strategy and assessment boundaries.
- [Portfolio context](docs/PORTFOLIO_CONTEXT.md) — case-by-case facts, evidence limitations, owner decisions and deployment history.

Read these before making changes. Internal documentation must not be published as website content.

## Build and deployment
Run `node build.mjs` from the repository root. The static site is generated in `public/`; images live in `public/assets/`. The source of truth is `src/`, not generated HTML.

Cloudflare Pages configuration: production branch `main`, framework preset None, build command `node build.mjs`, output directory `public`. Set `SITE_URL` to the actual production HTTPS origin to generate canonical URLs and a sitemap. The repository is private; the deployed site is intended to be public and indexable. Deployment and full browser validation are not yet confirmed.

Do not upload unredacted source material, secrets or confidential client data.
