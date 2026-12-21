# CareerHub

CareerHub is a dark, resume-first portfolio website built with Next.js.

This repository is now prepared for **GitHub Pages as a read-only static website**.

## Important limitation

The live GitHub Pages website cannot save updates from the browser.

If you want to change your content later, you must:

1. edit the local files
2. build the site again
3. push to GitHub
4. let GitHub Pages redeploy

## Live site model

- public website link from GitHub Pages
- read-only online experience
- local JSON files remain the source of truth

## Main pages

- `/`
- `/dashboard/`
- `/profile/`
- `/yearly-goals/`
- `/achievements/`
- `/my-learning/`
- `/settings/`

## Where to edit content

Update these files locally:

- `data/profile.json`
- `data/settings.json`
- `data/goals.json`
- `data/achievements.json`
- `data/learning.json`
- `public/profile-photo.jpg`

## Local workflow

Install:

```bash
npm install
```

Validate and build:

```bash
npm run typecheck
npm run lint
npm run build
```

The static website will be generated into:

```text
out/
```

## GitHub Pages deployment

This repository includes:

- `.github/workflows/deploy-pages.yml`
- `public/.nojekyll`
- static-export Next.js config in `next.config.ts`

### First-time setup

1. Create a GitHub repository.
2. Push this project to the repository.
3. In GitHub, open `Settings` -> `Pages`.
4. Set the source to `GitHub Actions`.
5. Push to the `main` branch.
6. Wait for the `Deploy GitHub Pages` workflow to finish.
7. Open the GitHub Pages URL shown by GitHub.

## What to do whenever you update content later

1. Edit the required local file.
2. Run:

```bash
npm run typecheck
npm run lint
npm run build
```

3. Review changes locally if needed.
4. Commit the updated files.
5. Push to GitHub.
6. Wait for the GitHub Pages workflow to finish.
7. Refresh your website.

## Formatting rules for content

- Keep contact items in `Label: Value` format.
- Keep certification items one per line.
- Keep award items one per line.
- Keep the main resume section structure stable.

## Detailed deployment/update guide

See:

- `docs/GITHUB_PAGES_DEPLOYMENT.md`

## Reusable AI handoff package

If you want to recreate this same website for another person, use:

- `skills/resume-dashboard-dark/`

Important files there:

- `README.md`
- `AI_SKILL_PROMPT.md`
- `QUESTIONNAIRE.md`
- `USAGE.md`
- `SETTINGS_FORMAT_REFERENCE.md`
- `profile.template.json`
- `settings.template.json`
