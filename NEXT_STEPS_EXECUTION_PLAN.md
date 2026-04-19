# Trenning — Next Steps Execution Plan
## How I Will Work Ahead

> **Author:** Senior Product Architect
> **Date:** April 7, 2026
> **Status:** PLANNING — Awaiting Approval
> **Based on:** TRENNING_V2_ANALYSIS_AND_ROADMAP.md gap analysis

---

## Table of Contents

1. [Working Principles](#working-principles)
2. [Priority Order](#priority-order)
3. [Phase 1: Critical (Weeks 1-4)](#phase-1-critical)
4. [Phase 2: Important (Weeks 5-8)](#phase-2-important)
5. [Phase 3: Enhancements (Weeks 9-14)](#phase-3-enhancements)
6. [Working Methodology](#working-methodology)
7. [Quality Checklist Per Feature](#quality-checklist)
8. [Decision Framework](#decision-framework)
9. [Communication Protocol](#communication-protocol)

---

## Working Principles

### Non-Negotiables

| Principle | Description |
|-----------|-------------|
| **Plan Before Code** | Every feature gets a `.md` plan reviewed before implementation |
| **Reuse First** | Always check existing components before creating new ones |
| **Design System Strict** | Use only CSS variables — no hardcoded colors/spacing |
| **No Breaking Changes** | Existing pages/flows must continue to work |
| **Build → Verify → Deploy** | Every change goes through `npm run build` then deploys |
| **Mobile-Aware** | Test all new pages at 1440px, 1024px, 768px, 375px |
| **Real Data Shape** | Mock data must match real API contract |

### My Working Style

1. **Read existing code first** — I will explore relevant files before writing
2. **Stick to existing patterns** — Inline styles + CSS variables (matches codebase)
3. **TypeScript strict** — All new code fully typed, no `any`
4. **Atomic commits** — One logical change per deploy
5. **Show, don't tell** — Verify visually after each change

---

## Priority Order

Based on the gap analysis, here's the order I will tackle features:

### 🔴 Phase 1 — Critical (Highest impact, missing core features)
1. **Learning Path System** (full builder + learner experience)
2. **Notifications System** (in-app + center)
3. **Real Search** (semantic + filters)
4. **Certificates** (auto-generation on completion)

### 🟡 Phase 2 — Important (Quality + completeness)
5. **Wiki Builder** (collaborative knowledge base)
6. **Version History** (for content)
7. **Issue Reporting Workflow** (full system, not just UI)
8. **Email Notifications** (Resend integration)

### 🟢 Phase 3 — Enhancements (Differentiation + delight)
9. **Adaptive Learning AI** (diagnostic + dynamic sequencing)
10. **Gamification 2.0** (badges, XP, streaks, skill trees)
11. **Skill Graph** (knowledge taxonomy visualization)
12. **Cohort-Based Paths** (sync learning with peers)

---

## Phase 1 — Critical

### 🚀 Feature 1: Learning Path System (4 weeks)

**Why first:** Highest impact missing feature. Trenning V2's #1 differentiator. Foundation for adaptive learning.

#### Sprint 1 — Foundation (Week 1)

**Goal:** Data model, types, mock data, basic builder skeleton

| Day | Task |
|-----|------|
| 1 | Plan: write `LEARNING_PATH_PLAN.md` with detailed types, schema, components |
| 2 | Build: `src/lib/learning-paths/types.ts` (LearningPath, PathModule, BranchingRule, Progress) |
| 3 | Build: `src/lib/learning-paths/constants.ts` (mock paths, templates, categories) |
| 4 | Build: `src/app/learning-paths/page.tsx` upgrade — replace mock list with real data structure |
| 5 | Build: `src/app/learning-paths/[id]/page.tsx` learner view (path detail) |

**Deliverable:** Browse paths → click → see detail page with modules

#### Sprint 2 — Visual Path Builder (Week 2)

**Goal:** Trainer can create a path with drag-drop modules

| Day | Task |
|-----|------|
| 1 | Plan: builder component architecture |
| 2-3 | Build: `PathCanvas` (vertical timeline of modules) |
| 4 | Build: `PathNode` (course/quiz/assignment cards) |
| 5 | Build: `BlockLibraryPanel` (sidebar with addable items) |

**Deliverable:** `/learning-paths/create` opens visual builder, can add modules

#### Sprint 3 — Learner Experience (Week 3)

**Goal:** Learner can enroll, track progress, navigate path

| Day | Task |
|-----|------|
| 1 | Build: `PathMapView` (visual journey with current position) |
| 2 | Build: `MilestoneTimeline` + `CurrentStepCard` |
| 3 | Build: enrollment flow + `LearnerPathProgress` state |
| 4 | Build: unlock conditions (gated content logic) |
| 5 | Build: `/my-paths` page (enrolled paths dashboard) |

**Deliverable:** Learner can enroll, see map, complete modules, unlock next

#### Sprint 4 — Polish & Integration (Week 4)

**Goal:** Connect to existing courses/quizzes, add analytics, deploy

| Day | Task |
|-----|------|
| 1 | Wire path modules to actual course IDs |
| 2 | Build: path-level analytics page |
| 3 | Build: branching logic editor |
| 4 | Add enrollment cards to Home dashboard |
| 5 | Test full flow + deploy |

**Deliverable:** Production-ready Learning Path system, deployed

---

### 📬 Feature 2: Notifications System (1 week)

**Why second:** Off-platform engagement is critical. All features above need it.

#### Sprint 5 — Notifications (Week 5)

| Day | Task |
|-----|------|
| 1 | Plan: `NOTIFICATIONS_PLAN.md` with event types, data model |
| 2 | Build: `NotificationContext` + provider |
| 3 | Build: `NotificationBell` icon in navbar with unread count |
| 4 | Build: `NotificationCenter` slide-out panel |
| 5 | Build: real-time toast system + wire to existing events |

**Deliverable:** Notification bell + center, toasts on actions, deployed

---

### 🔍 Feature 3: Real Search (1 week)

**Why third:** Search modal currently mocked. Discovery is broken.

#### Sprint 6 — Semantic Search (Week 6)

| Day | Task |
|-----|------|
| 1 | Plan: search architecture (client-side first, Pinecone later) |
| 2 | Build: `SearchService` with Fuse.js for client-side fuzzy search |
| 3 | Build: real search modal results (replace mocks) |
| 4 | Add: filters by content type, date, owner |
| 5 | Add: search across courses, paths, mentors, documents, peer-reviews |

**Deliverable:** Working global search across all content types

---

### 📜 Feature 4: Certificates (1 week)

**Why fourth:** Visible learner achievement, completes the learning loop.

#### Sprint 7 — Certificates (Week 7)

| Day | Task |
|-----|------|
| 1 | Plan: certificate templates, generation flow |
| 2 | Build: `CertificateTemplate` component (printable HTML) |
| 3 | Build: PDF generation endpoint (`@react-pdf/renderer`) |
| 4 | Build: `/certificates` page (learner's earned certs) |
| 5 | Build: auto-trigger on course/path completion + share to LinkedIn |

**Deliverable:** Auto-generated certificates with PDF export

---

## Phase 2 — Important

### 📚 Feature 5: Wiki Builder (2 weeks)

| Sprint | Focus |
|--------|-------|
| 8 | Wiki page structure, editor, navigation tree |
| 9 | Cross-linking, search within wiki, version history |

### 🕐 Feature 6: Version History (1 week)

| Sprint | Focus |
|--------|-------|
| 10 | Version data model, diff view, restore flow |

### 🚨 Feature 7: Issue Reporting (1 week)

| Sprint | Focus |
|--------|-------|
| 11 | Report submission, admin review queue, status tracking |

### 📧 Feature 8: Email Notifications (3 days)

| Sprint | Focus |
|--------|-------|
| 12 | Resend integration, templates, preferences |

---

## Phase 3 — Enhancements

### 🤖 Feature 9: Adaptive AI (3 weeks)
- Diagnostic pretests, dynamic sequencing, spaced repetition

### 🎮 Feature 10: Gamification 2.0 (2 weeks)
- Badges, XP, streaks, achievements, skill trees

### 🌐 Feature 11: Skill Graph (2 weeks)
- Skill taxonomy, personal map, gap analysis

### 👥 Feature 12: Cohort-Based Paths (2 weeks)
- Time-locked paths, cohort discussions, live events

---

## Working Methodology

### For Every Feature

```
┌─────────────────────────────────────────────────┐
│ 1. PLAN (.md file)                              │
│    ├── Goal + user value                         │
│    ├── Reuse opportunities                       │
│    ├── New components needed                     │
│    ├── Data model                                │
│    ├── User flows                                │
│    └── Success criteria                         │
│                                                  │
│         ↓ (await approval)                       │
│                                                  │
│ 2. EXPLORE (read existing code)                 │
│    ├── Read related components                   │
│    ├── Check design system tokens                │
│    └── Identify reuse                            │
│                                                  │
│ 3. BUILD (incremental)                          │
│    ├── Types first                               │
│    ├── Mock data second                          │
│    ├── Components third                          │
│    └── Page assembly last                        │
│                                                  │
│ 4. VERIFY                                       │
│    ├── npm run build (zero errors)               │
│    ├── Snapshot test main pages                  │
│    └── Test interactions                         │
│                                                  │
│ 5. DEPLOY                                       │
│    ├── Run redeploy.mjs                          │
│    └── Verify HTTP 200 on new routes             │
│                                                  │
│ 6. REPORT                                       │
│    ├── Files created/modified                    │
│    ├── Live URL                                  │
│    └── Next step proposal                        │
└─────────────────────────────────────────────────┘
```

### Tools I Will Use

| Tool | When |
|------|------|
| **Read** | Always before editing |
| **Glob** | Find files by pattern |
| **Grep** | Search content across codebase |
| **Edit** | Modify existing files (preferred over Write) |
| **Write** | Only for new files |
| **Bash** | Build, deploy, run scripts |
| **Preview server** | Visual verification |
| **TodoWrite** | Track multi-step work |
| **WebFetch/WebSearch** | Research best practices |
| **Agent (Explore)** | Deep codebase exploration when needed |

---

## Quality Checklist (Per Feature)

Before marking any feature complete:

### Code Quality
- [ ] All TypeScript types defined (no `any`)
- [ ] No hardcoded colors (use CSS vars)
- [ ] No hardcoded spacing (use `var(--space-N)`)
- [ ] Components are single-responsibility
- [ ] Reused existing components where possible
- [ ] No console.log left in code

### UX
- [ ] Loading states (skeleton or spinner)
- [ ] Empty states (with helpful CTA)
- [ ] Error states (graceful fallback)
- [ ] Hover states on all interactive elements
- [ ] Focus states for keyboard nav
- [ ] Responsive at 1440 / 1024 / 768 / 375
- [ ] All actions have visual feedback

### Functionality
- [ ] `npm run build` passes (zero errors)
- [ ] All routes return HTTP 200
- [ ] Navigation flows work end-to-end
- [ ] Mock data is realistic
- [ ] Edge cases handled

### Integration
- [ ] Linked from sidebar nav (if applicable)
- [ ] Linked from home dashboard quick action (if applicable)
- [ ] Routes added to `lib/routes.ts`
- [ ] Sidebar nav item added (if top-level)

### Deployment
- [ ] Deployed to production server
- [ ] PM2 status: online
- [ ] Verified live URL returns 200
- [ ] No regressions on existing pages

---

## Decision Framework

When making design/architecture decisions:

### Should I create a new component or reuse existing?

```
Is there an existing component with similar purpose?
├── YES → Can it be used as-is?
│         ├── YES → Reuse it
│         └── NO → Can it be extended via props?
│                   ├── YES → Add props, reuse
│                   └── NO → Create new (justify in plan)
└── NO → Create new
```

### Should I use Context or local state?

```
Is the state shared across more than 2 components?
├── NO → Local useState
└── YES → Is it scoped to a feature area?
          ├── YES → Feature-level Context
          └── NO → Global Context (rare)
```

### Should I make this real or mock?

```
Is this Phase 1 critical?
├── YES → Mock data (real API in later phase)
└── NO → Mock data with realistic shape
```

### Should I add this to the plan?

```
Does this take more than 30 minutes?
├── YES → Plan first, then build
└── NO → Build directly with brief explanation
```

---

## Communication Protocol

### How I Will Update You

| Frequency | What |
|-----------|------|
| **Before each feature** | Plan `.md` file with goal + breakdown + await approval |
| **During build** | Use TodoWrite to track progress (visible to you) |
| **After each major step** | Brief status update |
| **After deployment** | Live URL + summary of what's now available |

### When I Will Ask You

I will ask before:
- Making destructive changes (deleting files, breaking flows)
- Choosing between architectural approaches
- Adding paid services (Stripe, Pinecone, etc.)
- Making decisions that affect multiple features
- Things that aren't clearly specified in your request

I will NOT ask before:
- Making obvious style/UX choices
- Reusing existing patterns
- Adding mock data
- Running builds and deploys (when you've said to deploy)

### What I Will Commit Without Asking

- Building the planned feature
- Reusing existing components
- Adding reasonable mock data
- Making styling decisions consistent with design system
- Routine TypeScript fixes

---

## Risk Management

### What Could Go Wrong

| Risk | Mitigation |
|------|-----------|
| **Breaking existing pages** | Run `npm run build` after every change. Verify all routes. |
| **Performance degradation** | Use React memoization for expensive computations |
| **Accessibility regressions** | Test keyboard navigation on all new components |
| **Mobile responsiveness gaps** | Test at 4 breakpoints before deploying |
| **Mock data drift from reality** | Match real API contract from day one |
| **Scope creep** | Stick to plan, log new ideas as future enhancements |
| **Deployment failures** | Verify build locally first, monitor PM2 after deploy |

### Rollback Strategy

If something breaks in production:
1. Identify the issue via PM2 logs
2. If quick fix possible → fix and redeploy
3. If complex → rollback to last known good archive
4. Communicate issue + ETA

---

## Success Metrics (Per Phase)

### Phase 1 Success Criteria

- ✅ Learning Path system live with builder + learner views
- ✅ Notifications working with bell, center, toasts
- ✅ Search returns real results across content types
- ✅ Certificates auto-generated on completion
- ✅ Zero regressions on existing pages
- ✅ All routes pass HTTP 200 health checks

### Phase 2 Success Criteria

- ✅ Wiki builder functional
- ✅ Version history viewable + restorable
- ✅ Issue reporting end-to-end
- ✅ Email notifications sending

### Phase 3 Success Criteria

- ✅ Adaptive AI adjusting paths in real-time
- ✅ Gamification driving engagement (track badges earned)
- ✅ Skill graph visualizing learner progress
- ✅ Cohort paths supporting synchronous learning

---

## Open Questions for You

Before I start, please confirm:

1. **Phase order**: Start with Learning Path System, or different priority?
2. **Backend reality**: Should I keep using mock data, or wire up a real backend (PostgreSQL + APIs)?
3. **AI APIs**: Should I integrate real Claude/OpenAI now, or leave as stubs?
4. **Payments**: Skip for now, or add Stripe for mentor sessions / paid courses?
5. **Email service**: Approve adding Resend (or another) for email notifications?
6. **Approval gate**: Want me to send a `.md` plan before EVERY feature, or only complex ones?
7. **Deployment cadence**: Deploy after each feature, or batch multiple features?

---

## Default Plan (If You Say "Just Start")

If you don't answer the questions, I will default to:

1. ✅ Start with **Learning Path System** (Phase 1, Feature 1)
2. ✅ Use **mock data** (no real backend yet)
3. ✅ Use **AI stubs** (no real API calls yet)
4. ✅ **Skip payments**
5. ✅ **Skip email** (notifications in-app only)
6. ✅ Send **plan `.md`** for any feature taking more than 1 hour
7. ✅ **Deploy after each feature** completes

---

## My First Action (When You Approve)

The very first thing I will do:

1. Create `LEARNING_PATH_SYSTEM_PLAN.md` with detailed:
   - Goal & user value
   - Components to build
   - Components to reuse
   - Data model (types.ts)
   - Mock data structure
   - Page-by-page breakdown
   - Sprint breakdown
2. Wait for your approval
3. Begin Sprint 1 of Learning Path System

---

*End of Working Plan — Awaiting your direction*
