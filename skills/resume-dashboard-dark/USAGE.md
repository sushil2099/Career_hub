# Usage Guide

## Goal

Use this package to recreate the current CareerHub application for another person while preserving the same structure, editability, and visual language.

## Step-by-step workflow

1. Ask all questions from `QUESTIONNAIRE.md`.
2. Collect the user's profile photo.
3. Collect resume files if available:
   - DOCX preferred
   - PDF optional
4. Copy `profile.template.json` into `data/profile.json`.
5. Copy `settings.template.json` into `data/settings.json`.
6. Replace placeholder values with the new user's content.
7. If information is missing, keep the section and use a placeholder such as `Add later`.
8. Replace the profile image file or update the photo source file used by the project.
9. Run:

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

10. Review these pages manually:
    - `/dashboard`
    - `/profile`
    - `/settings`
    - `/yearly-goals`
    - `/achievements`
    - `/my-learning`

## How to keep the design stable

- Do not remove known resume section headings unless you also update the render logic.
- Keep `DOCX Resume Sections` separated with `---` in Settings.
- Use one line per certification item and one line per award item.
- Keep contact items in `Label: Value` format.
- Keep the dashboard dark-only unless a user intentionally redesigns it.

## Extension guidance

This app is intentionally editable.

Safe areas to extend:

- add more companies to Settings
- refine summary copy
- add more certifications and awards lines
- update section content and wording
- restyle cards and spacing
- add new pages/modules later

Higher-risk areas:

- renaming or removing core resume headings without checking the parser
- changing data schema without updating the corresponding Settings form and renderer
- changing persistence paths without updating the storage helper
