# Trenning — User Screen Flow

> **Document type:** Screen flow specification
> **Scope:** End-to-end learner journey across all shipped and planned screens
> **Companion doc:** `LEARNER_SCREEN_SYSTEM_DESIGN.md` (persona, detailed screen specs)
> **Last updated:** 2026-04-08

This document maps **how a user moves between screens** — the paths, triggers, entry points, and fallbacks that connect the 40 screens of the Trenning LMS into a coherent journey.

---

## Table of Contents

1. [Flow Legend](#1-flow-legend)
2. [Master Flow (Bird's Eye)](#2-master-flow-birds-eye)
3. [Flow A — First-Time User (Onboarding → First Lesson)](#3-flow-a--first-time-user)
4. [Flow B — Returning User (Daily Habit Loop)](#4-flow-b--returning-user)
5. [Flow C — Discovery & Enrollment](#5-flow-c--discovery--enrollment)
6. [Flow D — Learning Session (Lesson → Quiz → Next)](#6-flow-d--learning-session)
7. [Flow E — Learning Path Journey](#7-flow-e--learning-path-journey)
8. [Flow F — Assessment & Feedback](#8-flow-f--assessment--feedback)
9. [Flow G — Certification & Sharing](#9-flow-g--certification--sharing)
10. [Flow H — AI Assistant (Cross-Cutting)](#10-flow-h--ai-assistant)
11. [Flow I — Progress & Analytics](#11-flow-i--progress--analytics)
12. [Flow J — Profile & Settings](#12-flow-j--profile--settings)
13. [Entry Points Matrix](#13-entry-points-matrix)
14. [Cross-Screen Navigation Rules](#14-cross-screen-navigation-rules)
15. [Error & Empty-State Flows](#15-error--empty-state-flows)
16. [State Persistence & Resume Logic](#16-state-persistence--resume-logic)

---

## 1. Flow Legend

| Symbol | Meaning |
|---|---|
| `→` | Direct navigation (click, CTA) |
| `⇢` | Conditional navigation (based on state) |
| `↻` | Loops back (retake, retry) |
| `⤴` | Modal / drawer overlay (does not change route) |
| `⇥` | Tab switch within a screen |
| `✱` | Entry point (user lands here from outside) |
| `◆` | Branching decision |
| `★` | Signature / high-value moment |
| **Bold** | Primary CTA path (the default, recommended journey) |
| _italic_ | Secondary path |

---

## 2. Master Flow (Bird's Eye)

```
                              ✱ Sign-up / Sign-in
                                      │
                                      ▼
                            ┌─────────────────┐
                            │   ONBOARDING    │  (6 screens)
                            │  Welcome → Goal │
                            └────────┬────────┘
                                     │
                                     ▼ First path auto-enrolled
                      ┌──────────────────────────────┐
                      │       LEARNER HOME  ★        │  ← Daily entry
                      └──────┬──────┬──────┬─────────┘
                             │      │      │
                ┌────────────┘      │      └────────────┐
                ▼                   ▼                   ▼
          Continue Learning    Browse Catalog    Quick AI Ask
                │                   │                   │
                ▼                   ▼                   ▼
         Lesson Player ★     Catalog / Search     AI Tutor ★
                │                   │                   │
                ▼                   ▼                   │
              Quiz              Path Detail             │
                │                   │                   │
                ▼                   ▼                   │
         Quiz Result           Path Map ★               │
                │                   │                   │
                └──────┬────────────┘                   │
                       ▼                                │
                 Path Progress ──────────────────┐      │
                       │                         │      │
                       ▼                         ▼      ▼
                Path Complete ★           Progress & Analytics
                       │
                       ▼
                 Certificate ★
                       │
                       ▼
                  Share / LinkedIn
                       │
                       ▼
                "What's next?" → Recommended Path → loop
```

---

## 3. Flow A — First-Time User (Onboarding → First Lesson)

**Goal:** Get a brand-new teacher from sign-up to their first lesson in under 5 minutes.

```
✱ Landing page
       │
       ▼
  Sign up (email / SSO)
       │
       ▼
  Welcome Splash                       "Welcome, teacher"
       │
       ▼ Continue
  Profile Setup                        Name, school, subject, grades
       │
       ▼ Continue (or Skip)
  Skill Diagnostic                     6–10 questions
       │
       ▼ Submit
  Goal Selection                       ◆ Primary + 2 secondary goals
       │
       ▼ Continue
  Recommended Starting Path  ★         "Why this was chosen for you"
       │
       ├─ → See alternatives       (optional)
       ├─ → Customize              (optional)
       ▼ Enroll & Continue
  Cadence Preferences                  When/how much per session
       │
       ▼ Finish
  Learner Home (empty-state variant)
       │
       ▼ Auto-trigger onboarding tour
  Guided tour highlights:
      • Continue Learning card
      • AI Tutor button
      • Sidebar nav
       │
       ▼ Click "Start learning"
  Lesson Player ★                      First lesson auto-queued
       │
       ▼ Complete 1st lesson
  Toast: "Great start! You earned your First Steps badge 🎉"
       │
       ▼
  Learner Home (now active state)
```

**Drop-off mitigations:**
- Skippable diagnostic (but recommended)
- Goal selection never blocks — defaults to "General upskilling"
- First lesson auto-starts so the user never has to hunt for it
- Celebration at first-lesson-complete creates commitment

---

## 4. Flow B — Returning User (Daily Habit Loop)

**Goal:** 30–45 min daily session, zero-friction resume.

```
✱ Learner Home (daily entry point)
       │
       ├─ Streak widget            (emotional hook)
       ├─ "Today's Goal" card      (concrete next action)
       ├─ Continue Learning hero   ← Primary path
       ├─ Upcoming (mentor, live)  (scheduled items)
       ├─ Recommended carousel     (discovery)
       └─ Recent badges            (reinforcement)
       │
       ▼ Click "Continue Learning"
  Lesson Player (resumes at last timestamp)
       │
       ├─ Take notes (right rail)
       ├─ Ask AI (⤴ drawer)
       ├─ Download resource
       ▼ Mark complete
  Next lesson auto-queued  ⇢  If module done → Quiz intro
                                If path milestone → Celebration modal ⤴
       │
       ▼
  Continue until session goal met
       │
       ▼ Close tab / walk away
  Learner Home updates:
      • Streak +1
      • Time-of-day chart updated
      • "Today's Goal" marked done ✓
```

**Resumability hooks:**
- Every lesson saves playback timestamp
- Every note auto-saves
- Browser close mid-lesson → next session resumes exact moment
- Push notification at user's preferred time → deep-link back to lesson

---

## 5. Flow C — Discovery & Enrollment

**Goal:** User wants to find and start something new.

```
Learner Home
       │
       ▼ Click "Browse Catalog" or sidebar → Learning Paths
  Path Catalog
       │
       ├─ Search bar          → Search Results
       ├─ Category pills      → filtered catalog
       ├─ Tabs (All/Enrolled/Featured/Drafts) → filtered catalog
       └─ AI Recommendations row (top)
       │
       ▼ Click a path card
  Path Detail  ★
       │
       ├⇥ Curriculum tab     (default) — module timeline with unlock states
       ├⇥ Overview tab       — outcomes, prereqs, cohort info
       └⇥ Reviews tab        — ratings, testimonials
       │
       ├─ → View Path Map  ★           (visual roadmap)
       ├─ → Bookmark
       ├─ → Share
       │
       ▼ Click "Enroll Now"
  Enrollment confirmation toast
       │
       ▼
  Path Detail (now in "Enrolled" state, progress widget appears)
       │
       ▼ Click "Start Learning" / first module
  Lesson Player
```

**Alternate discovery path — semantic search:**

```
Learner Home
  → Global search bar (top nav)
  → type query (e.g., "how to differentiate AI lessons")
  → Search Results page
  → AI Answer Card at top ("Based on your search, we recommend…")
  → Click top result → Path Detail
```

---

## 6. Flow D — Learning Session (Lesson → Quiz → Next)

**Goal:** Complete a module cleanly and move to the next.

```
Lesson Player (video)
       │
       ├─ Play / Pause / Seek / Speed / Captions
       ├⇥ Notes tab           (auto-save, pinned to timestamp)
       ├⇥ Resources tab       (download PDFs, templates)
       ├⇥ Discussion tab      (threaded comments)
       ├⇥ Transcript tab      (searchable, click to jump)
       └─ AI Assistant ⤴      (slide-in drawer)
       │
       ▼ Video ends
  Lesson Player shows "Mark complete" CTA
       │
       ▼ Mark complete
  ◆ Is this the last lesson in the module?
       │
       ├─ NO  → Next lesson auto-loads (same player)
       │
       └─ YES → ◆ Does the module have a quiz?
                  │
                  ├─ NO  → Next module auto-unlocked → Path Detail refresh
                  │
                  └─ YES → Pre-Quiz Intro screen
                             │
                             ▼ Start
                           Active Quiz
                             │
                             ▼ Submit
                           Quiz Result ★
                             │
                             ├─ ◆ Passed?
                             │    │
                             │    ├─ YES → Next module unlocked
                             │    │         │
                             │    │         ▼
                             │    │      Path Detail (progress bar advances)
                             │    │         │
                             │    │         ▼ Click next module
                             │    │      Lesson Player (loop)
                             │    │
                             │    └─ NO  → ↻ Retake option
                             │              │
                             │              ├─ → Retake quiz
                             │              ├─ → Ask AI to explain
                             │              └─ → Review weak areas
```

---

## 7. Flow E — Learning Path Journey

**Goal:** Complete a multi-week structured path.

```
Path Detail
       │
       ▼ "View Path Map"
  Path Map ★
       │
       │  Vertical timeline of modules
       │  • Completed (green)
       │  • Current ("YOU ARE HERE" pulse)
       │  • Locked (grey lock)
       │  • Milestones (gradient hero nodes)
       │
       ▼ Click any unlocked module
  Module Drawer ⤴              (slides from right)
       │
       ├─ → Start Module        → Lesson Player / Quiz / Assignment
       ├─ → Review (if done)    → Read-only playback
       └─ → Close
       │
       ▼ Complete module
  Path Map refreshes
       │
       ▼ Completion pattern:
       │
       ├─ Module 1–3 (foundation)
       │     │
       │     ▼
       │  Milestone: "Foundation Achieved" ★
       │     │
       │     ▼ Badge awarded, streak updated
       │
       ├─ Module 4–6 (intermediate)
       │     │
       │     ▼
       │  Milestone: "Intermediate Reached" ★
       │
       └─ Module 7–8 (mastery)
             │
             ▼
          Final project submission
             │
             ▼
          Path 100% complete
             │
             ▼
          Completion Celebration Modal ⤴ (confetti, "You did it!")
             │
             ▼
          Certificate auto-generated
             │
             ▼
          → Flow G
```

---

## 8. Flow F — Assessment & Feedback

**Types:**

### F1 — MCQ / Objective Quiz

```
Pre-Quiz Intro (rules, # questions, passing score)
       │
       ▼ Start
  Active Quiz
       │
       ├─ Question 1 → Answer → Continue
       ├─ Question 2 → Flag for review → Continue
       ├─ ...
       └─ Jump menu (top right)
       │
       ▼ Submit
  Quiz Result
       │
       ├─ Score gauge + pass/fail badge
       ├─ Question-by-question review
       ├─ Skill breakdown chart
       ├─ → Retake (if failed)
       ├─ → Ask AI to explain
       └─ → Continue path (if passed)
```

### F2 — Subjective / Assignment

```
Assignment Lesson
       │
       ├─ Prompt + rubric panel
       ├─ Rich text editor / file upload
       ├─ Auto-save drafts
       │
       ▼ Submit
  Assignment waiting state
       │
       ▼ (async, 24–48h later)
  Notification → Click
       │
       ▼
  Submission Review
       │
       ├─ Your submission (read-only)
       ├─ Reviewer comments (inline)
       ├─ AI feedback (clearly labeled)
       ├─ Rubric score
       │
       ▼ ◆ Revision requested?
       │
       ├─ YES → ↻ Resubmit → Assignment Lesson
       │
       └─ NO  → Module complete → Next module
```

---

## 9. Flow G — Certification & Sharing

**Goal:** Turn completion into a shareable proof.

```
Path 100% Complete
       │
       ▼
  Completion Celebration Modal ⤴
       │
       ├─ Confetti animation
       ├─ "You earned the X certificate"
       ├─ → View Certificate
       └─ → Skip (view later)
       │
       ▼
  Certificate Preview Modal
       │
       ├─ Full HTML certificate render
       ├─ → Download PDF
       ├─ → Share to LinkedIn     ⇢ opens OAuth popup
       ├─ → Copy verify link
       ├─ → Email to principal
       └─ → Close
       │
       ▼ Close
  Certificates Page (new certificate appears in grid)
       │
       ▼ "What's next?" recommendation card
  → Recommended Next Path → loop back to Flow C
```

**Verification flow (external):**

```
✱ Third party clicks verify link (public URL)
       │
       ▼
  Public Certificate Page (no login required)
       │
       ├─ Certificate render
       ├─ Credential ID
       ├─ Issue date, hours, holder name
       ├─ ✓ Verified badge
       └─ "Issued by Trenning Academy"
```

---

## 10. Flow H — AI Assistant (Cross-Cutting)

**Triggers:** Available from every screen via floating bubble or /assistant.

```
Any Screen
       │
       ▼ Click AI bubble (⤴ slide-in) or sidebar → AI Tutor (full page)
  AI Tutor Chat
       │
       ├─ Empty state? → Quick actions + suggested prompts
       ├─ Existing conversation? → Resume
       │
       ▼ Type or click a suggestion
  Thinking indicator (1–2s)
       │
       ▼
  Assistant response
       │
       ├─ Formatted markdown
       ├─ Citations → click → opens source lesson
       ├─ → Copy response
       ├─ → Thumbs up/down
       ├─ → Regenerate
       ├─ → Save to notes
       │
       ▼ Follow-up question
  ↻ (loop)
       │
       ▼ Close drawer / switch tab
  Return to origin screen (context preserved for next visit)
```

**Context awareness:**
- Opened from a lesson → assistant knows "User is watching Lesson X"
- Opened from a quiz result → assistant offers to explain wrong answers
- Opened standalone → generic tutor mode

**Quick actions shown:**
1. Explain like I'm new
2. Summarize this lesson
3. Quiz me
4. Real classroom example
5. Translate to [language]
6. Make a flashcard set

---

## 11. Flow I — Progress & Analytics

**Goal:** Self-reflection and motivation.

```
Learner Home (stats widgets)
       │
       ▼ Click "View Progress" or sidebar → My Progress
  Progress Overview  ★
       │
       ├─ 4 stat tiles (hours, modules, streak, quiz avg)
       ├─ Learning Rhythm heatmap (12 weeks)
       ├─ Skill Radar (6 dimensions)
       ├─ Weak/Strong skills panels
       ├─ Time-of-day histogram
       ├─ Quiz trend line chart
       └─ Per-path progress cards
       │
       ▼ Click weak skill → "Strengthen"
  Recommendations filtered by that skill
       │
       ▼ Click per-path card → Path Detail
  (loop back to Flow E)

  Alternate:
       │
       ▼ Click "Mentor others" (on strong skill)
  Mentor Onboarding (opt-in to mentor cohort)
```

---

## 12. Flow J — Profile & Settings

**Goal:** Manage identity, preferences, integrations.

```
Sidebar → Profile avatar
       │
       ▼
  Public Profile (your view)
       │
       ├─ Avatar, name, school, subject
       ├─ Certificates earned
       ├─ Badges
       ├─ Paths in progress
       ├─ → Edit profile
       └─ → View as public (preview)
       │
       ▼ Edit
  Settings — Account tab
       │
       ├⇥ Account     — Name, email, password, 2FA
       ├⇥ Learning    — Daily goal, session length, AI level
       ├⇥ Notifications — Channels × event types toggle matrix
       ├⇥ History     — Timeline export (CSV/PDF)
       └⇥ Integrations — Calendar, LinkedIn, SSO
       │
       ▼ Save
  Toast confirmation → return to Profile
```

---

## 13. Entry Points Matrix

| Entry point | Default destination | Notes |
|---|---|---|
| `trainexl.scoreexl.ai/` | Learner Home | Default for authenticated user |
| Deep link from email reminder | Lesson Player (resume) | Bypasses Home, goes straight to content |
| Push notification "daily quest" | Today's goal lesson | Mobile primary |
| Shared certificate URL | Public Certificate Page | No auth required |
| Shared path URL | Path Detail (public view) | Preview before sign-up |
| Search engine result | Course Detail or Path Detail | SEO-friendly routes |
| Admin-assigned training | Assigned Path | Auto-enrolled, notification fires |
| Mentor session invite | Live Session Room | Calendar integration |
| LinkedIn "Add to profile" flow | Public Certificate Page | Social proof |

---

## 14. Cross-Screen Navigation Rules

### Global elements (present on every screen)

- **Sidebar nav** (desktop) / **Bottom tab bar** (mobile):
  `Home · Search · Content · Learning Paths · AI Tutor · Documents · Mentors · Peer Review · My Progress · Certificates · Reports`
- **Top bar:** Global search, notifications bell, AI quick-launch, profile menu
- **Floating AI bubble:** Bottom-right on every content screen except Quiz (anti-cheat)

### Breadcrumb rules

- Learning Path > Path Detail > Path Map
- Learning Path > Path Detail > Module Drawer → Lesson Player
- Learner Home > Lesson Player (single-hop, "Continue Learning")
- Certificates > Certificate Detail (modal overlay, doesn't change route)

### Back button behavior

| From | Back goes to |
|---|---|
| Lesson Player | Path Detail (or Home if opened from Continue) |
| Quiz Result | Path Detail |
| Path Map | Path Detail |
| Certificate Detail modal | Certificates page |
| AI Tutor full page | Previous screen |
| AI Tutor drawer | Close drawer (stay on origin) |

### Anti-patterns (never happens)

- Lesson Player does not navigate to Catalog directly — user must close first
- Quiz is focused mode — no sidebar, no AI bubble, no notifications
- Certificate PDF download does not leave the Certificates page

---

## 15. Error & Empty-State Flows

### Empty states

| Screen | Empty condition | Copy + CTA |
|---|---|---|
| Learner Home | No enrollments | "Find your first path" → Catalog |
| My Paths | Not enrolled in anything | "Explore Learning Paths" → Catalog |
| Certificates | No certificates earned | "Complete a path to earn your first" → My Paths |
| Progress | No activity yet | "Start learning to see your stats" → Home |
| AI Tutor | No conversations | Quick actions + suggested prompts |
| Search Results | Zero results | "Try different keywords" + AI suggestion chips |
| Path Catalog (filter) | Zero matches | "Clear filters" + "Try removing category" |

### Error states

| Error | Screen | Recovery |
|---|---|---|
| Lesson video fails to load | Lesson Player | Retry button + "Report issue" |
| Quiz submission fails (network) | Active Quiz | Auto-retry 3x, then "Save offline and sync later" |
| AI Assistant timeout | AI Tutor | "Try again" button, fallback message |
| Path not found (404) | Path Detail | Redirect to Path Catalog with toast |
| Unauthorized (403) | Any gated screen | Redirect to sign-in with return URL |

---

## 16. State Persistence & Resume Logic

### Per-user persistent state

| State | Where stored | Restored on |
|---|---|---|
| Current enrollment progress | DB | Every Path Detail and Lesson Player load |
| Lesson video timestamp | DB + localStorage backup | Lesson Player mount |
| Note drafts | DB (auto-save every 5s) | Notes panel open |
| Quiz in-progress answers | DB + sessionStorage | Quiz resume modal if detected |
| AI conversation | DB (per-conversation) | Chat sidebar |
| Filter/search state | URL query params | Page reload |
| Theme preference | localStorage | App bootstrap |
| Sidebar collapsed state | localStorage | App bootstrap |

### Resume patterns

```
✱ User opens app
       │
       ▼ Learner Home loads
       │
       ▼ "Continue Learning" hero shows last active lesson
       │
       ▼ Click resume
       │
       ▼ Lesson Player mounts
       │
       ▼ Reads last timestamp from DB
       │
       ▼ Video seeks to timestamp - 5s (rewind slightly for context)
       │
       ▼ Auto-plays (if session preference says so)
       │
       ▼ User keeps learning
```

### Cross-device sync

- Progress syncs within ~2s across devices via WebSocket
- Lesson timestamp syncs on pause/complete
- Notes sync on save
- Quizzes are locked to a single device per attempt (prevents double-submission)

---

## Appendix — Route ↔ Screen Map

| Route | Screen | Status |
|---|---|---|
| `/` | Learner Home | ✅ Live |
| `/onboarding` | Onboarding (admin/creator) | ✅ Live |
| `/learning-path` | Path Catalog | ✅ Live |
| `/learning-path/[id]` | Path Detail | ✅ Live |
| `/learning-path/[id]/map` | Path Map | ✅ Live |
| `/learning-path/create` | Path Create Wizard | ✅ Live |
| `/my-paths` | My Paths Dashboard | ✅ Live |
| `/content` | Content Catalog | ✅ Live |
| `/content/[id]` | Course Detail | ✅ Live |
| `/course/create` | Course Create | ✅ Live |
| `/learner` | Learner Home | ✅ Live |
| `/learner/course/[id]/learn` | Lesson Player | ✅ Live |
| `/learner/course/[id]/complete` | Course Completion | ✅ Live |
| `/learner/quiz/[id]` | Pre-Quiz Intro | ✅ Live |
| `/learner/quiz/[id]/result` | Quiz Result | ✅ Live |
| `/learner/quiz/[id]/review` | Quiz Review | ✅ Live |
| `/progress` | Progress & Analytics | ✅ Live |
| `/certificates` | Certificates & Badges | ✅ Live |
| `/assistant` | AI Tutor Chat | ✅ Live |
| `/documents` | Documents Workspace | ✅ Live |
| `/mentors` | Mentor Catalog | ✅ Live |
| `/mentors/[id]` | Mentor Detail | ✅ Live |
| `/my-mentors` | My Mentors | ✅ Live |
| `/peer-review` | Peer Review Sessions | ✅ Live |
| `/peer-review/create` | Create Peer Review | ✅ Live |
| `/profile` | Profile | ✅ Live |
| `/settings` | Settings | ✅ Live |
| `/reports` | Reports Dashboard | ✅ Live |
| `/search` | Global Search | ✅ Live |
| `/projects` | Projects | ✅ Live |

**Screens planned but not yet built:**

| Route | Screen | Priority |
|---|---|---|
| `/onboarding/learner` | Teacher learner onboarding flow | P0 |
| `/onboarding/diagnostic` | Skill diagnostic | P0 |
| `/onboarding/goals` | Goal selection | P0 |
| `/notifications` | Notifications center | P1 |
| `/profile/[username]` | Public profile | P1 |
| `/learner/assignment/[id]` | Subjective assignment | P1 |
| `/live/[sessionId]` | Live cohort session | P2 |
| `/cohorts/[id]` | Cohort hub | P2 |

---

*End of User Screen Flow — use alongside `LEARNER_SCREEN_SYSTEM_DESIGN.md` for full context.*
