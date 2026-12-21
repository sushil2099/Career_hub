# Settings Format Reference

Use this reference when editing data in the Settings page.

## Professional Summary

- Write normal paragraph text.
- This text appears in the dashboard top card.

## Contact Items

- One line per item.
- Format: `Label: Value`
- Example:

```text
Phone: 1234567890
Email: person@example.com
Language: English, Hindi
Date Of Birth: DD-MM-YYYY
Nationality: Indian
```

## Resume Detail Sections

- One line per section.
- Format: `Title: item 1, item 2, item 3`

## DOCX Resume Sections

- Keep each section separated by `---` on its own line.
- Keep headings such as:
  - `EDUCATION`
  - `TECHNICAL SKILL`
  - `CURRENT WORK EXPERIENCE`
  - `PREVIOUS WORK EXPERIENCE`
  - `CERTIFICATION, AWARDS & ACCOMPLISHMENTS`
  - `PERSONAL DETAILS`

## Certification and awards formatting

- Use one line per certification/course item.
- Use one line per award/accomplishment item.
- Each non-empty line becomes a green-dot bullet in the UI.

Example:

```text
CERTIFICATION, AWARDS & ACCOMPLISHMENTS
Google Project Management Certificate
ITIL Foundation
AWS Cloud Practitioner

Awards & Accomplishments -
Top Performance Award - Led automation improvements.
Innovation Award - Built reusable internal tooling.
```

## Missing data

- Use `Add later` if the user does not yet have the final content.
- Do not remove core section headings just because content is incomplete.
