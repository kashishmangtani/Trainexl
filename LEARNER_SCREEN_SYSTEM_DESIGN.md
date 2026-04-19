# Trenning — Learner Screen System Design

> **Document type:** Product design specification
> **Author:** Senior Product Designer / UX Architect
> **Date:** 2026-04-07
> **Audience:** Engineering, Design, Product
> **Status:** Design specification — implementation-ready
> **Primary persona:** Teachers undergoing professional training (teacher-as-learner)

---

## Table of Contents

1. [User Persona](#1-user-persona)
2. [User Journey](#2-user-journey)
3. [Screen Breakdown](#3-screen-breakdown)
4. [UX System](#4-ux-system)
5. [Gap Analysis](#5-gap-analysis)
6. [Learning Path Design](#6-learning-path-design)
7. [Advanced Enhancements](#7-advanced-enhancements)
8. [System Requirements](#8-system-requirements)

---

## 1. User Persona

### 1.1 Primary Persona — "Maya, the Upskilling Teacher"

| Attribute | Detail |
|---|---|
| **Name** | Maya Kapoor |
| **Age** | 34 |
| **Role** | High-school Math teacher, 9 years' experience |
| **Tech comfort** | Moderate — uses Google Classroom, WhatsApp, Canva. Skeptical of overly technical tools |
| **Devices** | Laptop (primary), phone (commute, evenings), occasionally tablet |
| **Time available** | 30–45 min/day on weekdays, 1–2h on weekends |
| **Motivation** | District mandate + personal desire to integrate AI tools into her classroom |
| **Frustration** | Generic corporate-style training that ignores classroom realities |

### 1.2 Goals

| Tier | Goal | Why |
|---|---|---|
| **Career** | Get certified in "AI in Education" to unlock the Department-Head track | Promotion + salary band |
| **Professional** | Master 3–5 new pedagogical tools she can use in class on Monday | Immediate classroom impact |
| **Personal** | Stay current — feel competent and confident with new tech | Identity, peer respect |
| **Compliance** | Complete state-mandated annual safeguarding & data-privacy training | Required for license renewal |

### 1.3 Pain Points

1. **Cognitive load mismatch** — most LMS content is built for corporate L&D, not for teachers who already think like learners
2. **Fragmented learning** — has to jump between videos, PDFs, Slack groups, and email reminders
3. **No proof of mastery** — completes courses but has nothing tangible to show parents, principals, or her CV
4. **Time scarcity** — can't watch a 45-minute lecture in one sitting; needs micro-resumable units
5. **Loneliness** — learns best from peers but rarely meets other upskilling teachers
6. **Practical gap** — courses teach theory but don't show how to apply it Monday morning in a real classroom

### 1.4 Behaviour & Mental Model

- **Skim-first reader** — scans titles and outcomes before committing
- **Outcome-oriented** — "Will this make me a better teacher next week?" is the test
- **Resumable mindset** — opens, leaves, comes back; needs zero-friction re-entry
- **Validation-seeking** — wants visible progress, badges, and shareable proof
- **Social** — values peer reviews, mentor opinions, and cohort discussion
- **Skeptical of AI** — open but wants human-in-the-loop, not pure automation

### 1.5 How a Teacher Learns Differently (from a corporate employee)

| Dimension | Corporate L&D | Teacher-Learner |
|---|---|---|
| **Application context** | Internal workflow / compliance | Live classroom with students |
| **Reflection style** | Individual quiz | Lesson plan, peer share, classroom trial |
| **Validation** | Manager sign-off | Certificate + portfolio + peer endorsement |
| **Cadence** | 9-to-5 sessions | Evenings, weekends, summer holidays |
| **Format preference** | Slide decks + quizzes | Video demonstrations + downloadable templates + ready-to-use lesson plans |
| **Authority signal** | Brand of vendor | Credentials of instructor (PhD, years teaching) |
| **Failure tolerance** | Low (visible to manager) | Higher in private mode, low in public cohorts |

### 1.6 Secondary Personas (lighter weight)

- **The Department Head** — uses analytics to track team certifications and assign required compliance paths
- **The Mentor Teacher** — a senior educator who runs office hours, reviews submissions, leads cohorts
- **The New Teacher** — fresh graduate in their first 2 years; needs heavier scaffolding and onboarding

---

## 2. User Journey

### 2.1 Macro Journey (first 90 days)

```
Day 0          Day 1–7        Day 8–30          Day 31–60         Day 61–90
─────          ───────        ────────          ────────          ────────
Discover  →   Onboard    →   First Path    →   Cohort Path   →   Certification
& Sign-up     & Goal-set     (self-paced)      (with peers)      & Sharing
```

### 2.2 Detailed Journey Stages

| # | Stage | User Goal | Trenning Surface | Emotional State | Risk of Drop-off |
|---|---|---|---|---|---|
| 1 | **Awareness** | "Is this for me?" | Marketing site / school district email | Curious, cautious | High |
| 2 | **Onboarding** | "Show me you understand me" | Welcome flow, profile setup, skill diagnostic | Hopeful, slightly impatient | High |
| 3 | **Goal-setting** | "What should I learn first?" | Goal selector, AI-suggested paths | Motivated | Medium |
| 4 | **Discovery** | "What's available?" | Catalog, search, recommendations | Exploratory | Medium |
| 5 | **Decision** | "Is this course/path worth my time?" | Detail page, syllabus, reviews, instructor bio | Evaluating | High |
| 6 | **Enrollment** | "Lock me in" | Enroll button, calendar add, reminder setup | Committed | Low |
| 7 | **First learning session** | "Start strong" | Learning Player, intro module | Engaged but fragile | Highest |
| 8 | **Habit formation** | "Make this part of my week" | Daily streak, push notifications, micro-units | Building rhythm | High |
| 9 | **Practice & assessment** | "Did I really get it?" | Quizzes, assignments, applied projects | Tested | Medium |
| 10 | **Peer & mentor interaction** | "Validate me" | Cohort discussion, mentor sessions, peer review | Social | Low |
| 11 | **Mastery & reflection** | "I can apply this in my class" | Capstone project, portfolio, lesson plan | Confident | Low |
| 12 | **Certification** | "Prove it" | Certificate generation, LinkedIn share, principal email | Proud | — |
| 13 | **Continued learning** | "What's next?" | Recommended next path, alumni community | Loyal | Low |

### 2.3 Critical Moments of Truth

1. **First 30 seconds after sign-up** — onboarding must feel personal, not generic
2. **The "first lesson" moment** — must deliver value within 5 minutes of clicking Enroll
3. **The "I'm stuck" moment** — friction here causes silent churn; AI tutor + mentor must be one click away
4. **The "completion" moment** — must feel celebratory, not anti-climactic
5. **The "what's next" moment** — must feed the next path before the user leaves

---

## 3. Screen Breakdown

> Each screen is documented with: **Purpose**, **Key components**, **User actions**, **UI layout**, and where relevant, **States** and **Edge cases**.

---

### 3.1 Onboarding Screens

#### Screen 3.1.1 — Welcome Splash

- **Purpose:** First impression. Set tone (warm, teacher-respectful, not corporate).
- **Key components:** Brand mark, headline ("Welcome, teacher"), one-sentence value prop, animated illustration of a classroom + tools, single primary CTA "Get started", "I already have an account" link.
- **User actions:** Continue, Sign in.
- **UI layout:** Center-aligned, full-bleed background gradient, max-width 480px content card.
- **Edge cases:** Returning user → skip to dashboard; SSO user → skip welcome.

#### Screen 3.1.2 — Profile Setup

- **Purpose:** Capture identity essentials.
- **Key components:** Avatar uploader, full name, school/district, subject taught (multi-select), grade levels (chips), years teaching slider.
- **User actions:** Upload photo, fill fields, Continue, Skip for now.
- **UI layout:** Single column, max-width 560px, sticky bottom action bar with progress indicator (Step 1 of 4).
- **Validation:** Name required; everything else optional but encouraged.

#### Screen 3.1.3 — Skill Diagnostic

- **Purpose:** Calibrate baseline so AI can recommend the right starting level.
- **Key components:** 6–10 short questions (mix of self-assessment sliders and 2 quick MCQs), progress dots, "Why we ask" tooltip.
- **User actions:** Answer, Back, Continue, Skip diagnostic.
- **UI layout:** Single question per screen, large radio cards, micro-animation between questions.
- **Output:** Generates initial skill score per dimension (Pedagogy, Tech, AI literacy, Assessment design, Classroom management).

#### Screen 3.1.4 — Goal Selection

- **Purpose:** Translate intent into a recommended path.
- **Key components:** Goal cards ("Become AI-literate", "Earn district certification", "Improve assessment design", "Required compliance only", "Custom"), optional secondary goals.
- **User actions:** Select 1 primary + up to 2 secondary, Continue.
- **UI layout:** 2×3 card grid, large illustrations, hover preview of suggested paths.

#### Screen 3.1.5 — Recommended Starting Path

- **Purpose:** Show the AI's first proposal so the user feels seen.
- **Key components:** Hero card with the recommended Learning Path, why-it-was-chosen explanation (3 reasons tied to goals), modules preview, alternatives toggle.
- **User actions:** Enroll now, See alternatives, Customize.
- **UI layout:** Hero card top, "Why this?" explainer middle, alternatives carousel bottom.

#### Screen 3.1.6 — Notification & Cadence Preferences

- **Purpose:** Set learning rhythm before the user even starts.
- **Key components:** "When can you learn?" (weekday morning / evening / weekends), "How much per session?" (15/30/45/60 min), notification channels (email, push, none), reminder days.
- **User actions:** Set preferences, Finish onboarding.
- **UI layout:** 2-column form, time-pill selectors, channel toggles.

---

### 3.2 Dashboard (Main Home)

#### Screen 3.2.1 — Learner Home

- **Purpose:** "Where do I pick up?" — single-glance answer to what to do today.
- **Key components:**
  - Personalized greeting with streak count
  - **Continue Learning** card (top hero) — one path, one module, one CTA
  - **Today's Goal** widget (e.g., "Watch 1 lesson", "Complete the quiz")
  - **Active Paths** carousel (max 3)
  - **Recommended for you** strip (AI suggestions based on profile + behavior)
  - **Upcoming** (next mentor session, cohort live event, due assignment)
  - **Recent badges & milestones**
  - **AI Assistant** quick-launch chip
- **User actions:** Continue lesson, Open path, Browse, Open assistant, Mark goal done.
- **UI layout:**
  - Top: greeting + streak
  - Hero: Continue Learning (full-width)
  - Middle: 2-column (Today's Goal + Upcoming)
  - Below: Active Paths carousel
  - Below: Recommended carousel
  - Right rail (desktop only): Notifications, Quick AI, Achievements
- **States:** Empty (new user with no enrollments), Active (default), Completed (all paths done).

---

### 3.3 Course / Path Discovery

#### Screen 3.3.1 — Catalog Browse

- **Purpose:** Let users explore and filter all learning content.
- **Key components:**
  - Search bar (global, semantic)
  - Filter rail: subject, level (beginner/intermediate/advanced), duration, format (video/text/live), creator type (mentor/peer/official), language
  - Sort dropdown (Most popular / Newest / Highest rated / Shortest)
  - Content type tabs: All / Courses / Learning Paths / Live sessions / Microlearning / Wikis
  - Card grid (3-up desktop, 1-up mobile)
  - "AI suggested for you" banner row at top
- **User actions:** Search, filter, sort, hover-preview, click to detail.
- **UI layout:** Left filter rail (collapsible), main grid right.

#### Screen 3.3.2 — Search Results

- **Purpose:** Fast, ranked discovery.
- **Key components:** Result list grouped by type (Courses, Paths, Mentors, Resources), highlight matched terms, AI answer card on top ("Looking for X? We recommend Y").
- **User actions:** Click result, refine search, save search.
- **UI layout:** Single-column list, filters on the left.

#### Screen 3.3.3 — Recommendations Hub

- **Purpose:** Dedicated AI-driven discovery space.
- **Key components:** "Because you completed X" rows, "Trending in your district", "Mentor picks", "Skill gap fillers" (based on diagnostic).
- **User actions:** Browse, dismiss recommendation (improves model), Save for later.
- **UI layout:** Multi-row carousel page.

---

### 3.4 Course / Path Detail Page

#### Screen 3.4.1 — Course Detail

- **Purpose:** Decision-making moment. Convince the learner to enroll.
- **Key components:**
  - Hero: title, short description, cover image/gradient, instructor avatar + name, badges (level, language, duration, rating)
  - Primary CTA: Enroll / Continue (changes by state)
  - Tabs: Overview / Curriculum / Reviews / Instructor / FAQ
  - **Overview tab:** What you'll learn (bulleted outcomes), prerequisites, who this is for, certificate info
  - **Curriculum tab:** Expandable module list, lesson durations, locked icons, preview-able lessons (free)
  - **Reviews tab:** Rating distribution, written reviews with rating + date + reviewer chip
  - **Instructor tab:** Bio, credentials, other courses
  - **FAQ tab:** Common questions
  - Right rail: enrollment card (price/free, duration, certificate, share, save, gift)
- **User actions:** Enroll, preview lesson, save, share, read reviews, contact instructor.
- **UI layout:** Hero full-width, content + right rail (320px) below.
- **States:** Not enrolled, Enrolled (in progress), Completed, Locked (prereq missing).

#### Screen 3.4.2 — Learning Path Detail

- **Purpose:** Show the structured journey, not just one course.
- **Key components:** Same hero pattern, but Curriculum tab becomes a **timeline of modules with unlock conditions and module types** (course / quiz / assignment / mentor / project / milestone). See section 6 for full design.
- **Differentiation from course detail:** Shows multi-week structure, cohort schedule (if cohort-based), prerequisite path graph, completion certificate preview.

---

### 3.5 Learning Player (Core Screen)

#### Screen 3.5.1 — Video / Lesson Player

- **Purpose:** Deliver the actual learning content with zero friction.
- **Key components:**
  - **Header bar:** Course title, lesson title, exit-to-path button, progress %, AI-Assist button
  - **Main viewer (60% width):** Video player with custom controls (play/pause, seek, speed 0.5×–2×, captions, transcript toggle, theatre mode)
  - **Right rail (40% width):** Tabbed panel — Notes / Resources / Discussion / Transcript
  - **Notes tab:** Rich-text notes pinned to timestamps, auto-saved, downloadable
  - **Resources tab:** Downloadable PDFs, lesson slides, lesson plan templates, related links
  - **Discussion tab:** Threaded comments tied to the lesson, instructor pinned posts
  - **Transcript tab:** Searchable, click-to-jump
  - **Footer bar:** Previous lesson / Mark complete / Next lesson, mini-progress bar across the whole module
- **User actions:** Play, pause, take note, ask AI, download resource, post comment, mark complete, navigate.
- **UI layout:** Two-column (60/40), header sticky top, footer sticky bottom, full-screen mode hides rail.
- **States:** Loading, Playing, Paused, Ended, Offline-cached.
- **Edge cases:** Slow network → adaptive bitrate; lesson incomplete → resume on reload; rage-quit → AI nudges with "Stuck? Ask me."

#### Screen 3.5.2 — Reading / Article Lesson

- **Purpose:** Long-form text content (articles, case studies).
- **Key components:** Reader view, table of contents on left, highlights/notes panel right, reading time indicator, "Mark as read".
- **UI layout:** 3-column (TOC / Reader / Notes), with TOC and Notes collapsible.

#### Screen 3.5.3 — Interactive / Project Lesson

- **Purpose:** Hands-on practice (e.g., "Build a lesson plan using AI").
- **Key components:** Instructions panel, work area (embedded editor or upload zone), submission button, rubric viewer, sample submissions gallery.
- **UI layout:** Instructions left (40%), work area right (60%).

#### Screen 3.5.4 — Live Session Lesson

- **Purpose:** Cohort live class.
- **Key components:** Embedded video conference, live chat, raise-hand, polls, recording-replay link after.
- **UI layout:** Video center, chat right (320px), participants top-strip.

---

### 3.6 Assessment & Quiz Screens

#### Screen 3.6.1 — Pre-Quiz Intro

- **Purpose:** Set expectations.
- **Key components:** Quiz title, # questions, time limit, passing score, attempts allowed, retake policy, "Start" button.
- **User actions:** Start quiz, Cancel.
- **UI layout:** Centered card, friendly tone.

#### Screen 3.6.2 — Active Quiz Player

- **Purpose:** Distraction-free assessment.
- **Key components:**
  - Header: timer (countdown), question X of Y, points badge, "Quiz Nav" jump menu, Focus Mode toggle
  - Question body (supports MCQ, multi-select, image-options, fill-in-the-blank, drag-and-drop ordering, short answer)
  - Footer: Previous, Continue (Cmd+Enter shortcut hint), "I'm not sure" flag checkbox, "Report an issue" link
- **User actions:** Select answer, flag, navigate, submit.
- **UI layout:** Single question per screen, full-width.
- **Edge cases:** Tab-switch warning (anti-cheat optional), auto-save every selection, network drop graceful retry.

#### Screen 3.6.3 — Quiz Result

- **Purpose:** Instant feedback + next-action.
- **Key components:**
  - Score visualization (circular gauge), pass/fail badge, time taken
  - Question-by-question review (correct/incorrect, your answer, correct answer, explanation)
  - Skill breakdown chart (which dimensions you're strong/weak in)
  - CTAs: Retake / Continue path / View detailed report / Ask AI to explain
- **UI layout:** Score hero top, breakdown middle, question review accordion bottom.

#### Screen 3.6.4 — Subjective / Assignment Submission

- **Purpose:** Long-form work that requires human (or AI) review.
- **Key components:** Prompt, rubric panel, submission zone (text editor + file upload), draft auto-save, submit button, mentor reviewer assignment preview.
- **UI layout:** Prompt left, work area right.

#### Screen 3.6.5 — Submission Review

- **Purpose:** See feedback after submission.
- **Key components:** Original submission, reviewer comments inline, rubric score, AI-generated feedback (clearly labeled), revision request button.

---

### 3.7 Learning Path Screen (Critical — see Section 6 for deep dive)

#### Screen 3.7.1 — Path Catalog (Browse all paths)
#### Screen 3.7.2 — Path Detail (with curriculum, overview, reviews tabs)
#### Screen 3.7.3 — Path Map / Visual Roadmap
#### Screen 3.7.4 — My Paths Dashboard
#### Screen 3.7.5 — Module Unlock & Branching Visualization

> Full specifications in **Section 6 — Learning Path Design**.

---

### 3.8 Progress & Analytics Screen

#### Screen 3.8.1 — My Progress Overview

- **Purpose:** Personal data on learning effort and growth.
- **Key components:**
  - **Top stats row:** Total hours invested, modules completed, current streak, average quiz score
  - **Learning rhythm calendar:** GitHub-style heatmap of daily activity
  - **Skill mastery radar chart:** Score per dimension (Pedagogy, Tech, AI, Assessment, Classroom mgmt) with delta vs last month
  - **Weak areas card:** Top 3 weak dimensions with "Strengthen with…" recommendation
  - **Strength areas card:** Top 3 strong dimensions with "Mentor others" CTA
  - **Time-of-day chart:** When you learn most (insight for habit-building)
  - **Trend graph:** Quiz score over time, completion rate over time
- **User actions:** Export PDF, share with department head, drill into specific skill.
- **UI layout:** 4-stat row, then 2-column (heatmap + radar), then weak/strong cards, then trend graph.

#### Screen 3.8.2 — Per-Path Analytics

- **Purpose:** Drill down into a specific path's progress.
- **Key components:** Module-by-module status, time spent per module, drop-off points, predicted completion date, comparison to cohort average.

---

### 3.9 Certificates & Achievements

#### Screen 3.9.1 — My Certificates

- **Purpose:** Showcase earned credentials.
- **Key components:** Grid of certificate cards (cover, title, date issued, expiry if any, share/download buttons), filter by year/category, verification link (QR or unique URL).
- **User actions:** Download PDF, share to LinkedIn, copy verify link, print.
- **UI layout:** 3-up grid, stat row at top (total certificates, hours certified, skills validated).

#### Screen 3.9.2 — Certificate Detail / Preview

- **Purpose:** Full certificate view + share.
- **Key components:** Large certificate render (HTML, printable), credential metadata (issuing authority, date, valid until, holder name, hours), verification block, share buttons.
- **UI layout:** Centered certificate render, right rail with metadata.

#### Screen 3.9.3 — Badges & Achievements

- **Purpose:** Gamification surface.
- **Key components:**
  - Earned badges grid
  - Locked badges (greyed out, with "How to earn" tooltip)
  - Categories: Streak badges, Mastery badges, Community badges, Milestone badges
  - Total XP, current level, level progress bar
- **User actions:** Hover for detail, share badge, view earning criteria.
- **UI layout:** Top: XP/level, bottom: badge grid filtered by category tabs.

---

### 3.10 AI Assistant Screen

#### Screen 3.10.1 — AI Tutor Chat

- **Purpose:** Always-available learning companion.
- **Key components:**
  - Chat thread (messages, code/markdown rendering, citations to course material)
  - Input field with "ask anything" placeholder
  - Quick-action chips: "Summarize this lesson", "Explain like I'm new", "Quiz me", "Give me a real classroom example", "Translate to Hindi"
  - Context indicator: "Currently helping with [Lesson title]"
  - Conversation history sidebar
  - "Clear context" button
- **User actions:** Type, send, regenerate, copy, save to notes, switch context.
- **UI layout:** Conversation sidebar left (240px), chat thread center, context panel right (collapsible).
- **Where it appears:** Slide-in panel from any lesson; full-page route at /assistant.
- **Edge cases:** Hallucination → "Sources" link to original lesson; off-topic → polite redirect.

#### Screen 3.10.2 — AI Lesson Summarizer

- **Purpose:** Generate summaries, key points, flashcards from a lesson.
- **Key components:** Source picker (lesson/module/path), output type tabs (Summary / Key points / Flashcards / Practice questions), regenerate, save, export.

---

### 3.11 Profile & Settings

#### Screen 3.11.1 — Public Profile

- **Purpose:** What other learners and mentors see.
- **Key components:** Avatar, name, school, subject, bio, certificates earned, badges, paths in progress, public reviews, "Endorse this teacher" button.
- **User actions:** Edit (own profile), Endorse, Message, Follow.

#### Screen 3.11.2 — Account Settings

- **Purpose:** Personal info management.
- **Key components:** Name, email, password, 2FA, avatar, timezone, language.

#### Screen 3.11.3 — Learning Preferences

- **Purpose:** Tune the learning experience.
- **Key components:** Daily goal (min/day), preferred session length, content format priority (video/text/interactive), language, captions, AI assistant level (off / suggestions only / always-on).

#### Screen 3.11.4 — Notifications

- **Purpose:** Channel and frequency control.
- **Key components:** Granular toggle table — channels (email, push, in-app) × event types (new lesson, reminder, mentor reply, cohort message, achievement, weekly digest).

#### Screen 3.11.5 — Learning History

- **Purpose:** Audit trail of all activity.
- **Key components:** Timeline of completed/in-progress items, filterable by year, exportable as CSV/PDF for portfolio.

#### Screen 3.11.6 — Connected Apps

- **Purpose:** Integrations.
- **Key components:** Calendar sync (Google/Outlook), LinkedIn connect, Slack/Teams notifications, school SSO.

---

## 4. UX System

### 4.1 Navigation Structure

#### Desktop (≥1024px)

- **Persistent left sidebar (240px expanded / 56px collapsed):**
  - Logo + workspace switcher
  - Primary nav: Home, Search, Catalog, **Learning Paths**, **My Paths**, Documents, Mentors, Peer Review, Reports
  - Bottom: Create, AI Assistant, Messages, Settings, Profile avatar
- **Top bar (sticky, 56px):**
  - Breadcrumb / page title
  - Global search trigger
  - Notification bell (with unread count)
  - AI Assistant quick-launch
  - Profile menu
- **Right rail (contextual, 320px):** Appears on Home, Path Detail, Lesson Player. Holds notifications, recommendations, mentor sessions, achievements.

#### Tablet (768–1023px)

- Sidebar collapses to icon-only by default
- Right rail hides; content expands to full width
- Top bar stays
- Filters become drawer overlays

#### Mobile (<768px)

- Sidebar becomes a bottom tab bar (Home, Browse, **Paths**, AI, Profile)
- Top bar collapses to logo + bell + avatar
- Lesson Player goes full-screen with floating mini-controls
- Discovery filters are bottom-sheet drawers
- Quizzes use one-question-per-screen with large touch targets

### 4.2 Design Principles

1. **Calm by default** — generous whitespace, low chroma, content first
2. **Single primary action** — every screen has one obvious next step
3. **Action-oriented** — verbs over nouns (Continue Learning, Earn Certificate)
4. **Resumable** — every entry point answers "where do I pick up?"
5. **Teacher-respectful** — language and imagery treat the user as a professional, not a trainee
6. **Progressive disclosure** — advanced controls hidden until needed
7. **Feedback always** — every click has a visible response within 100 ms
8. **Mobile-aware** — 4 breakpoints: 1440 / 1024 / 768 / 375
9. **Accessibility** — WCAG 2.2 AA, keyboard-first, screen-reader landmarks, focus rings
10. **Dark-mode friendly** — single token system flips for theme

### 4.3 Reusable Component Library

#### Layout

- `PageHeader` — title, subtitle, actions
- `Section` — titled content block with optional CTA
- `Sidebar` / `RightRail` — fixed-position panels
- `Tabs` — pill or underline variants
- `EmptyState` — icon + headline + description + CTA
- `ErrorState` — recoverable error pattern

#### Cards

- `PathCard` — cover, title, progress, badges, footer
- `CourseCard` — cover, title, instructor, rating, duration
- `LessonCard` — type icon, title, duration, status
- `MentorCard` — avatar, name, expertise, rating, "Book session"
- `BadgeCard` — icon, name, earned-date or locked
- `CertificateCard` — preview, title, date, share

#### Inputs

- `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `Slider`, `DatePicker`, `FilePicker`, `RichTextEditor`, `SearchInput`

#### Feedback

- `ProgressBar` (linear)
- `ProgressRing` (circular, used in score gauges)
- `Streak` (flame icon + count)
- `Toast` (transient notifications)
- `Skeleton` (loading states)
- `Spinner`
- `Stepper` (multi-step flows)

#### Data viz

- `Heatmap` (calendar-style activity)
- `RadarChart` (skill mastery)
- `LineChart` (trend)
- `DonutChart` (distribution)
- `Sparkline` (inline trend)

#### AI components

- `AIAssistantBubble` (floating launcher)
- `AIChip` (suggestion pill, "Try asking…")
- `AICitationLink` (sourced answer)
- `AIBanner` ("AI-generated summary, verify before use")

#### Domain-specific

- `PathTimeline` — vertical journey of modules with unlock states
- `ModuleNode` — single node (course/quiz/assignment/milestone)
- `UnlockBadge` — lock icon + reason
- `CompletionCelebration` — confetti modal

### 4.4 Design Tokens

- **Color:** primary, accent, success, warning, error, info, plus 5 surface levels and 4 text levels
- **Spacing:** 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64
- **Radius:** sm(4) / md(8) / lg(12) / xl(16) / 2xl(24) / full
- **Type scale:** xs / sm / base / lg / xl / 2xl / 3xl / display
- **Shadow:** sm / md / lg / xl
- **Motion:** fast 120ms, default 200ms, slow 320ms; ease-out for enter, ease-in for exit
- **Breakpoints:** 375 / 768 / 1024 / 1440

---

## 5. Gap Analysis

> Compared against a "typical LMS" (Moodle, Canvas, generic corporate L&D) and the Trenning V2 reference.

### 5.1 Missing Screens

| Gap | Priority | Why it matters |
|---|---|---|
| **Onboarding diagnostic** | P0 | Most LMS skip this and dump users into a generic catalog |
| **Path Map (visual roadmap)** | P0 | List view of modules ≠ feeling of a journey |
| **AI Tutor full screen** | P0 | Floating bubbles aren't enough for deep questions |
| **Progress analytics with skill radar** | P1 | "X% complete" is shallow; teachers want skill-level proof |
| **Certificate verification page** | P1 | Public proof for principals/parents |
| **Mentor session screen** | P1 | Most LMS have no human-in-the-loop |
| **Cohort live session** | P2 | Synchronous learning is missing in most async LMS |
| **Lesson plan template library** | P2 | Teachers want take-home templates, not just theory |
| **Microlearning daily nudge** | P2 | 5-min units delivered via notification |
| **Learning history export** | P2 | Portfolio-building for career growth |
| **Connected apps (calendar, LinkedIn)** | P3 | Reduces friction of habit formation |

### 5.2 Missing UX Layers

| Layer | Gap |
|---|---|
| **Habit formation** | No streaks, no daily goal, no nudges |
| **Social proof** | Reviews exist but no peer endorsements or "X teachers in your district enrolled" signals |
| **Celebration** | Completion is anti-climactic — needs confetti, certificates, share moments |
| **Resumability** | "Continue where you left off" surface is missing on most pages |
| **Accessibility** | Captions, transcripts, keyboard nav often incomplete |
| **Personalization** | Recommendations are static, not behavior-driven |
| **Mobile-first design** | Most LMS feel like a desktop app shoved into a phone |

### 5.3 Incomplete Features

| Feature | What's typically missing |
|---|---|
| **Quizzes** | Only MCQ; no drag-drop, fill-blank, image-based, or subjective with rubric |
| **Notes** | Often a single textarea, not pinned-to-timestamp or exportable |
| **Discussion** | Often just a generic forum, not lesson-anchored |
| **Search** | Keyword-only; no semantic, no cross-content-type ranking |
| **Notifications** | Email-only; no in-app center, no preferences |
| **Certificates** | Often just a download link; no verification, no LinkedIn integration |
| **Learning paths** | Usually a flat list of courses; no branching, no unlock conditions, no adaptive sequencing |

---

## 6. Learning Path Design (Deep Dive)

> The Learning Path is the spine of the learner experience. This section specifies its structure, intelligence, and UX in full.

### 6.1 Conceptual Model

```
Learning Path
├── Metadata (title, type, difficulty, duration, certificate)
├── Modules[]
│   ├── Module
│   │   ├── Type: course | quiz | assignment | resource | mentor | project | milestone
│   │   ├── Required vs optional
│   │   ├── Unlock condition
│   │   └── Content reference (course ID, quiz ID, etc.)
│   └── ...
├── Branching rules (optional)
├── Cohort schedule (if cohort-based)
└── Prerequisites (other path IDs)
```

### 6.2 Structure Hierarchy

| Level | Example |
|---|---|
| **Path** | "Become an AI-Literate Educator" (12 weeks, 8 modules) |
| **Module** | "Module 4: Designing AI-Assisted Lessons" |
| **Lesson** | "Lesson 4.2: Using AI to Differentiate Instruction" |
| **Task** | "Build a 30-min lesson plan using ChatGPT prompts" |
| **Milestone** | "Foundation Achieved — you can now access advanced modules" |

### 6.3 Module Types

| Type | Purpose | Example |
|---|---|---|
| **Course** | Structured lesson sequence | "Intro to Generative AI for Teachers" |
| **Quiz** | Knowledge check | "Module 3 quiz: 10 Qs, 70% to pass" |
| **Assignment** | Applied practice | "Write a lesson plan using AI prompts" |
| **Resource** | Reference material | "Downloadable prompt library PDF" |
| **Mentor** | Human session | "30-min 1:1 with senior teacher" |
| **Project** | Capstone | "Build and trial a 5-day unit plan" |
| **Milestone** | Celebration & gate | "You've earned the Foundation badge" |

### 6.4 Unlock Conditions

| Condition | Use case |
|---|---|
| `always` | First module is always open |
| `prev_complete` | Default — sequential gating |
| `quiz_score >= N` | Must score N% to unlock next |
| `time_elapsed >= N days` | Spaced repetition gate |
| `mentor_approval` | Mentor must sign off before next module |
| `cohort_unlock_date` | Cohort syncs everyone to a common date |

### 6.5 Branching & Adaptivity

- **Diagnostic branching:** After Module 1's quiz, branch to "Beginner track" or "Intermediate track" based on score
- **Mastery-based skip:** If quiz score >90%, skip to next milestone
- **Remedial loop:** If quiz score <60%, insert a remedial micro-module before retry
- **Interest branch:** "Want to focus on STEM or Humanities?" — different downstream modules

### 6.6 Visual Roadmap (Path Map)

The Path Map is the signature visual of the Learning Path system.

#### Layout

- **Vertical timeline** down the center of the page (desktop) / top to bottom (mobile)
- Each node is a `ModuleNode` card with:
  - Type icon (color-coded)
  - Module number and title
  - Status: completed (green check) / current (animated pulse) / locked (grey lock) / optional (dashed border)
  - Estimated time
  - Progress micro-bar if in-progress
- **Connector lines** between nodes show flow; branches split into 2 lines if branching
- **Milestone markers** are larger circular badges that span the full width
- **Current position indicator:** "You are here" arrow + current module spotlight
- **Background:** subtle dotted grid for the "map" feeling
- **Sidebar:** filters (show only required, show only my next 3), legend, mini-map for long paths

#### Interactions

- Click node → opens module detail drawer (right side)
- Hover node → shows unlock requirement tooltip if locked
- Drag to pan, scroll wheel zoom, "Fit to screen" button
- Mobile: vertical scroll, snap to current node on entry

#### States

- **First-time view:** auto-scrolls to current module, brief tour overlay
- **All complete:** confetti animation + "Earn certificate" CTA at the bottom
- **Stalled (>7 days inactive):** AI nudge banner at top — "Pick up where you left off?"

### 6.7 Personalization & Intelligence

| Feature | What it does |
|---|---|
| **AI-suggested path** | Onboarding generates a path based on goals + diagnostic |
| **Adaptive sequencing** | Reorders modules based on quiz performance |
| **Spaced repetition** | Inserts review cards at scientifically-timed intervals |
| **Predicted completion date** | ML model predicts when user will finish based on cadence |
| **Drop-off detection** | If user stalls, AI suggests shorter modules or mentor session |
| **Skill gap fill** | After a quiz reveals a weakness, AI recommends a 5-min micro-lesson |
| **Personalized pace** | Slow / standard / fast tracks based on user preference + history |

### 6.8 Gamification Layer

- **XP per module** completed (quiz = 50 XP, course = 100 XP, project = 250 XP)
- **Levels** unlock cosmetic badges
- **Streak counter** with grace days (1 grace day per week, configurable)
- **Cohort leaderboard** (opt-in, anonymous by default)
- **Surprise badges** ("Night Owl", "Early Bird", "Marathon Learner")
- **Completion celebration** — full-screen confetti + auto-share modal

### 6.9 Cohort Mode

- **Shared start date** — everyone unlocks Module 1 on day 1
- **Weekly cohort calls** — live session module
- **Cohort discussion thread** per module
- **Cohort progress bar** — see where the group is collectively
- **Cohort leaderboard** (optional)
- **Mentor assigned** to the cohort

### 6.10 Path Analytics (Learner View)

- **Completion %** with module breakdown
- **Time spent vs estimated**
- **Skill scores earned per module**
- **Predicted completion date**
- **Streak status**
- **Comparison to cohort average** (if applicable)

---

## 7. Advanced Enhancements

### 7.1 AI Tutor

- **Always-on:** Floating launcher on every screen
- **Context-aware:** Knows the lesson the user is currently on
- **Personality:** Encouraging, patient, teacher-respectful
- **Modes:** Explain / Summarize / Quiz me / Give example / Translate
- **Citations:** Every answer links back to the source lesson
- **Memory:** Remembers user's learning history within session; opt-in long-term memory
- **Voice mode:** Speak questions, hear answers (commute use case)
- **Safety:** Refuses to generate quiz answers; redirects to learning instead

### 7.2 Peer Discussion

- **Lesson-anchored threads** — comments live with the lesson, not in a separate forum
- **Upvote good answers**
- **Pin instructor responses**
- **Mention @users**
- **Threaded replies, max 3 levels deep**
- **Moderation: report, hide, AI-flag toxic content**
- **Notification when someone replies to your thread**

### 7.3 Cohort-Based Learning

- Time-locked paths with shared schedule
- Weekly live sessions
- Cohort discussions and study groups
- Peer reviews of assignments
- Cohort completion certificate ("Cohort 12, Spring 2026")
- Alumni network after completion

### 7.4 Live Sessions

- **Embedded video conferencing** (or integration with Zoom/Meet)
- **Live chat, polls, raise hand, breakout rooms**
- **Auto-recording, AI-generated transcript & summary**
- **Resource sharing in-session**
- **Calendar sync (Google/Outlook)**
- **RSVP and reminder system**

### 7.5 Gamification System

- XP, levels, badges, streaks, leaderboards (already covered in 6.8)
- **Skill trees:** Visual progression of mastery (like a video game)
- **Daily quests:** "Watch 1 lesson + answer 5 questions = 50 XP bonus"
- **Seasons:** Quarterly themes with special badges

### 7.6 Microlearning

- **Daily 5-min units** delivered via push notification
- **Lock-screen widget** (mobile)
- **Email-of-the-day** option
- **One-tap mark complete**
- **"Streak protector"** if user hasn't learned today

### 7.7 Lesson Plan Library

- **Take-home templates** for every course/path
- **Editable in browser** with collaborative editing
- **Filter by subject, grade, duration**
- **Community-contributed and instructor-vetted**

### 7.8 Mentor Marketplace

- **Browse mentors** by subject, availability, rating
- **Book 1:1 sessions**
- **Async messaging**
- **Mentor reviews and endorsements**
- **Mentor-led cohorts**

### 7.9 Portfolio Mode

- **Curated collection** of completed assignments, projects, certificates
- **Public portfolio URL** (optional, opt-in)
- **PDF export** for job applications
- **LinkedIn integration**

### 7.10 District / School Admin View

- **Aggregate analytics** for principals and department heads
- **Required-training assignment** workflow
- **Compliance reporting**
- **Bulk enrollment**
- **Department leaderboards**

---

## 8. System Requirements

### 8.1 Data Requirements (per screen)

| Screen | Data needed | Source |
|---|---|---|
| **Onboarding** | User profile schema, skill dimensions, goal taxonomy | DB + config |
| **Dashboard** | User, enrollments, recent activity, recommendations, notifications | DB + recommendation service |
| **Catalog** | Courses, paths, mentors, search index | DB + search index (Pinecone/Elastic) |
| **Course/Path Detail** | Course metadata, modules, reviews, instructor, enrollment status | DB |
| **Lesson Player** | Lesson content, user progress, notes, comments, transcript | DB + media CDN |
| **Quiz** | Quiz questions, attempts, scoring, answer explanations | DB |
| **Path Map** | Path, modules, unlock conditions, user enrollment, completion state | DB |
| **Progress Analytics** | Activity events, skill scores, time tracked | DB + analytics warehouse |
| **Certificates** | Earned certificates, verification metadata | DB + cert generator |
| **AI Assistant** | Conversation history, lesson context, citation index | LLM API + vector DB |
| **Profile/Settings** | User preferences, integrations, notification settings | DB |

### 8.2 Backend Dependencies

- **Auth service** — sign-up, sign-in, SSO, 2FA, password reset
- **User service** — profile, preferences, history
- **Content service** — courses, paths, lessons, quizzes, resources
- **Enrollment service** — track who is enrolled in what
- **Progress service** — record completion events, time tracked, scores
- **Recommendation service** — personalized suggestions (collaborative filtering + content-based)
- **Search service** — semantic search index, ranking
- **Notification service** — in-app, email (via Resend/Postmark), push (FCM/APNS), digest scheduling
- **Certificate service** — PDF generation (`@react-pdf/renderer` or Puppeteer), unique verification IDs, revocation
- **AI service** — Claude/OpenAI API, embeddings, vector DB, prompt management, safety filters
- **Media service** — video transcoding, adaptive streaming (HLS), captions, CDN delivery
- **Analytics service** — event ingestion, aggregation, reporting (e.g., PostHog, Mixpanel, or custom ClickHouse)
- **Calendar integration** — Google Calendar, Outlook
- **Live session service** — Zoom/Meet API or Daily.co/100ms

### 8.3 AI Integrations

| Use case | Model / Service | Notes |
|---|---|---|
| **Tutor chat** | Claude Sonnet/Opus | Context-aware, citation-grounded |
| **Lesson summarization** | Claude with structured output | Generates summary + key points + flashcards |
| **Quiz generation** | Claude | From any lesson source |
| **Recommendation engine** | Embeddings (OpenAI/Voyage) + vector search | User-history + content vectors |
| **Adaptive sequencing** | Custom rules + lightweight ML | Decides next module based on score |
| **Search (semantic)** | Embeddings + Pinecone/Weaviate | Cross-content-type ranking |
| **Discussion moderation** | Classifier (small model) | Auto-flag toxic content |
| **Transcript & captions** | Whisper or AssemblyAI | Live + pre-recorded |
| **Translation** | Claude or DeepL | Multi-language support |

### 8.4 Non-Functional Requirements

| Area | Requirement |
|---|---|
| **Performance** | LCP < 2.5s, INP < 200ms, CLS < 0.1 |
| **Availability** | 99.9% uptime, graceful degradation when AI is down |
| **Security** | OWASP Top-10 hardened, RBAC, audit logs, encrypted at rest + in transit |
| **Privacy** | GDPR + FERPA + COPPA compliant; data export and deletion on request |
| **Accessibility** | WCAG 2.2 AA, full keyboard nav, screen-reader landmarks |
| **i18n** | Multi-language UI, RTL-ready, locale-aware dates/numbers |
| **Offline** | Lesson video and notes cacheable for offline viewing on mobile |
| **Observability** | Structured logs, distributed traces, error tracking (Sentry), product analytics |

### 8.5 Implementation Priority Matrix

| Tier | Screens / Features |
|---|---|
| **P0 — Must ship for v1** | Onboarding, Dashboard, Catalog, Course/Path Detail, Lesson Player (video), Quiz, Path Map, My Paths, Progress Overview, Certificates, AI Tutor (basic), Profile/Settings |
| **P1 — v1.5** | Skill radar analytics, Certificate verification, Mentor sessions, Notifications center, Discussion threads, Subjective assignments |
| **P2 — v2** | Cohort mode, Live sessions, Microlearning, Lesson plan library, Skill trees, Portfolio mode |
| **P3 — v2.5+** | District admin view, Mentor marketplace, Mobile native apps, Offline mode, Advanced gamification (seasons, quests) |

---

## Appendix A — Screen Inventory (Master List)

| # | Screen | Route | Tier |
|---|---|---|---|
| 1 | Welcome Splash | `/welcome` | P0 |
| 2 | Profile Setup | `/onboarding/profile` | P0 |
| 3 | Skill Diagnostic | `/onboarding/diagnostic` | P0 |
| 4 | Goal Selection | `/onboarding/goals` | P0 |
| 5 | Recommended Path | `/onboarding/path` | P0 |
| 6 | Cadence Preferences | `/onboarding/cadence` | P0 |
| 7 | Learner Home | `/` | P0 |
| 8 | Catalog Browse | `/catalog` | P0 |
| 9 | Search Results | `/search` | P0 |
| 10 | Recommendations Hub | `/recommendations` | P1 |
| 11 | Course Detail | `/course/[id]` | P0 |
| 12 | Path Detail | `/learning-path/[id]` | P0 |
| 13 | Path Map | `/learning-path/[id]/map` | P0 |
| 14 | My Paths | `/my-paths` | P0 |
| 15 | Video Lesson Player | `/learner/course/[id]/learn` | P0 |
| 16 | Reading Lesson | `/learner/course/[id]/read/[lessonId]` | P1 |
| 17 | Project Lesson | `/learner/course/[id]/project/[lessonId]` | P1 |
| 18 | Live Session | `/live/[sessionId]` | P2 |
| 19 | Pre-Quiz Intro | `/learner/quiz/[id]` | P0 |
| 20 | Active Quiz | `/learner/quiz/[id]/play` | P0 |
| 21 | Quiz Result | `/learner/quiz/[id]/result` | P0 |
| 22 | Assignment Submission | `/learner/assignment/[id]` | P1 |
| 23 | Submission Review | `/learner/assignment/[id]/review` | P1 |
| 24 | Progress Overview | `/progress` | P0 |
| 25 | Per-Path Analytics | `/learning-path/[id]/analytics` | P1 |
| 26 | My Certificates | `/certificates` | P0 |
| 27 | Certificate Detail | `/certificates/[id]` | P0 |
| 28 | Badges & Achievements | `/achievements` | P1 |
| 29 | AI Tutor Chat | `/assistant` | P0 |
| 30 | AI Lesson Summarizer | `/assistant/summarize` | P1 |
| 31 | Public Profile | `/profile/[username]` | P1 |
| 32 | Account Settings | `/settings/account` | P0 |
| 33 | Learning Preferences | `/settings/learning` | P0 |
| 34 | Notifications Settings | `/settings/notifications` | P0 |
| 35 | Learning History | `/settings/history` | P1 |
| 36 | Connected Apps | `/settings/integrations` | P2 |
| 37 | Mentor Browse | `/mentors` | P1 |
| 38 | Mentor Detail | `/mentors/[id]` | P1 |
| 39 | Mentor Session Room | `/mentors/session/[id]` | P2 |
| 40 | Cohort Hub | `/cohorts/[id]` | P2 |

Total: **40 learner-facing screens**, of which **24 are P0** for v1.

---

## Appendix B — Design Decision Log

| # | Decision | Rationale |
|---|---|---|
| 1 | Teacher persona, not generic learner | Forces every UX choice to respect the user's professional identity |
| 2 | Path Map is the signature surface | Differentiates from flat-list LMS competitors and visualizes the journey |
| 3 | AI Tutor always-on, citation-grounded | Prevents hallucination from undermining trust |
| 4 | Mock data first, real backend later | Allows full UX validation before committing to backend choices |
| 5 | Mobile = bottom tab bar, not hamburger | Teachers learn on the go (commute, lunch); discoverability matters |
| 6 | Cohort mode is opt-in, not default | Many teachers prefer self-paced; cohort is for those who want peers |
| 7 | Gamification is layered, never blocking | XP and badges enhance motivation without gating content |
| 8 | Certificates are verifiable and shareable | Teachers need credentials they can show principals and put on a CV |

---

*End of Learner Screen System Design — ready for implementation planning and review.*
