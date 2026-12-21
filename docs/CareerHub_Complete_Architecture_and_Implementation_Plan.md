# CareerHub --- Complete Software Architecture & Implementation Plan

**Product:** CareerHub\
**Purpose:** Private personal career-management platform\
**Hosting:** Local Windows PC\
**Architecture:** Modular monolith\
**Design direction:** Premium, modern SaaS-style interface\
**Primary output formats:** PDF and DOCX\
**Status:** Approved implementation blueprint

**Current implementation note:** The active application currently uses a
resume-first dark dashboard, a `My Profile-Short` summary card, central
editing through `Settings`, and local JSON persistence in the `data/`
folder. The broader document below remains the long-term blueprint, but
the sections updated here reflect the design pattern and workflow that
are now implemented in code.

------------------------------------------------------------------------

## 1. Product vision

CareerHub is a private, locally hosted professional career-management
application. It provides one place to maintain a professional profile,
build and update resumes, manage annual corporate goals, track tasks and
achievements, store certificates, record learning, maintain a project
portfolio, and document recognition.

The core principle is:

> Maintain career information once, connect it across the application,
> and reuse it to generate professional documents and annual performance
> reports.

### Product objectives

1.  Maintain a central professional profile.
2.  Keep an up-to-date resume using profile and career records.
3.  Track annual corporate goals, key results, and tasks.
4.  Record achievements as they happen.
5.  Store certificates and supporting documents in an organized vault.
6.  Track courses, technologies, and continuous learning.
7.  Record projects, awards, and appreciation.
8.  Generate resumes and reports in PDF and DOCX formats.
9.  Preserve career history across years.
10. Back up and restore all application data and documents.

### Product principles

-   **Personal-first:** Initially designed for one person, not as a
    multi-tenant SaaS.
-   **Local-first:** Personal data and uploaded documents stay on the
    user's PC.
-   **Data ownership:** Support complete backup, restore, export, and
    migration.
-   **Premium UX:** A consistent, polished, responsive interface from
    the first release.
-   **Connected records:** Goals, tasks, achievements, skills, projects,
    certificates, and resumes should be related.
-   **Incremental delivery:** Each phase must be functional and tested
    before moving on.
-   **No cloud dependency:** Core features must work without third-party
    cloud services or AI APIs.

------------------------------------------------------------------------

## 2. Scope and hosting decisions

  -----------------------------------------------------------------------
  Decision                            Final choice
  ----------------------------------- -----------------------------------
  Application name                    CareerHub

  User scope                          Personal, single-user

  Initial hosting                     Local Windows PC

  UI direction                        Premium modern SaaS

  Architecture                        Modular monolith

  Frontend                            Next.js, React, TypeScript

  Backend                             Next.js Route Handlers and
                                      server-side services

  Database                            PostgreSQL

  ORM                                 Prisma

  File storage                        Private local filesystem

  Deployment                          Docker Compose

  Resume exports                      PDF and DOCX

  Source control                      Git; optionally an approved private
                                      GitLab repository
  -----------------------------------------------------------------------

### GitLab distinction

GitLab can be used to store and version the application's source code if
organizational policies permit. The running application, PostgreSQL
database, personal profile, certificates, and private documents should
remain on the personal PC.

Do not store personal career documents or database backups in a
corporate GitLab environment without explicit approval. GitLab Pages is
for static sites and is not a substitute for hosting this dynamic
application and its database.

------------------------------------------------------------------------

## 3. Application navigation and modules

Use a collapsible left sidebar and a compact top header. The current
implemented variant intentionally removes global search and quick-add in
favor of a more focused resume-first experience.

  Module               Purpose
  -------------------- -----------------------------------------------------
  Dashboard            Resume-style professional landing page
  My Profile-Short     Compact summary card matching the resume image layout
  Goal                 Goals with task progress at 25/50/75/100
  Achievements         Company-linked achievement notes and optional evidence
  My Learning          Company-wise learning tracker with completion progress
  Settings             Password-protected editing of profile and app data

### Current navigation rule

The current implemented app intentionally removes the following modules
from the active sidebar until a later phase:

-   Resume Builder
-   Certificates
-   Projects
-   Special Mentions
-   Documents
-   Career Timeline
-   Reports

These remain part of the long-term product vision, but not the current
UI shell.

------------------------------------------------------------------------

## 4. Detailed functional requirements

### 4.1 Dashboard

Display:

-   Centered `Professional summary` title row.
-   Small GitHub link pill aligned to the top-right.
-   Left profile image with contact details stacked below it.
-   Main summary card showing name, designation, band, total experience,
    and Collins experience.
-   Professional summary paragraph.
-   Education section directly below professional summary.
-   Document-style resume sections with green-dot headings, dotted guide
    lines, and glowing section treatment where appropriate.

The dashboard is not a metrics dashboard in the current implementation.
It behaves as a digital resume landing page.

### 4.2 My Profile

The profile remains the master source of professional information, but
the current implemented `My Profile-Short` page is intentionally a short
card view only.

  Section                  Information
  ------------------------ ------------------------------------------------
  Personal details         Name, email, phone, location
  Professional summary     Career introduction and specialization
  Current position         Designation, company, employment dates
  Experience               Company, role, dates, responsibilities, impact
  Skills                   Technical and soft skills, proficiency
  Tools and technologies   Platforms, frameworks, tools
  Education                Degree, institution, dates
  Projects                 Name, role, contribution, technologies
  Languages                Language and proficiency
  Professional links       LinkedIn, GitHub, portfolio

The current implemented editing model is centralized in `Settings`
instead of inline edit controls on the profile page.

### 4.3 Resume Builder

The resume module uses the master profile and selected career records.
It must not become a separate source of truth.

Features:

-   Multiple resume versions for different roles or opportunities.
-   Multiple professional templates.
-   Live preview.
-   Edit and reorder sections.
-   Show/hide sections.
-   Select relevant experience, projects, skills, and achievements.
-   Configure summary and contact details.
-   Export to PDF.
-   Export to editable DOCX.
-   Preserve generated snapshots for historical reproducibility.

Example resume profiles:

-   General Software Engineer.
-   DevOps Engineer.
-   AI / Automation Engineer.
-   Technical Lead.

Architecture:

``` text
Resume Module
  ├── Resume Data Selector
  ├── Resume Content Builder
  ├── Template Renderer
  ├── PDF Generator
  └── DOCX Generator
```

The generated resume should be a snapshot of the selected content at
export time. A later profile edit must not silently alter a previously
generated file.

### 4.4 Yearly Goals

The current implemented variant simplifies this module to `Goal`.

Each goal includes:

-   Title.
-   Company.
-   Description.
-   Nested tasks.

Each task includes:

-   Title.
-   Progress value from the allowed set: `25`, `50`, `75`, `100`.

The current UI does not use date ranges, categories, or priority yet.

### 4.6 Achievements

The current implemented achievements module is intentionally lightweight.

Fields:

-   Company selected from the central company list.
-   Optional free-text new company name when it does not exist yet.
-   Short achievement note.
-   Optional certificate or evidence note shown on the right side.

### 4.7 Certificate Vault

Support PDF, PNG, and JPG uploads.

Certificate metadata:

-   Certificate title.
-   Issuing organization.
-   Issue date.
-   Expiry date.
-   Credential ID.
-   Verification URL.
-   Related skills.
-   Category.
-   Year.
-   Notes.
-   Original filename and stored filename.

Features:

-   Virtual year-wise folders.
-   Categories such as Technical, Professional, and Corporate Training.
-   Search and filtering.
-   Document preview.
-   Download original file.
-   Expiry tracking and reminders.

Folder organization should be database-driven. Users should be able to
reorganize documents without depending on physical folder paths.

### 4.8 My Learning

Track learning by company in the current implementation.

Fields:

-   Company.
-   Learning task title.
-   Completion progress using `25`, `50`, `75`, `100`.

### 4.9 Projects

Maintain a professional project portfolio.

Fields:

-   Project name.
-   Description.
-   Role.
-   Responsibilities.
-   Technologies.
-   Start and end dates.
-   Business impact.
-   Related goals.
-   Related achievements.
-   Supporting documents.

### 4.10 Special Mentions and Recognition

Record:

-   Awards.
-   Leadership appreciation.
-   Customer recognition.
-   Innovation awards.
-   Knowledge-sharing sessions.
-   Mentoring.
-   Special contributions.

Include date, source, description, impact, category, and supporting
documents such as approved screenshots, emails, or PDFs.

### 4.11 Documents

Provide a central document index for professional supporting files.
Documents may be linked to achievements, projects, certificates,
recognition, and other records.

Support secure preview, download, metadata editing, and recoverable
deletion.

### 4.12 Career Timeline

Build a chronological view from relevant career events:

-   Employment changes.
-   Promotions or designation changes.
-   Major project milestones.
-   Achievements.
-   Certifications.
-   Learning milestones.
-   Awards and recognition.

Avoid duplicate events when the timeline is derived from existing
records. Allow manually created milestones where needed.

### 4.13 Reports and annual performance review

Generate annual summaries using actual records:

-   Goals and key results.
-   Completed tasks.
-   Achievements and business impact.
-   Projects and contributions.
-   Learning and certifications.
-   Awards and recognition.
-   Skills gained.

Allow editing the narrative before export. Provide PDF and DOCX reports.

### 4.14 Settings

Current implemented settings include:

-   Password-protected access.
-   Profile-short editing.
-   Contact item editing.
-   Resume section editing.
-   GitHub link editing.
-   Company list editing.
-   Password change.

------------------------------------------------------------------------

## 5. Technology stack

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Frontend                Next.js and React       UI and routing

  Language                TypeScript              Full-stack
                                                  implementation

  Styling                 Tailwind CSS            Styling system

  UI components           shadcn/ui               Accessible reusable UI

  Icons                   Lucide React            Icons

  Charts                  Recharts                Dashboard analytics

  Backend                 Next.js Route Handlers  HTTP API

  Business logic          TypeScript services     Domain rules

  Database                PostgreSQL              Persistent relational
                                                  data

  ORM                     Prisma                  Type-safe database
                                                  access

  Validation              Zod                     Input and schema
                                                  validation

  Authentication          Local access gate /     Protect application
                          secure local            
                          authentication          

  PDF                     Playwright / Chromium   PDF generation

  DOCX                    `docx` npm package      Word generation

  File storage            Local filesystem        Private uploaded
                                                  documents

  Deployment              Docker Compose          Local runtime

  Testing                 Vitest and Playwright   Unit, integration, E2E
                                                  tests
  -----------------------------------------------------------------------

Use compatible stable releases when initializing the project. Pin
dependency versions and commit the lockfile. Do not upgrade major
dependencies without testing.

------------------------------------------------------------------------

## 6. Architecture pattern

Use a **Modular Monolith with layered application architecture**.

Logical layers:

1.  Presentation layer --- pages, layouts, components, forms.
2.  Application layer --- use cases and orchestration.
3.  Domain layer --- business rules and domain models.
4.  Data access layer --- repositories and Prisma.
5.  Infrastructure layer --- PostgreSQL, file storage, PDF/DOCX,
    backups.

``` mermaid
flowchart TB
    U[User - Local Browser] --> UI[Next.js Presentation Layer]
    UI --> API[Route Handlers / Server Actions]
    API --> APP[Application Services]
    APP --> DOMAIN[Domain Modules]
    DOMAIN --> REPO[Repositories / Prisma]
    REPO --> DB[(PostgreSQL)]
    APP --> FILES[Private File Storage]
    APP --> EXPORT[PDF / DOCX Services]
    DB --> BACKUP[Backup Service]
    FILES --> BACKUP
```

Keep modules logically separated while deploying one application. Do not
introduce microservices, message brokers, Kubernetes, or cloud
infrastructure for the initial personal version.

### Architecture decision records

  -----------------------------------------------------------------------
  ID                      Decision                Rationale
  ----------------------- ----------------------- -----------------------
  ADR-001                 Modular monolith        Simpler deployment and
                                                  maintenance

  ADR-002                 Next.js full-stack      Shared TypeScript
                                                  ecosystem

  ADR-003                 PostgreSQL              Reliable relational
                                                  storage

  ADR-004                 Prisma                  Type-safe data access
                                                  and migrations

  ADR-005                 Private local           Keep documents on
                          filesystem              personal PC

  ADR-006                 Docker Compose          Repeatable local
                                                  startup

  ADR-007                 Single-user scope       Avoid multi-tenant
                                                  complexity

  ADR-008                 Service-based business  Separate UI from domain
                          logic                   rules

  ADR-009                 Resume versions         Avoid duplicate sources
                          reference master data   of truth

  ADR-010                 PDF and DOCX generators Portable professional
                                                  documents

  ADR-011                 Localhost-only default  Reduce network exposure

  ADR-012                 Full backup and restore Protect long-term
                                                  records
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 7. Frontend design system

### Visual direction

Build a premium, modern, professional resume-first interface.

Design characteristics:

-   Clean and spacious layout.
-   Collapsible left sidebar.
-   Compact top header.
-   Refined typography such as Inter.
-   Neutral backgrounds with restrained accent colors.
-   Rounded cards and subtle borders.
-   Subtle shadows.
-   Clear information hierarchy.
-   Smooth but restrained animations.
-   Polished empty, loading, and error states.
-   Dark-only visual system.
-   Responsive desktop-first design.

Current implemented design language:

-   Black and deep green background palette.
-   Neon green accent dots and section lines.
-   Compact header.
-   Resume-inspired dashboard composition.
-   Left photo column with detail cards below.
-   Short profile card that mirrors the reference image.

Avoid excessive gradients, oversized decorative graphics, clutter, and
inconsistent card styles.

### Main layout

``` text
CareerHub
├── Sidebar
│   ├── Dashboard
│   ├── My Profile-Short
│   ├── Goal
│   ├── Achievements
│   ├── My Learning
│   └── Settings
│
└── Main Workspace
    ├── Header
    │   ├── Breadcrumb
    │   └── Compact product title
    └── Page Content
```

### Reusable components

``` text
components/
├── layout/
│   ├── AppSidebar.tsx
│   ├── AppHeader.tsx
│   ├── PageContainer.tsx
│   └── Breadcrumbs.tsx
├── dashboard/
│   └── ProfileHighlight.tsx
├── profile/
│   ├── ShortProfileCard.tsx
│   ├── ResumeDocumentView.tsx
│   └── ProfilePhoto.tsx
├── settings/
│   └── SettingsAccess.tsx
├── shared/
│   ├── EmptyState.tsx
│   ├── LoadingState.tsx
│   ├── ErrorState.tsx
│   ├── ConfirmDialog.tsx
│   └── StatusBadge.tsx
└── ui/
```

Use accessible components and consistent form patterns. Do not implement
a separate design language for each module.

------------------------------------------------------------------------

## 8. Backend and API design

Use Next.js Route Handlers for HTTP APIs and server-side services for
business logic.

Example endpoints:

  Module         Endpoint                  Operations
  -------------- ------------------------- --------------------------
  Profile        `/api/profile`            GET, PUT
  Experience     `/api/experience`         CRUD
  Education      `/api/education`          CRUD
  Skills         `/api/skills`             CRUD
  Projects       `/api/projects`           CRUD
  Goals          `/api/goals`              CRUD
  Goal tasks     `/api/goals/[id]/tasks`   CRUD
  Achievements   `/api/achievements`       CRUD
  Certificates   `/api/certificates`       CRUD
  Learning       `/api/learning`           CRUD
  Recognition    `/api/recognition`        CRUD
  Documents      `/api/documents`          Upload, download, delete
  Resumes        `/api/resumes`            CRUD
  Exports        `/api/exports`            PDF, DOCX
  Reports        `/api/reports`            Annual reports
  Backup         `/api/backup`             Backup and restore

### Backend rules

-   Keep business logic out of React components.
-   Keep route handlers thin.
-   Validate incoming data with Zod.
-   Use service functions for domain operations.
-   Use repositories for data access where useful.
-   Centralize error handling.
-   Use appropriate HTTP status codes.
-   Use transactions for related changes.
-   Add pagination for growing collections.
-   Log errors without logging sensitive document contents or
    credentials.
-   Never trust IDs, paths, filenames, or MIME types supplied by the
    browser.

------------------------------------------------------------------------

## 9. Database design

Use normalized relational models for core information. Do not store the
entire career profile in one JSON column.

### Proposed models

**Professional information** - User or AppOwner - Profile - Experience -
Education - Skill - Project - ProjectTechnology

**Career management** - GoalYear - Goal - GoalTask - Achievement -
AchievementTag - GoalAchievement (join table if many-to-many)

**Professional development** - Certificate - Learning - LearningSkill -
Recognition

**Documents** - Document - DocumentRelation

**Resume** - Resume - ResumeSection - ResumeEntrySelection -
ResumeSnapshot or generated export metadata

**System** - CareerEvent - ActivityLog - AppSetting - BackupRecord

### Relationship rules

1.  A goal year contains multiple goals.
2.  A goal contains multiple tasks.
3.  A goal can be linked to multiple achievements.
4.  An achievement can support multiple goals where justified.
5.  Certificates can validate or demonstrate skills.
6.  Learning records can relate to skills and projects.
7.  Documents can be linked to multiple supported record types through a
    controlled relation model.
8.  Resume versions select profile and career records.
9.  Career events can be derived from historical records.
10. Deleting a record must not silently delete unrelated documents.

### Database conventions

-   Use UUID primary keys.
-   Include `createdAt` and `updatedAt`.
-   Use foreign keys and appropriate indexes.
-   Index commonly filtered fields such as year, status, and date.
-   Use transactions for related writes.
-   Use soft deletion or a recoverable deletion mechanism for important
    records.
-   Store file metadata in PostgreSQL and file bytes on disk.
-   Store timestamps consistently and display them using the configured
    timezone.
-   Use migrations for every schema change.

------------------------------------------------------------------------

## 10. File storage architecture

Keep files outside the Next.js `public/` directory.

Suggested data directory:

``` text
CareerHubData/
├── database/
├── storage/
│   ├── certificates/
│   ├── achievements/
│   ├── projects/
│   ├── recognition/
│   └── documents/
├── exports/
│   ├── resumes/
│   └── reports/
└── backups/
```

Requirements:

-   Make the data directory configurable.
-   Generate unique internal filenames.
-   Preserve the original filename as metadata.
-   Never construct filesystem paths directly from untrusted user input.
-   Validate extensions, MIME types, and file signatures where
    practical.
-   Enforce upload size limits.
-   Serve documents through application endpoints with access checks.
-   Support preview and download.
-   Preserve originals.
-   Include documents in backups.
-   Prevent accidental deletion with confirmation and recovery where
    practical.

------------------------------------------------------------------------

## 11. Resume and report generation

Create separate services for resume and report generation.

### Resume workflow

1.  User creates a resume version.
2.  User chooses a template.
3.  User selects profile sections and career records.
4.  Resume data selector loads the selected records.
5.  Content builder prepares a normalized resume model.
6.  Template renderer creates the document layout.
7.  PDF or DOCX generator creates the export.
8.  Store export metadata and an immutable content snapshot.
9.  User previews and downloads the file.

### Export requirements

-   PDF must be print-ready with predictable page breaks.
-   DOCX must remain editable.
-   Support page numbers where appropriate.
-   Avoid clipped content and awkward section breaks.
-   Validate generated files in automated tests.
-   Keep template styling consistent across formats where practical.

Annual reports should reuse the same report-generation principles but
use goal, task, achievement, learning, and recognition records.

------------------------------------------------------------------------

## 12. Local deployment architecture

Use Docker Compose for:

1.  Next.js application.
2.  PostgreSQL database.

Use persistent volumes or explicitly configured host directories for
database and documents.

Requirements:

-   PostgreSQL health check.
-   Application health endpoint.
-   Restart policies.
-   Environment configuration.
-   Database readiness before migrations.
-   Application readiness before browser launch.
-   Bind the application to `127.0.0.1` by default.
-   Never remove persistent volumes during normal shutdown.

### Windows scripts

  -----------------------------------------------------------------------
  Script                              Responsibility
  ----------------------------------- -----------------------------------
  `start.bat`                         Check Docker, start containers,
                                      wait for readiness, run migrations,
                                      open browser

  `stop.bat`                          Gracefully stop services while
                                      preserving data

  `backup.bat`                        Back up PostgreSQL and document
                                      storage

  `restore.bat`                       Validate and restore a selected
                                      backup
  -----------------------------------------------------------------------

### Backup requirements

A backup must include:

-   PostgreSQL dump.
-   Uploaded document storage.
-   Export files if the user chooses to retain them.
-   Non-secret configuration metadata.
-   Backup manifest with application/schema version and timestamp.

Do not include secrets in backup manifests. Test restoration, not just
backup creation. Restore should require explicit confirmation and should
protect existing data from accidental overwrite.

------------------------------------------------------------------------

## 13. Security requirements

-   Localhost-only access by default.
-   Secure local access gate or authentication.
-   Hash passwords if password authentication is implemented.
-   Secure session handling.
-   Validate every input on the server.
-   Validate uploaded file content and size.
-   Store files outside public directories.
-   Use safe document download endpoints.
-   Prevent path traversal.
-   Protect against unauthorized destructive actions.
-   Keep secrets in environment variables.
-   Exclude private data and backups from Git.
-   Use safe error messages.
-   Back up database and documents.
-   Test restore procedures.

Local hosting is not equivalent to perfect security. Other users or
applications with access to the Windows account or disk may still access
local data.

------------------------------------------------------------------------

## 14. Repository structure

Use this as the target structure. Create files as they become necessary
rather than generating many empty placeholders.

``` text
CareerHub/
├── app/
│   ├── (workspace)/
│   │   ├── dashboard/
│   │   ├── profile/
│   │   ├── resume/
│   │   ├── goals/
│   │   ├── achievements/
│   │   ├── certificates/
│   │   ├── learning/
│   │   ├── projects/
│   │   ├── recognition/
│   │   ├── documents/
│   │   ├── timeline/
│   │   ├── reports/
│   │   └── settings/
│   ├── api/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── layout/
│   ├── dashboard/
│   ├── forms/
│   ├── shared/
│   └── ui/
├── modules/
│   ├── profile/
│   ├── resume/
│   ├── goals/
│   ├── achievements/
│   ├── certificates/
│   ├── learning/
│   ├── projects/
│   ├── recognition/
│   ├── documents/
│   └── reports/
├── server/
│   ├── services/
│   ├── repositories/
│   ├── validators/
│   └── storage/
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── constants.ts
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── scripts/
│   ├── start.bat
│   ├── stop.bat
│   ├── backup.bat
│   └── restore.bat
├── docs/
│   ├── ARCHITECTURE.md
│   ├── ARCHITECTURE_DECISIONS.md
│   ├── DATABASE_DESIGN.md
│   ├── API_DESIGN.md
│   ├── DEVELOPMENT_ROADMAP.md
│   └── USER_GUIDE.md
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

------------------------------------------------------------------------

## 15. Development roadmap

### Phase 1 --- Foundation and premium UI

-   Initialize Next.js and TypeScript.
-   Configure Tailwind CSS and shadcn/ui.
-   Establish the design system.
-   Build sidebar, header, breadcrumbs, and navigation.
-   Build dashboard layout.
-   Implement dark premium resume-first theme.
-   Configure PostgreSQL and Prisma.
-   Create initial schema and migrations.
-   Configure Docker Compose.
-   Add health checks and local access control.
-   Add Windows start and stop scripts.
-   Write architecture documentation.

**Exit criteria:** Application runs locally, dashboard renders,
navigation works, database is reachable, migrations run, and Docker
startup is repeatable.

### Phase 2 --- Professional profile and resume-first dashboard

-   Settings-protected profile editing.
-   Contact item editing.
-   Resume section editing.
-   Profile-short view.
-   DOCX-aligned dashboard rendering.

**Exit criteria:** Professional information persists in PostgreSQL and
can be edited and retrieved.

### Phase 3 --- Resume builder

-   Resume version management.
-   Resume templates.
-   Section selection and ordering.
-   Live preview.
-   PDF generation.
-   DOCX generation.
-   Export snapshots.

**Exit criteria:** User can create at least one complete resume and
export valid PDF and DOCX files.

### Phase 4 --- Goals, achievements, and learning

-   Goal creation.
-   Goal task creation.
-   Fixed task progress values.
-   Achievement capture by company.
-   Optional certificate note per achievement.
-   Company-wise learning tracker.

**Exit criteria:** User can manage annual goals, tasks, and achievements
and view year-based progress.

### Deferred modules after current resume-first release

-   Certificate vault.
-   Resume Builder.
-   Projects.
-   Recognition.
-   Documents.
-   Reports.
-   Global search.

**Exit criteria:** Uploaded documents persist privately and records can
be searched and retrieved.

### Phase 6 --- Projects and recognition

-   Project portfolio.
-   Project technologies.
-   Awards and appreciation.
-   Supporting document links.
-   Career timeline.

**Exit criteria:** Professional contributions and recognition can be
maintained and viewed chronologically.

### Phase 7 --- Reports and advanced features

-   Annual self-appraisal.
-   Career statistics.
-   Global search.
-   Advanced filtering.
-   Multiple resume profiles.
-   Achievement writing assistance.
-   Skill development summaries.

**Exit criteria:** Annual report can be generated from actual records
and edited before export.

### Phase 8 --- Deployment and hardening

-   One-click startup.
-   One-click shutdown.
-   Backup and restore.
-   Security testing.
-   Performance testing.
-   End-to-end testing.
-   Documentation and release packaging.

**Exit criteria:** A clean installation can be started, used, backed up,
restored, and migrated to another PC using documented steps.

------------------------------------------------------------------------

## 16. Testing strategy

Implement tests alongside each module.

### Unit tests

Test:

-   Goal progress calculations.
-   Status transitions.
-   Achievement formatting.
-   Resume content selection.
-   Report calculations.
-   File naming and validation rules.

### Integration tests

Test:

-   Prisma data access.
-   Database relationships.
-   CRUD operations.
-   Document metadata.
-   Upload and download authorization.
-   Resume export data selection.
-   Backup metadata.

### End-to-end tests

Critical user journey:

1.  Open CareerHub.
2.  Create or update professional profile.
3.  Create an annual goal.
4.  Add goal tasks.
5.  Complete tasks.
6.  Record an achievement.
7.  Upload a certificate.
8.  Add a learning record.
9.  Generate a resume.
10. Export PDF and DOCX.
11. Back up the application.
12. Restore the backup in a safe test environment.
13. Verify records and documents.

### Definition of done

A module is not complete just because its screens look finished. It must
have:

-   Functional UI.
-   Database persistence.
-   CRUD operations where applicable.
-   Server-side validation.
-   Error handling.
-   Loading states.
-   Empty states.
-   Tests.
-   Updated documentation.

------------------------------------------------------------------------

## 17. Initial coding agent instructions

The first coding milestone is **Phase 1 only**.

Do not attempt to implement every feature immediately.

### Step 1 --- Inspect and initialize

-   Inspect the existing project directory.
-   Preserve useful existing files.
-   If empty, initialize the Next.js application.
-   Configure strict TypeScript.
-   Set up linting and formatting.
-   Install and configure the selected dependencies.
-   Commit a lockfile.

### Step 2 --- Establish the design system

Define:

-   Typography.
-   Color palette.
-   Spacing scale.
-   Border radius.
-   Shadows.
-   Buttons.
-   Inputs.
-   Cards.
-   Dialogs.
-   Navigation.
-   Light theme.
-   Dark theme.

### Step 3 --- Build the main layout

Implement:

-   Collapsible sidebar.
-   Header.
-   Breadcrumbs.
-   Global search interface.
-   Quick-add menu.
-   Theme switcher.
-   Responsive content area.
-   All planned navigation entries.

Unfinished modules may show polished placeholder pages, but must be
clearly identified as not yet implemented.

### Step 4 --- Build the dashboard

Create:

-   Overview statistic cards.
-   Professional profile summary.
-   Current-year goal progress.
-   Recent achievements.
-   Recent activity.
-   Learning progress.
-   Upcoming certificate expiry.
-   Career visualization.

Use clearly identified demo data for the initial UI. Do not confuse demo
values with database-backed records.

### Step 5 --- Establish the database foundation

-   Configure PostgreSQL using Docker Compose.
-   Configure Prisma.
-   Create the initial schema for the approved core models.
-   Create and test migrations.
-   Implement a database health check.
-   Ensure data persists across container restarts.

### Step 6 --- Configure local deployment

Create:

-   Dockerfile.
-   docker-compose.yml.
-   .env.example.
-   .gitignore.
-   `scripts/start.bat`.
-   `scripts/stop.bat`.

Ensure private document storage and database data use persistent volumes
or configured host directories.

Bind the application to localhost by default.

### Step 7 --- Write documentation

Create:

-   README.md.
-   docs/ARCHITECTURE.md.
-   docs/ARCHITECTURE_DECISIONS.md.
-   docs/DATABASE_DESIGN.md.
-   docs/DEVELOPMENT_ROADMAP.md.

Document installation, environment variables, database setup, and
startup.

### Step 8 --- Validate Phase 1

Before reporting completion:

-   Run TypeScript checks.
-   Run linting.
-   Run the production build.
-   Validate Docker Compose.
-   Verify PostgreSQL connectivity.
-   Verify Prisma migrations.
-   Verify dashboard rendering.
-   Verify navigation.
-   Verify themes.
-   Verify startup and shutdown scripts.

### Phase 1 deliverables

1.  Working Next.js application.
2.  Premium dashboard.
3.  Sidebar and navigation.
4.  Reusable design system.
5.  Light and dark themes.
6.  PostgreSQL configuration.
7.  Initial Prisma schema.
8.  Docker Compose configuration.
9.  Windows startup and shutdown scripts.
10. Architecture documentation.
11. Updated README.
12. Build and test results.

### Strict coding rules

-   Do not skip architecture documentation.
-   Do not put all business logic inside React components.
-   Do not create one enormous page for all modules.
-   Do not use browser localStorage as the primary database.
-   Do not store certificates in the public directory.
-   Do not commit personal information or secrets.
-   Do not introduce unnecessary microservices.
-   Do not introduce cloud dependencies.
-   Do not move to Phase 2 until Phase 1 passes validation.

At the end of Phase 1, report:

1.  Implemented functionality.
2.  Project folder structure.
3.  Installed technologies and dependencies.
4.  Database migration status.
5.  Build and test results.
6.  Windows startup instructions.
7.  Known limitations.
8.  Recommended next phase.

------------------------------------------------------------------------

## 18. Final acceptance criteria

CareerHub is considered ready for its first complete release when:

-   It runs on the personal Windows PC.
-   It starts through a one-click script.
-   It opens in the local browser.
-   The database persists across restarts.
-   The user can maintain all planned professional records.
-   Certificates and documents remain private.
-   Goals, tasks, achievements, and learning are connected.
-   Resume versions can be created and exported to PDF and DOCX.
-   Annual performance reports can be generated.
-   Complete backup and restoration work.
-   The application has automated tests and usable documentation.
-   No core feature depends on a third-party cloud service.

## 19. Future enhancements

Keep the architecture ready for optional additions:

-   AI-assisted resume writing.
-   AI achievement descriptions.
-   AI-assisted annual self-appraisal.
-   Career growth analysis.
-   Skill gap analysis.
-   Goal recommendations.
-   Additional resume templates.
-   Import from existing resume files.
-   Remote access through a separately secured deployment.
-   Mobile-friendly improvements.

AI integration must remain optional. The core application should
continue to work if no AI provider is configured.

------------------------------------------------------------------------

## 20. Final product statement

**CareerHub --- One place. Your entire professional journey.**

CareerHub should become the permanent digital home for professional
information.

It should help the user remember what they planned, document what they
delivered, preserve proof of their learning and accomplishments, and
turn that information into an updated resume or annual performance
review whenever needed.

**Implementation rule:** Build the foundation first, validate it, and
then deliver each module incrementally. Prioritize data ownership,
security, maintainability, and premium usability throughout the project.
