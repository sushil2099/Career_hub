# Resume Dashboard Dark AI Skill

This folder is the reusable AI handoff package for recreating the same resume-first CareerHub web app for another person.

## What this skill produces

- A dark premium dashboard with photo, contact box, professional summary, education, resume sections, certifications, awards, and personal details
- A `My Profile-Short` summary card
- A Settings-driven editing flow so future content updates stay aligned with the same layout
- A reusable profile/settings data structure for goals, achievements, and learning pages

## Who this is for

- Friends or colleagues who want the same website structure
- AI agents that need a precise implementation target
- Developers who need to onboard a new person into this UI quickly

## Package contents

- `AI_SKILL_PROMPT.md`: prompt/instructions for an AI agent
- `QUESTIONNAIRE.md`: information-gathering questions for a new user
- `USAGE.md`: end-to-end setup workflow
- `SETTINGS_FORMAT_REFERENCE.md`: exact editing rules for Settings content
- `profile.template.json`: starter profile data with placeholders
- `settings.template.json`: starter app settings with placeholders

## Design rules that must stay stable

- Dark-only black/green visual design
- Resume-first dashboard, not a metrics dashboard
- Profile photo on the left with a single contact box below it
- Professional summary, identity data, and education aligned in the main summary card
- Certification and awards sections support line-by-line bullets
- Personal details render as one coherent section, not many disconnected cards
- Settings is the content editing source of truth

## Missing-data rule

If a user does not have some details yet:

- keep the placeholder structure in the JSON/templates
- keep the resume section heading in place
- insert a short placeholder like `Add later` or `To be updated`
- do not remove key section headings that the UI depends on

That ensures the Settings page still exposes editable space for later updates.
