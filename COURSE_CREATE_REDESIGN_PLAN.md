# Course Creation Redesign — "Start from Scratch" Flow

> **Type:** Product + UX + engineering redesign plan
> **Target:** `/course/create` — Scratch mode
> **Status:** PLAN — awaiting approval before implementation
> **Reference standards:** Teachable, Kajabi, Thinkific, Podia, Notion Education

---

## 1. Analysis of Current Flow

### 1.1 Step-by-step breakdown (as shipped)

| # | Step | Screen | What happens |
|---|---|---|---|
| 1 | `mode` | ModeSelection | User picks AI or **Scratch** |
| 2 | `composer` | CourseComposer | **Jumps directly here** — a Notion-style editor with a sidebar of lessons and a rich-text body |
| 3 | `publish` | PublishScreen | Final publish screen |
| 4 | `post-publish` | PostPublishSuccess | Success + 3 CTAs (assign / quiz / dashboard) |
| 5 | `assign-learners` | AssignLearnersStep | Pick learners |
| 6 | `assignment-type` | AssignmentTypeSelector | Full vs Dripped |
| 7 | `assignment-time` | AssignmentTimeStep / DrippedAssignmentTime | Schedule |
| 8 | `completion` | CompletionStep | Completion rules & certificate |

### 1.2 UX Gaps (ranked by severity)

| Rank | Gap | Impact |
|---|---|---|
| **P0** | **No course setup step.** User never gets asked for title / description / category / thumbnail / difficulty / language before writing content | Blind start — many users abandon here |
| **P0** | **No curriculum builder stage.** User goes straight from "Scratch" into editing a single blank lesson. Course structure (modules → lessons) is never defined upfront | Courses end up as flat "lesson lists" |
| **P0** | **Preview is buried.** `CoursePreview.tsx` exists but isn't persistent in the top bar. No way to preview from other steps | Users can't validate before publishing |
| **P0** | **Publish button has no gating.** No validation checklist — user can publish an empty course | Quality / embarrassment risk |
| **P0** | **No Save Draft vs Publish distinction.** Everything lives in component state; no explicit draft save | Users fear losing work; no resumability |
| **P1** | **No pricing / access / monetization step.** Free vs paid, price, who can enroll | Doesn't match SaaS standards |
| **P1** | **Assignment flow is bolted onto publish.** Should be a separate post-publish concern, not part of create | Confuses creation with distribution |
| **P1** | **No progress stepper.** User has no idea how many steps remain or where they are in the flow | High perceived effort |
| **P1** | **No sticky top bar.** Preview, Save, Publish are inconsistent across screens | Breaks modern SaaS UX expectations |
| **P2** | **No content-type variety in lessons.** Only rich text — no video upload, PDF attachment, quiz insertion, or embed blocks visible to Scratch users | Limits creator expression |
| **P2** | **No autosave indicator.** Users don't know if work is persisting | Anxiety |
| **P2** | **No empty states with guidance.** A blank lesson doesn't coach the user on what to add | First-run confusion |
| **P2** | **No validation errors surfaced inline.** Publish is the first time anything fails | Late error discovery |
| **P2** | **No drag-and-drop for lesson ordering.** Sidebar order is fixed | Feels clunky |
| **P3** | **No templates.** Creators start truly blank | Higher friction vs competitors |
| **P3** | **No AI assist inside Scratch.** AI help only appears via AI mode | Missed upsell / productivity |
| **P3** | **No versioning, history, collaborators.** | Not SaaS-grade |
| **P3** | **No mobile/responsive preview.** | Missing polish |

### 1.3 Confusing transitions

1. **"Scratch" skips title input entirely** — the course is `Untitled Course` in the composer until user renames it from an unclear inline input.
2. **Publish → Assign-Learners path conflates two mental models** — publishing a course and assigning it are different jobs; creator may just want to publish and come back later.
3. **Back button from Composer in Scratch mode goes back to Mode** — user loses ALL work with no warning.
4. **No "Save & Exit"** — closing the wizard loses state.

### 1.4 UI decisions that need fixing

- Publish is only visible from `composer` step, not throughout
- Top bar changes per-step instead of being consistent
- No breadcrumb or stepper
- Heavy reliance on "Continue" buttons in headers — no sense of overall shape

---

## 2. Redesigned Ideal Flow

### 2.1 New Stage Structure (6 stages + persistent shell)

```
  ┌──────────────────────────────────────────────────────────┐
  │  PERSISTENT TOP BAR (visible on every stage)             │
  │  ← Exit    •    Course name    •    ● Autosaved 2s ago   │
  │  [ Stepper: 1 Setup ● 2 Curriculum ○ 3 Content ○ ... ]   │
  │                        [ Preview ]  [ Save Draft ]  [ Publish ] │
  └──────────────────────────────────────────────────────────┘
  ┌──────────┬───────────────────────────────────────────────┐
  │          │                                               │
  │ SIDEBAR  │    MAIN STAGE CONTENT                         │
  │  stepper │    (one of 6 stages below)                    │
  │          │                                               │
  └──────────┴───────────────────────────────────────────────┘
```

### 2.2 The 6 Stages

| # | Stage | Purpose | Exit criteria |
|---|---|---|---|
| 1 | **Setup** | Define what the course is | Title + description + category required |
| 2 | **Curriculum** | Plan the skeleton (modules + lesson titles) | At least 1 module with 1 lesson |
| 3 | **Content** | Fill each lesson with content blocks | No required field — user decides depth |
| 4 | **Pricing & Access** | Who can enroll, at what price | Access type chosen (free/paid/private) |
| 5 | **Preview & QA** | Validate the learner experience | Required checklist passes |
| 6 | **Publish** | Ship it (now or scheduled) | Publish action clicked |

### 2.3 Stage-by-stage screen breakdown

#### Stage 1 — Setup

**Purpose:** Give the course an identity.

**Layout:** Two-column — form on left (60%), live preview thumbnail card on right (40%).

**Fields:**
- Course title (required, 10–80 chars, live char counter)
- Short description / subtitle (required, 20–160 chars)
- Long description (optional, rich text, shown on detail page)
- Category (required, dropdown with 12 presets + "custom")
- Difficulty level (required, Beginner / Intermediate / Advanced)
- Estimated duration (optional, minutes or auto-calculated later)
- Language (required, default = user's locale)
- Cover image / thumbnail (optional — uploader with suggested gradient fallbacks)
- Tags (optional, chip input)
- Learning outcomes (optional, up to 6 bullets — shows on course detail)
- Who this is for (optional, short paragraph)

**CTAs:** `← Back to Mode` · `Save & Continue →`

**Microcopy:** Empty-state thumbnail says "Drop an image or pick a preset gradient."

#### Stage 2 — Curriculum Builder

**Purpose:** Define the skeleton before writing content.

**Layout:** Single column, max-width 760px, drag-and-drop tree.

**Data model:**
```
Course
  └── Module 1 "Introduction" (collapsible)
        ├── Lesson 1.1 "Welcome" · 📺 video · 5 min
        ├── Lesson 1.2 "Getting Started" · 📄 text · 10 min
        └── Quiz 1.3 "Check your understanding" · ❓ quiz
  └── Module 2 "Core Concepts"
        └── ...
```

**Interactions:**
- `+ Add Module` button at the bottom
- Per-module: `+ Add Lesson` / `+ Add Quiz` / `+ Add Assignment` / `+ Add Resource`
- Each lesson row: drag handle, icon (content type), title input, duration, delete
- Drag-and-drop reorder within a module and across modules
- Collapse/expand modules
- Empty state: "Start by adding your first module — e.g., 'Introduction'"
- Template gallery button: "Use a template" (Blank / Onboarding 8-step / Skill Mastery 6-step / Cohort Bootcamp 12-week / Compliance 4-step)

**CTAs:** `← Back` · `Save & Continue →`

#### Stage 3 — Content (Composer)

**Purpose:** Fill each lesson with actual content.

**Layout:** Three-panel — left: curriculum sidebar (from Stage 2); center: lesson editor; right: lesson settings panel (collapsible).

**Left sidebar:** tree of modules/lessons — click to switch, drag to reorder, indicator dot if lesson has content.

**Center editor (per content type):**
- **Video lesson:** upload/record/embed + transcript + chapters + captions
- **Text lesson:** Notion-style block editor (paragraphs, headings, lists, images, code, callouts, dividers, embeds)
- **Quiz lesson:** question list with MCQ/multi-select/short-answer/drag-order
- **Assignment:** prompt, rubric, submission type
- **Resource:** file upload or external link
- **Live session:** date/time picker, meeting URL

**Right panel:** Lesson meta (title, description, duration, free-preview toggle, prerequisites), plus **AI assist** (summarize, improve writing, generate quiz from this lesson, translate).

**Inline validation:** soft warnings like "This lesson has no content yet" or "Video not uploaded."

**CTAs:** `← Back to Curriculum` · `Preview this Lesson` · `Save & Continue →`

#### Stage 4 — Pricing & Access

**Purpose:** Decide how the course is distributed.

**Layout:** Card grid of access types, then conditional fields.

**Access types:**
- **Free** — anyone in my org
- **Private** — invite only
- **Assigned** — admin assigns (default for compliance)
- **Paid** — users buy it (if payments enabled)
- **Cohort** — opens on a date to a cohort

**Conditional fields:**
- Paid: price, currency, discount codes, trial period
- Cohort: start/end dates, max seats, waitlist
- Assigned: auto-enroll rules (department, role, location)
- Certificate: toggle on/off + template picker + passing-score threshold
- Enrollment window: always-on / open-close dates
- Drip schedule: none / weekly / custom per-lesson (link to existing `DrippedAssignmentTime`)
- Prerequisites: pick other courses or paths

**CTAs:** `← Back` · `Save & Continue →`

#### Stage 5 — Preview & QA (★ CORE REQUIREMENT)

**Purpose:** Mandatory validation before publish.

**Layout:** Split screen — left: validation checklist; right: live preview.

**Validation checklist (blocks publish if any P0 fails):**

| Check | Level | Example |
|---|---|---|
| Course has title | P0 (required) | ✓ or ✗ with jump link |
| Course has category | P0 | |
| Course has at least 1 module with 1 lesson | P0 | |
| Every module has ≥1 lesson | P0 | |
| Every lesson has title | P0 | |
| At least 1 lesson has content | P0 | |
| Cover image set | P1 (warning) | Can publish but flagged |
| Description ≥50 chars | P1 | |
| At least 1 learning outcome | P1 | |
| Has pricing/access defined | P1 | |
| Has a quiz or assessment | P2 (suggestion) | |
| Certificate configured | P2 | |

**Preview panel:**
- Device toggle: Desktop / Tablet / Mobile (iframe resize)
- View mode toggle: **Instructor view** (edit mode with inline controls) vs **Student view** (final experience, no edit affordances)
- Lesson navigator (matches the student's Path Map)
- "Play through as a student" full-screen takeover
- Reflects current **unsaved draft** (not the last published version)

**CTAs:** `← Back` · Checklist passes → `Continue to Publish →` ; fails → button disabled with tooltip listing failures

#### Stage 6 — Publish

**Purpose:** Ship it.

**Layout:** Confirmation card in center, summary of key decisions.

**Controls:**
- **Publish now** — instant; toast "Your course is live"
- **Schedule** — date-time picker, stays in Draft until that moment
- **Save as Draft** — explicit save, stay in Draft indefinitely

**Post-publish actions (separate screen, not blocking):**
- View course detail
- Assign learners (opens existing assign flow)
- Create a quiz (existing quiz-create)
- Back to dashboard

---

## 3. Preview System — Detailed Design (★ Core)

### 3.1 Principles

1. **Persistent:** `Preview` button visible in the sticky top bar on every stage
2. **Real-time:** reflects the current draft state, not just the last save
3. **Truthful:** renders the student experience exactly as it will look when published
4. **Fast:** opens in <500 ms
5. **Non-destructive:** previewing never modifies the draft
6. **Scoped:** can preview full course OR a single lesson/module

### 3.2 Preview entry points

- Top bar button (primary): full-course preview
- Lesson-level: "Preview this lesson" inside Content stage
- Module-level: right-click on module in curriculum → "Preview module"
- Keyboard shortcut: Cmd/Ctrl + Shift + P

### 3.3 Preview modes

| Mode | What it shows | Who uses it |
|---|---|---|
| **Instructor view** | Editable preview with inline edit badges; click a block to jump to editor | Creator during QA |
| **Student view** | Final rendered experience — same chrome a learner sees (course detail page → lesson player) | Creator to feel-test |
| **Checklist mode** | Overlays validation failures on the preview ("This lesson is missing content") | QA stage |

### 3.4 Device preview

- Desktop (1440×900 iframe)
- Tablet (768×1024)
- Mobile (375×812, with phone bezel overlay for realism)
- Zoom controls

### 3.5 How it renders draft data

- Preview mounts the **same components** as the live learner player (`/learner/course/[id]/learn`) but passes an in-memory draft snapshot instead of fetching from API
- Draft is held in a typed store (Zustand slice) — preview consumes the store directly
- Media assets fetched via short-lived signed URLs from the draft storage bucket (not the live bucket)
- Comments/progress are stubbed out (empty state)

### 3.6 Isolation from live data

- Draft has its own storage table (`course_drafts`) keyed by course UUID + version
- Live published record lives in `courses` table (keyed by same UUID, version-locked)
- Preview NEVER writes to `courses`
- Media draft goes to `drafts/` prefix in object storage; publish moves to `courses/` via a server-side copy
- Analytics events from preview are tagged `preview=true` and excluded from learner analytics

### 3.7 Preview as publish gate

On Stage 5 (Preview & QA):
- Creator must click **"I previewed this course"** checkbox (records acknowledgment)
- Or automatically detect they scrolled through all lessons in preview (soft signal)
- Either satisfies the P0 "has previewed" gate in the checklist

---

## 4. Publishing Flow

### 4.1 States

| State | Meaning | Who can see | Editable |
|---|---|---|---|
| **Draft** | Being created | Creator only | Fully |
| **In review** (optional) | Awaiting admin approval | Creator + reviewers | No (frozen) |
| **Scheduled** | Set to go live at future time | Creator | Limited (can reschedule) |
| **Published** | Live | Learners + creator | Via versioned edit |
| **Unlisted** | Live but not in catalog | Direct-link learners only | Yes |
| **Archived** | Retired, no new enrollments | Creator | No |

### 4.2 Publish button behaviour

- **Enabled only** when all P0 checklist items pass
- Shows tooltip listing failures when hover-disabled
- Primary action: `Publish Now`
- Secondary: `Schedule…` → date-time picker
- Tertiary: `Save as Draft` (always available from top bar)

### 4.3 Confirmation step

Modal before publish:
- Summary: title, # modules, # lessons, duration, access type, audience size
- Warning if P1 items unchecked ("You can still publish, but your learners won't see a cover image")
- Checkbox: "I've previewed this course and it's ready"
- Final `Publish` button

### 4.4 Post-publish

- Confetti toast
- Redirect to course detail with a "Just published" banner for 10 s
- Actions: Share link · Assign learners · View analytics · Edit (opens versioned edit flow)

---

## 5. UX / UI Improvements

### 5.1 Navigation

- **Sidebar stepper** (collapsible on desktop, drawer on mobile) showing the 6 stages with status dots: ●✓ done · ● current · ○ todo
- **Sticky top bar:** exit, course title inline edit, autosave indicator, Preview (primary outlined), Save Draft (ghost), Publish (primary filled but disabled until ready)
- **Breadcrumb:** `My Courses > Create > [Stage]`

### 5.2 Autosave

- Every field change → debounced save after 800 ms idle
- Indicator in top bar cycles: `Saving…` → `Saved 2s ago` → `Saved`
- Offline → `Changes queued locally`
- Network error → toast "Can't save right now, will retry"

### 5.3 Progress tracking

- Sidebar stepper shows % complete per stage (e.g., Setup 80% — "cover image missing")
- Top bar mini-bar: `████░░` 65% complete

### 5.4 Empty states (must-have)

| Screen | Empty state copy |
|---|---|
| Curriculum with no modules | "Your course is empty. Start with a module — e.g., 'Introduction'." [+ Add Module] [Use Template] |
| Lesson with no content | "What kind of lesson is this?" (icon grid: video / text / quiz / resource) |
| Preview before content | "Add content to see a preview" |
| Pricing before setup | Disabled with link back to Stage 1 |

### 5.5 Micro-interactions

- Drag handles become grabbable on hover
- Lesson row pulses green when saved
- Stage step ticks off with a small check animation
- Preview button has a subtle shimmer if there are unsaved changes
- Publish button has a confetti burst on click

### 5.6 Responsive

- ≥1024px: full sidebar + main + right panel (Content stage)
- 768–1023px: sidebar collapses to icon bar; right panel becomes drawer
- <768px: sidebar becomes bottom sheet stepper; single-column editor; preview becomes fullscreen takeover

### 5.7 Keyboard shortcuts

| Shortcut | Action |
|---|---|
| Cmd/Ctrl + S | Save Draft |
| Cmd/Ctrl + Shift + P | Preview |
| Cmd/Ctrl + Enter | Continue to next stage |
| Esc | Close preview / drawer |
| / (in editor) | Open block insert menu |

---

## 6. Feature Enhancements

| # | Feature | Priority | Detail |
|---|---|---|---|
| 1 | **Template gallery** | P1 | Blank, Onboarding, Skill Mastery, Cohort Bootcamp, Compliance, plus user-saved custom templates |
| 2 | **AI course outline** | P1 | Input: topic + audience + duration → AI generates modules + lesson titles + learning outcomes; user refines |
| 3 | **AI per-lesson assist** | P1 | Inline in editor: summarize, improve, generate quiz from this lesson, translate |
| 4 | **Drag-and-drop curriculum** | P0 | react-dnd or dnd-kit based, keyboard-accessible |
| 5 | **Media library** | P1 | Reusable asset library per org — upload once, reuse across courses |
| 6 | **Versioning** | P2 | Every publish snapshots a version; creator can roll back to any previous version |
| 7 | **Change log / diff** | P2 | See what changed between draft and last published |
| 8 | **Collaborators** | P2 | Add co-instructors with role (owner/editor/reviewer); presence cursors during editing |
| 9 | **Validation checklist** | P0 | Mandatory pre-publish gate (Stage 5) |
| 10 | **Import from other LMS** | P3 | SCORM package import, Notion page import, YouTube playlist import |
| 11 | **Lesson duration auto-calculation** | P2 | Video: from file metadata; Text: from word count; Quiz: from # questions |
| 12 | **Accessibility checker** | P2 | Alt-text missing, heading hierarchy broken, low-contrast flags |
| 13 | **Revenue preview** (paid mode) | P3 | If I enroll N learners at $X, I earn $Y |
| 14 | **SEO / social preview** | P3 | OG image, title, description editor |
| 15 | **Duplicate / clone course** | P1 | Quick start from an existing course |

---

## 7. Technical Architecture Plan

### 7.1 Frontend

- **Framework:** Next.js 16 (App Router), React 19, TypeScript strict
- **Styling:** Tailwind 4 + CSS variable design tokens (current system — keep)
- **State management:** **Zustand** for the course draft store (single source of truth), React Context for wizard navigation
- **Draft store shape:**
  ```
  CourseDraftStore
    ├── meta        : { id, title, description, category, level, language, thumbnailUrl, tags, outcomes, audience }
    ├── curriculum  : Module[] → Lesson[]
    ├── pricing     : { accessType, price, currency, schedule, prerequisites, certificate }
    ├── settings    : { autosaveEnabled, lastSavedAt, isDirty }
    └── actions     : { updateMeta, addModule, moveLesson, saveDraft, publish, … }
  ```
- **Component structure:**
  ```
  src/app/course/create/
    page.tsx                         (shell + routing)
    layout.tsx                       (sticky top bar + stepper sidebar)
    setup/page.tsx
    curriculum/page.tsx
    content/page.tsx
    content/[lessonId]/page.tsx
    pricing/page.tsx
    preview/page.tsx
    publish/page.tsx

  src/components/course-create/
    shell/
      TopBar.tsx
      SidebarStepper.tsx
      AutosaveIndicator.tsx
      ExitGuard.tsx                  (confirm if dirty)
    setup/
      SetupForm.tsx
      ThumbnailUploader.tsx
      OutcomesEditor.tsx
    curriculum/
      CurriculumTree.tsx             (dnd-kit)
      ModuleRow.tsx
      LessonRow.tsx
      AddModuleButton.tsx
      TemplatePickerModal.tsx
    content/
      LessonEditor.tsx               (dispatches by type)
      VideoLessonEditor.tsx
      TextLessonEditor.tsx
      QuizLessonEditor.tsx
      AssignmentLessonEditor.tsx
      ResourceLessonEditor.tsx
      LessonSettingsPanel.tsx
      AIAssistMenu.tsx
    pricing/
      AccessTypeCards.tsx
      CertificateToggle.tsx
      DripScheduleEditor.tsx
    preview/
      PreviewPanel.tsx
      ValidationChecklist.tsx
      DeviceToggle.tsx
      ViewModeToggle.tsx
    publish/
      PublishConfirmationModal.tsx
      SchedulePublishPicker.tsx
  ```
- **DnD:** `@dnd-kit/core` + `@dnd-kit/sortable` (keyboard accessible)
- **Rich text:** extend existing editor (Tiptap-style block editor)
- **Media upload:** direct-to-S3 with presigned URLs, resumable uploads for large video
- **Forms:** `react-hook-form` + `zod` for schema validation
- **Routing:** nested segments per stage so stages are deep-linkable (`/course/create/[courseId]/curriculum`)

### 7.2 Backend

- **API style:** RESTful + typed contracts (zod schemas shared between client and server)
- **Course draft lifecycle:**
  ```
  POST   /api/courses              → creates draft (status=draft, returns id)
  GET    /api/courses/:id/draft    → fetch draft
  PATCH  /api/courses/:id/draft    → partial update (autosave target)
  POST   /api/courses/:id/publish  → promotes draft to published (creates version)
  POST   /api/courses/:id/schedule → schedules publish
  GET    /api/courses/:id/validate → runs checklist server-side
  POST   /api/courses/:id/preview  → returns signed preview token (30-min TTL)
  ```
- **Validation:** same checklist logic runs client-side (instant) AND server-side on publish (trusted gate)

### 7.3 Data model (proposed)

```
courses
  id              uuid pk
  org_id          uuid
  creator_id      uuid
  status          enum('draft','in_review','scheduled','published','unlisted','archived')
  current_version int
  created_at, updated_at, published_at, scheduled_for

course_versions
  id              uuid pk
  course_id       uuid fk
  version         int
  snapshot        jsonb           -- full meta + curriculum at time of publish
  published_at    timestamptz

course_drafts
  course_id       uuid pk
  snapshot        jsonb           -- evolving draft state
  last_saved_at   timestamptz
  updated_by      uuid

modules
  id              uuid pk
  course_id       uuid fk
  order           int
  title, description

lessons
  id              uuid pk
  module_id       uuid fk
  order           int
  type            enum('video','text','quiz','assignment','resource','live')
  title, content  (content shape varies per type, stored as jsonb)
  duration_sec    int
  is_free_preview bool

course_pricing
  course_id       uuid pk
  access_type     enum
  price_cents     int
  currency        text
  certificate_enabled bool
  drip_schedule   jsonb
  prerequisites   uuid[]

course_collaborators
  course_id       uuid fk
  user_id         uuid fk
  role            enum('owner','editor','reviewer')
```

### 7.4 Draft vs Published state handling

- Draft lives entirely in `course_drafts.snapshot` (jsonb) — single row, denormalized, easy to update atomically
- Publish flow:
  1. Server validates snapshot (checklist)
  2. Normalizes snapshot into `modules` + `lessons` tables
  3. Writes a new row in `course_versions` with the full snapshot
  4. Updates `courses.status = 'published'` and `current_version++`
  5. Keeps `course_drafts.snapshot` as the editable working copy (for future edits)
- Future edit = copy published snapshot back to draft, user edits, re-publish → new version

### 7.5 Preview implementation

- Client-side preview reads **live from Zustand draft store** — no API call needed for unsaved changes
- Server-side "Preview link" (for sharing with a co-reviewer): POST `/api/courses/:id/preview` → signed JWT containing `course_id + version='draft'`; preview route `/preview/[token]` validates and renders the draft in read-only mode
- Preview renderer = SAME component tree used by the learner player, but takes props instead of fetching, allowing draft data injection

### 7.6 Autosave

- Zustand middleware `persist` with partial serialization (exclude UI state)
- On every mutation, debounce 800 ms, then `PATCH /api/courses/:id/draft` with the JSON patch diff
- Conflict resolution: `updated_at` wins; if server says stale, client shows "Someone else edited this — reload?"

### 7.7 Observability

- Every create/publish action emits a telemetry event (`course.draft.created`, `course.stage.entered`, `course.published`, etc.)
- Drop-off funnel metric: % users who reach each stage
- Time-per-stage metric
- Publish conversion: % who start Scratch → % who publish

---

## 8. Migration & Backwards Compatibility

- Existing `/course/create` wizard remains accessible until new flow is ready
- New flow is feature-flagged (`courseCreateV2`) behind a setting
- Existing AI mode flow (SourceType → Upload → Outline → Composer) is preserved as an alternate **entry point into the new Curriculum stage** (AI generates modules + lessons, drops into Stage 2 curriculum builder, user continues from there)
- Existing CourseComposer is refactored into the new `TextLessonEditor`
- Existing PublishScreen is replaced by the new Stage 6

---

## 9. Proposed Build Sequence

Recommended implementation order once approved:

1. **Sprint A — Shell & state** (1–2 days): top bar, sidebar stepper, Zustand store, autosave indicator, routing under `/course/create/[id]/[stage]`
2. **Sprint B — Stage 1 Setup** (1 day): setup form + thumbnail
3. **Sprint C — Stage 2 Curriculum** (2 days): drag-drop tree + add/remove modules & lessons + template picker
4. **Sprint D — Stage 3 Content** (2–3 days): lesson editor by type, reuse existing composer for text, add video/quiz/assignment editors
5. **Sprint E — Stage 4 Pricing** (1 day): access type cards + conditional panels + drip scheduler reuse
6. **Sprint F — Preview system** (2 days): preview panel, device toggle, view-mode toggle, checklist validator
7. **Sprint G — Stage 6 Publish** (1 day): confirmation modal, schedule picker, state transitions
8. **Sprint H — AI outline + template gallery** (1–2 days): P1 polish
9. **Sprint I — QA, validation, deploy** (1 day)

Total: ~12–15 sprint-days of focused work, shippable in phases.

---

## 10. Success Criteria

The redesign is successful when:

- A new creator can go from "Start from Scratch" → published course with content in <15 min
- Publish conversion (% who start scratch → publish) improves by ≥40%
- <5% of published courses have empty lessons or missing covers (checklist enforcement)
- Preview is used by ≥80% of creators before publishing
- Autosave prevents data loss in >99% of sessions
- Net Promoter Score for the create flow improves significantly

---

## 11. Open Questions (for approval)

Before coding, please confirm:

1. Keep the existing AI mode as an alternate entry (recommended) or replace entirely?
2. Should "Publish" require admin approval in some orgs (review queue)? If yes, when?
3. Payments — is this in scope now or deferred? (Affects Pricing stage)
4. Media library — per-user, per-org, or both?
5. Collaborators — in v1 or phase 2?
6. Cohort mode for courses — or only at learning-path level (current behavior)?
7. Versioning & rollback — v1 or phase 2?

---

**END OF PLAN — awaiting "Proceed with implementation" before writing any code.**
