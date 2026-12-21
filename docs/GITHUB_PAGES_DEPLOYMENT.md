# GitHub Pages Deployment Guide

This project can be deployed to GitHub Pages only as a read-only static website.

## Important limitation

The online website cannot save edits from the `Settings` page.

To update the website later, you must:

1. edit local files
2. build again
3. push to GitHub again
4. let GitHub Pages redeploy

## Files you update locally

- `data/profile.json`
- `data/settings.json`
- `data/goals.json`
- `data/achievements.json`
- `data/learning.json`
- `public/profile-photo.jpg`

## Local update workflow

1. Make content changes in the files above.
2. Run:

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

3. Review the generated site locally if needed.
4. Commit and push to GitHub.
5. GitHub Actions will rebuild and publish the new `out/` folder.

## First-time GitHub setup

1. Create a GitHub repository.
2. Push this project to the repository.
3. In GitHub, open `Settings` -> `Pages`.
4. Set `Source` to `GitHub Actions`.
5. Push to the `main` branch.
6. Wait for the `Deploy GitHub Pages` workflow to finish.
7. Open the deployed URL shown by GitHub Pages.

## What the workflow does

The included workflow:

1. installs dependencies
2. runs the static build
3. uploads the `out/` folder
4. publishes it to GitHub Pages

## When you change content later

Do this every time:

1. edit data/image files locally
2. run `npm run build`
3. commit your changes
4. push to `main`
5. wait for Pages deployment
6. refresh the live URL

## Resume formatting rules still matter

- Keep resume sections separated by `---` in the local editable source if you use the Settings formatting reference.
- Use one line per certification item.
- Use one line per award item.
- Keep contact items in `Label: Value` format.

## Notes

- This deployment is static and read-only.
- Dynamic search is disabled online.
- Online forms for goals, achievements, learning, and settings are replaced with guidance.
