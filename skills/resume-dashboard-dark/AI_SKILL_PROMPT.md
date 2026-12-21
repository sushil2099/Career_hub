# AI Skill Prompt

Use this prompt when asking an AI agent to reproduce this CareerHub implementation for another person.

## Prompt

Build or update the CareerHub application using the existing dark resume-first design system.

Requirements:

- Keep the black/green premium visual style.
- Keep the dashboard resume-first, not analytics-first.
- Keep the profile photo on the left.
- Keep the contact box below the photo using Phone, Email, and Language.
- Keep the main dashboard card with name, role, band, total experience, current-company experience, professional summary, and education.
- Keep certification and awards line-based bullet rendering.
- Keep personal details as one unified section.
- Use Settings as the source of truth for editable content.
- Preserve placeholder content if the user does not yet have some details.
- Do not remove resume section headings required by the parser.

Data rules:

- `contactItems` must stay in `Label: Value` format.
- `resumeSections` must stay separated by `---` in the Settings textarea.
- Certification and awards content should be one item per line.
- If content is unknown, insert `Add later` instead of deleting the field.

Validation:

- Run `npm run typecheck`
- Run `npm run lint`
- Run `npm run build`

Manual review targets:

- `/dashboard`
- `/profile`
- `/settings`

Deliverables:

- updated `data/profile.json`
- updated `data/settings.json`
- any design/content adjustments needed for the new user
- a short summary of what was changed and any placeholders still pending
