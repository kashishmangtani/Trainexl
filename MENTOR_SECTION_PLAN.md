# Trenning — Mentor Section Execution Plan
## AI-Powered 1:1 Mentorship Platform Integrated into LMS

> **Version:** 2.0
> **Author:** Senior Product Architect
> **Date:** April 2026
> **Status:** PLANNING — Awaiting Approval

---

## Table of Contents

- [Step 1 — Planning](#step-1--planning)
  - [1.1 System Architecture](#11-system-architecture)
  - [1.2 Component Breakdown](#12-component-breakdown)
  - [1.3 User Flow](#13-user-flow)
  - [1.4 File Structure](#14-file-structure)
  - [1.5 State Management](#15-state-management)
  - [1.6 Tech Stack](#16-tech-stack)
  - [1.7 Reusable Components from Home Screen](#17-reusable-components-from-home-screen)
  - [1.8 Data Models](#18-data-models)
- [Step 2 — Design Logic](#step-2--design-logic)
- [Step 3 — Backend Requirements](#step-3--backend-requirements)
- [Step 4 — Enhancements](#step-4--enhancements)

---

# STEP 1 — PLANNING

## 1.1 System Architecture

### High-Level Overview

```
┌────────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js 16)                          │
│                                                                        │
│  ┌──────────────┐     ┌──────────────┐     ┌─────────────────────┐    │
│  │ MENTEE VIEW   │     │ MENTOR VIEW  │     │ LIVE SESSION ROOM   │   │
│  │ ┌──────────┐ │     │ ┌──────────┐ │     │ ┌─────────────────┐ │   │
│  │ │Mentor Hub │ │     │ │Dashboard │ │     │ │ Video Call      │ │   │
│  │ │Profile    │ │     │ │Sessions  │ │     │ │ + Notes Panel   │ │   │
│  │ │Booking    │ │     │ │Mentees   │ │     │ │ + AI Co-pilot   │ │   │
│  │ │My Mentors │ │     │ │Earnings  │ │     │ │ + Goals         │ │   │
│  │ └──────────┘ │     │ └──────────┘ │     │ └─────────────────┘ │   │
│  └──────────────┘     └──────────────┘     └─────────────────────┘    │
│         │                    │                       │                 │
│         └────────────────────┼───────────────────────┘                 │
│                              │                                         │
│                  React Context (MentorContext)                         │
│                  Role-based routing (Mentee | Mentor)                  │
└──────────────────────────────┼─────────────────────────────────────────┘
                               │ REST API + WebSocket (live sessions)
                               ▼
┌────────────────────────────────────────────────────────────────────────┐
│                       BACKEND (Next.js API)                            │
│                                                                        │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────────┐  │
│  │ Mentor     │  │ Booking    │  │ Session    │  │ AI Co-pilot    │  │
│  │ Service    │  │ Engine     │  │ Manager    │  │ Service        │  │
│  └─────┬──────┘  └──────┬─────┘  └──────┬─────┘  └────────┬───────┘  │
│        │                │                │                 │           │
│        └────────────────┼────────────────┼─────────────────┘           │
│                         │                │                             │
└─────────────────────────┼────────────────┼─────────────────────────────┘
                          │                │
              ┌───────────┴────┐    ┌──────┴────────┐
              ▼                ▼    ▼               ▼
        ┌──────────┐   ┌──────────┐  ┌──────────────────┐
        │PostgreSQL│   │ Redis    │  │ External APIs    │
        │          │   │ (presence│  │ • Stripe (pay)   │
        │ Mentors  │   │  pubsub) │  │ • Daily/Twilio   │
        │ Sessions │   │          │  │   (WebRTC)       │
        │ Reviews  │   │          │  │ • Whisper (STT)  │
        │ Goals    │   │          │  │ • Claude (AI)    │
        └──────────┘   └──────────┘  │ • Google Cal     │
                                     └──────────────────┘
```

### Module Architecture

```
MENTOR MODULE
├── Discovery Layer       (Browse, Search, AI Match)
├── Profile Layer         (Mentor profiles, reviews, pricing)
├── Booking Layer         (Calendar, scheduling, payment)
├── Session Layer         (Video rooms, notes, AI co-pilot)
├── Relationship Layer    (Long-term mentor-mentee tracking)
├── Earnings Layer        (Mentor revenue, payouts)
└── Admin Layer           (Mentor approval, dispute resolution)
```

---

## 1.2 Component Breakdown

### Frontend — Page-Level Components

| Page | Path | Persona | Purpose |
|------|------|---------|---------|
| Mentor Hub | `/mentors` | Mentee | Browse and discover mentors |
| Mentor Profile | `/mentors/[id]` | Mentee | View detailed mentor info, book |
| Become a Mentor | `/mentors/become` | Anyone | 7-step application |
| Mentor Dashboard | `/mentors/dashboard` | Mentor | Manage sessions, mentees, earnings |
| Mentor Sessions List | `/mentors/dashboard/sessions` | Mentor | All upcoming/past sessions |
| Mentor Mentees List | `/mentors/dashboard/mentees` | Mentor | Active relationships |
| Mentor Availability | `/mentors/dashboard/availability` | Mentor | Calendar setup |
| Mentor Earnings | `/mentors/dashboard/earnings` | Mentor | Revenue + payouts |
| My Mentors | `/my-mentors` | Mentee | Active mentor relationships |
| Mentor Workspace | `/my-mentors/[relationshipId]` | Both | Shared workspace per relationship |
| Live Session Room | `/sessions/[sessionId]` | Both | Active video call interface |
| Session Summary | `/sessions/[sessionId]/summary` | Both | Post-session AI summary |

### Frontend — Feature Components (Grouped)

#### A. Discovery Components (Mentor Hub)

| Component | Purpose |
|-----------|---------|
| `MentorHubHeader` | Title + search + "Become a Mentor" CTA |
| `AIMatchBanner` | Hero banner promoting AI match quiz |
| `MentorStatsRow` | Total mentors / categories / avg rating |
| `MentorFilters` | Category, skill, price, language filters |
| `FeaturedMentorsCarousel` | Top-rated mentors slider |
| `MentorCard` | Grid view card |
| `MentorListRow` | List view row |
| `MentorSearchBar` | Mentor-specific search |
| `EmptyMentorState` | "No mentors found" |

#### B. Profile Components

| Component | Purpose |
|-----------|---------|
| `MentorProfileHero` | Avatar, name, title, rating, action buttons |
| `MentorAboutSection` | Bio + expertise tags |
| `MentorExperienceSection` | Work history timeline |
| `MentorReviewsSection` | Reviews list with ratings |
| `MentorPricingCard` | Pricing tiers (right sidebar) |
| `MentorAvailabilityCard` | Mini calendar (right sidebar) |
| `MentorLanguagesCard` | Languages (right sidebar) |
| `MentorResourcesCard` | Recommended resources |

#### C. Booking Components

| Component | Purpose |
|-----------|---------|
| `BookSessionModal` | 3-step booking modal wrapper |
| `SessionTypeStep` | Step 1: Choose Quick Chat / Deep Dive |
| `DateTimeStep` | Step 2: Pick from available slots |
| `ContextStep` | Step 3: Tell mentor about goals |
| `BookingSummary` | Review before payment |
| `PaymentForm` | Stripe payment widget |
| `BookingConfirmation` | Success screen |

#### D. Mentor Dashboard Components

| Component | Purpose |
|-----------|---------|
| `MentorDashboardHeader` | Greeting + role toggle |
| `MentorStatsTiles` | 4 stats: mentees, sessions, earnings, rating |
| `TodaysSessionsCard` | Today's bookings list |
| `PendingRequestsCard` | Booking requests with accept/decline |
| `ActiveMenteesCard` | Active mentee list |
| `RecentReviewsCard` | Latest reviews feed |
| `EarningsCard` | Monthly revenue chart |
| `QuickActionsCard` | Add availability, set rates, etc. |

#### E. Mentee Dashboard Components

| Component | Purpose |
|-----------|---------|
| `MyMentorsHeader` | "My Mentors" + "Find New Mentor" |
| `RelationshipCard` | Per-mentor relationship card |
| `UpcomingSessionsList` | Next sessions across mentors |
| `PastSessionsList` | Session history with summaries |
| `GoalsTracker` | Goals across all relationships |
| `MenteeProgressCard` | Skills progress visualization |

#### F. Live Session Room Components

| Component | Purpose |
|-----------|---------|
| `SessionRoomLayout` | Main full-screen layout |
| `VideoCallContainer` | WebRTC video grid |
| `VideoTile` | Single participant tile |
| `SessionTimer` | Elapsed/remaining time |
| `SessionControls` | Mute, camera, screen share, chat |
| `SessionRightPanel` | Tabbed sidebar (Notes/Goals/Files/AI) |
| `SessionNotesPanel` | Real-time shared notes |
| `SessionGoalsPanel` | Goal checklist |
| `SessionFilesPanel` | Shared files dropzone |
| `SessionAIAssistant` | Claude-powered co-pilot |
| `SessionEndConfirm` | "End session?" modal |
| `PostSessionScreen` | Rating + feedback prompt |

#### G. Onboarding (Become a Mentor) Components

| Component | Purpose |
|-----------|---------|
| `MentorApplicationWizard` | 7-step wizard wrapper |
| `MentorProfileStep` | Step 1: Name, photo, location |
| `MentorExpertiseStep` | Step 2: Skills, years, industry |
| `MentorBioStep` | Step 3: Bio writing |
| `MentorPricingStep` | Step 4: Set hourly rate |
| `MentorAvailabilityStep` | Step 5: Calendar connection |
| `MentorVerificationStep` | Step 6: ID + LinkedIn |
| `MentorReviewStep` | Step 7: Submit for approval |

### Backend — Service Components

| Service | Responsibility |
|---------|---------------|
| `MentorService` | CRUD on mentor profiles, search |
| `BookingService` | Slot availability, booking creation |
| `SessionService` | Live session lifecycle |
| `PaymentService` | Stripe integration, payouts |
| `NotificationService` | Email/in-app notifications |
| `AICoPilotService` | Claude-powered session AI |
| `TranscriptionService` | Whisper-powered transcripts |
| `MatchingService` | AI-based mentor recommendations |
| `ReviewService` | Reviews, ratings, moderation |
| `CalendarService` | Google/Outlook integration |

---

## 1.3 User Flow

### Flow A: Mentee Discovery → Booking

```
START
  │
  ▼
[1] Click "Mentors" in sidebar
  │
  ▼
[2] /mentors hub loads
  ├── See AI Match banner
  ├── See featured mentors
  └── See full mentor grid
  │
  ▼
[3] Apply filters (category/price/availability)
  │  OR
[3a] Take AI Match quiz
  │  └── Get personalized top 5 matches
  │
  ▼
[4] Click mentor card → /mentors/[id]
  │
  ▼
[5] Read profile
  ├── About + Bio
  ├── Reviews
  ├── Pricing
  └── Availability
  │
  ▼
[6] Click "Book Session"
  │
  ▼
[7] Booking Modal:
  ├── Step 1: Choose session type (Quick/Deep)
  ├── Step 2: Pick date/time slot
  └── Step 3: Tell mentor about goals
  │
  ▼
[8] Stripe payment
  │
  ▼
[9] Booking confirmed
  ├── Email sent
  ├── Calendar invite (.ics)
  └── In-app notification
  │
  ▼
[10] Session appears in /my-mentors
END
```

### Flow B: Mentor Receives Booking → Conducts Session

```
START
  │
  ▼
[1] Mentor logs in
  │
  ▼
[2] Click "Mentors" → /mentors/dashboard (auto-routed)
  │
  ▼
[3] See "Pending Requests" card
  ├── 1 new request from Annette B.
  ├── Topic: Portfolio Review
  └── [Accept] [Decline]
  │
  ▼
[4] Click "Accept"
  ├── Mentee notified
  └── Session moves to "Today's Sessions"
  │
  ▼
[5] 5 min before session → Browser notification
  │
  ▼
[6] Click "Join Session" → /sessions/[id]
  │
  ▼
[7] Pre-session AI Briefing modal:
  ├── "Mentee just completed UI Design course"
  ├── "Weak in: Color theory (Quiz: 60%)"
  ├── "Strong in: Layout (Quiz: 92%)"
  └── Suggested topics
  │
  ▼
[8] Session room opens:
  ├── Video call starts
  ├── Notes panel opens (shared with mentee)
  ├── Goals panel shows mentee's goals
  └── AI Assistant ready
  │
  ▼
[9] Conduct session
  ├── Take notes (auto-saves, mentee sees)
  ├── Mark goals as complete
  ├── Share files via drag-drop
  └── AI suggests action items mid-session
  │
  ▼
[10] Click "End Session"
  ├── Confirmation modal
  └── "Recording will be processed"
  │
  ▼
[11] Post-session:
  ├── Whisper transcribes audio
  ├── Claude generates summary
  ├── Action items extracted
  └── Both parties get summary email
  │
  ▼
[12] Mentee leaves review (optional)
END
```

### Flow C: Become a Mentor

```
START
  │
  ▼
[1] /mentors → Click "Become a Mentor"
  │
  ▼
[2] /mentors/become → 7-step wizard
  ├── Step 1: Profile (name, photo, location)
  ├── Step 2: Expertise (skills, years, industry)
  ├── Step 3: Bio (long-form intro)
  ├── Step 4: Pricing (hourly rate tiers)
  ├── Step 5: Availability (Google Calendar OAuth)
  ├── Step 6: Verification (ID + LinkedIn)
  └── Step 7: Review & Submit
  │
  ▼
[3] Application submitted
  └── Status: pending_approval
  │
  ▼
[4] Admin reviews (1-3 days)
  │
  ▼
[5] APPROVED:
  ├── Status: active
  ├── Email notification
  └── Mentor mode unlocked in profile
  │
  ▼
[6] User toggles "Mentor Mode"
  └── Sidebar "Mentors" now → /mentors/dashboard
END
```

### Flow D: Live Session Lifecycle

```
SCHEDULED
  ↓ (booking confirmed)
CONFIRMED
  ↓ (5 min before time)
READY (notification sent)
  ↓ (both join)
IN_PROGRESS
  ├─ Live video stream
  ├─ Real-time notes sync
  └─ AI co-pilot active
  ↓ (one party clicks "End")
ENDED
  ↓ (background processing)
PROCESSING (transcription, summary)
  ↓ (5-10 min later)
COMPLETED
  ↓ (mentee prompted)
REVIEWED (optional)
```

---

## 1.4 File Structure

```
src/
├── app/
│   ├── mentors/
│   │   ├── page.tsx                          ← Mentor Hub (browse)
│   │   ├── become/
│   │   │   └── page.tsx                      ← Become a Mentor wizard
│   │   ├── [mentorId]/
│   │   │   └── page.tsx                      ← Mentor profile + booking
│   │   └── dashboard/
│   │       ├── page.tsx                      ← Mentor home
│   │       ├── sessions/page.tsx             ← All sessions list
│   │       ├── mentees/page.tsx              ← Active mentees
│   │       ├── availability/page.tsx         ← Calendar setup
│   │       └── earnings/page.tsx             ← Revenue + payouts
│   │
│   ├── my-mentors/
│   │   ├── page.tsx                          ← Mentee dashboard
│   │   └── [relationshipId]/
│   │       ├── page.tsx                      ← Mentee-mentor workspace
│   │       ├── sessions/page.tsx
│   │       ├── notes/page.tsx
│   │       └── goals/page.tsx
│   │
│   ├── sessions/
│   │   └── [sessionId]/
│   │       ├── page.tsx                      ← Live session room
│   │       └── summary/page.tsx              ← Post-session summary
│   │
│   └── api/
│       └── mentors/
│           ├── route.ts                      ← GET list, POST become mentor
│           ├── [id]/
│           │   ├── route.ts                  ← GET/PUT/DELETE mentor
│           │   ├── reviews/route.ts          ← GET reviews, POST review
│           │   ├── availability/route.ts     ← GET available slots
│           │   └── book/route.ts             ← POST booking
│           ├── matching/route.ts             ← POST AI match quiz
│           ├── sessions/
│           │   ├── route.ts                  ← GET/POST sessions
│           │   ├── [id]/
│           │   │   ├── route.ts              ← GET/PUT session
│           │   │   ├── start/route.ts        ← POST start
│           │   │   ├── end/route.ts          ← POST end
│           │   │   ├── notes/route.ts        ← GET/POST notes
│           │   │   ├── goals/route.ts        ← GET/POST goals
│           │   │   ├── transcript/route.ts   ← GET transcript
│           │   │   └── summary/route.ts      ← GET AI summary
│           │   └── briefing/route.ts         ← POST get pre-session briefing
│           ├── ai/
│           │   ├── copilot/route.ts          ← POST in-session AI
│           │   └── summary/route.ts          ← POST generate summary
│           └── earnings/
│               ├── route.ts                  ← GET earnings
│               └── payout/route.ts           ← POST request payout
│
├── components/
│   └── mentors/
│       ├── hub/
│       │   ├── MentorHubHeader.tsx
│       │   ├── AIMatchBanner.tsx
│       │   ├── MentorStatsRow.tsx
│       │   ├── MentorFilters.tsx
│       │   ├── FeaturedMentorsCarousel.tsx
│       │   ├── MentorCard.tsx
│       │   ├── MentorListRow.tsx
│       │   └── EmptyMentorState.tsx
│       ├── profile/
│       │   ├── MentorProfileHero.tsx
│       │   ├── MentorAboutSection.tsx
│       │   ├── MentorExperienceSection.tsx
│       │   ├── MentorReviewsSection.tsx
│       │   ├── MentorPricingCard.tsx
│       │   ├── MentorAvailabilityCard.tsx
│       │   ├── MentorLanguagesCard.tsx
│       │   └── MentorResourcesCard.tsx
│       ├── booking/
│       │   ├── BookSessionModal.tsx
│       │   ├── SessionTypeStep.tsx
│       │   ├── DateTimeStep.tsx
│       │   ├── ContextStep.tsx
│       │   ├── BookingSummary.tsx
│       │   ├── PaymentForm.tsx
│       │   └── BookingConfirmation.tsx
│       ├── dashboard-mentor/
│       │   ├── MentorDashboardHeader.tsx
│       │   ├── MentorStatsTiles.tsx
│       │   ├── TodaysSessionsCard.tsx
│       │   ├── PendingRequestsCard.tsx
│       │   ├── ActiveMenteesCard.tsx
│       │   ├── RecentReviewsCard.tsx
│       │   ├── EarningsCard.tsx
│       │   └── QuickActionsCard.tsx
│       ├── dashboard-mentee/
│       │   ├── MyMentorsHeader.tsx
│       │   ├── RelationshipCard.tsx
│       │   ├── UpcomingSessionsList.tsx
│       │   ├── PastSessionsList.tsx
│       │   ├── GoalsTracker.tsx
│       │   └── MenteeProgressCard.tsx
│       ├── session-room/
│       │   ├── SessionRoomLayout.tsx
│       │   ├── VideoCallContainer.tsx
│       │   ├── VideoTile.tsx
│       │   ├── SessionTimer.tsx
│       │   ├── SessionControls.tsx
│       │   ├── SessionRightPanel.tsx
│       │   ├── SessionNotesPanel.tsx
│       │   ├── SessionGoalsPanel.tsx
│       │   ├── SessionFilesPanel.tsx
│       │   ├── SessionAIAssistant.tsx
│       │   ├── PreSessionBriefing.tsx
│       │   ├── SessionEndConfirm.tsx
│       │   └── PostSessionScreen.tsx
│       ├── become/
│       │   ├── MentorApplicationWizard.tsx
│       │   ├── MentorProfileStep.tsx
│       │   ├── MentorExpertiseStep.tsx
│       │   ├── MentorBioStep.tsx
│       │   ├── MentorPricingStep.tsx
│       │   ├── MentorAvailabilityStep.tsx
│       │   ├── MentorVerificationStep.tsx
│       │   └── MentorReviewStep.tsx
│       └── shared/
│           ├── MentorAvatar.tsx              ← Avatar with online indicator
│           ├── RatingStars.tsx               ← Star rating display
│           ├── SkillTag.tsx                  ← Skill chip
│           ├── AvailabilityBadge.tsx         ← "Available now"
│           ├── PriceTag.tsx                  ← "$50/hr"
│           └── SessionStatusBadge.tsx
│
└── lib/
    └── mentors/
        ├── types.ts                          ← All TypeScript interfaces
        ├── constants.ts                      ← Categories, skills, mock data
        ├── context.tsx                       ← MentorContext provider
        ├── api.ts                            ← API client functions
        ├── matching.ts                       ← AI matching logic
        ├── availability-utils.ts             ← Slot calculations
        └── pricing-utils.ts                  ← Pricing helpers
```

---

## 1.5 State Management

### Approach: React Context + useReducer (consistent with existing codebase)

### A. Mentor Context (Global per route group)

```typescript
interface MentorState {
  // Current user context
  currentRole: 'mentee' | 'mentor';
  isMentor: boolean;

  // Mentor Hub state
  mentors: Mentor[];
  mentorsLoading: boolean;
  filters: MentorFilters;
  searchQuery: string;
  sortBy: 'rating' | 'price' | 'experience';

  // Selected mentor (profile page)
  selectedMentor: Mentor | null;

  // Booking state
  bookingFlow: {
    isOpen: boolean;
    step: 1 | 2 | 3 | 4;
    sessionType: SessionType | null;
    selectedDate: string | null;
    selectedTime: string | null;
    context: string;
  };

  // Mentor Dashboard state (when in mentor mode)
  mentorDashboard: {
    todaysSessions: MentorshipSession[];
    pendingRequests: MentorshipSession[];
    activeMentees: MentorshipRelationship[];
    earnings: { thisMonth: number; total: number };
  };

  // Mentee Dashboard state
  menteeDashboard: {
    activeRelationships: MentorshipRelationship[];
    upcomingSessions: MentorshipSession[];
    pastSessions: MentorshipSession[];
  };
}

type MentorAction =
  | { type: 'SET_ROLE'; payload: 'mentee' | 'mentor' }
  | { type: 'LOAD_MENTORS'; payload: Mentor[] }
  | { type: 'SET_FILTERS'; payload: Partial<MentorFilters> }
  | { type: 'SELECT_MENTOR'; payload: Mentor }
  | { type: 'OPEN_BOOKING'; payload: { mentorId: string } }
  | { type: 'NEXT_BOOKING_STEP' }
  | { type: 'SET_BOOKING_DATA'; payload: Partial<BookingFlow> }
  | { type: 'CONFIRM_BOOKING'; payload: MentorshipSession }
  | { type: 'ACCEPT_REQUEST'; payload: string }
  | { type: 'DECLINE_REQUEST'; payload: string };
```

### B. Session Room State (Local per session)

Live session state is **separate** from MentorContext because it's high-frequency (notes sync, video state, AI updates):

```typescript
interface SessionRoomState {
  // Connection
  isConnected: boolean;
  participants: Participant[];
  localStream: MediaStream | null;
  remoteStreams: Record<string, MediaStream>;

  // Controls
  isMuted: boolean;
  isCameraOn: boolean;
  isScreenSharing: boolean;

  // Timer
  startedAt: number;
  durationSeconds: number;

  // Right panel
  activeTab: 'notes' | 'goals' | 'files' | 'ai';
  notes: SessionNote[];
  goals: SessionGoal[];
  files: SharedFile[];

  // AI Co-pilot
  aiSuggestions: AISuggestion[];
  aiIsThinking: boolean;
}
```

### C. Persistence Layer

| Data | Storage |
|------|---------|
| User role preference | `localStorage` (`mentor-mode`) |
| Filter preferences | `localStorage` (`mentor-filters`) |
| Draft notes (offline) | `localStorage` (`session-notes-draft`) |
| Session state | Server (PostgreSQL) |
| Live session updates | Redis pub/sub + WebSocket |

---

## 1.6 Tech Stack

### Frontend

| Technology | Purpose | Status |
|-----------|---------|--------|
| Next.js 16 | Framework | ✅ Existing |
| React 19 | UI library | ✅ Existing |
| TypeScript | Type safety | ✅ Existing |
| Tailwind CSS 4 | Styling | ✅ Existing |
| Lucide React | Icons | ✅ Existing |
| **Recharts** | Earnings charts, analytics | ❌ Add |
| **react-big-calendar** | Availability calendar | ❌ Add |
| **simple-peer** or **livekit-client** | WebRTC video | ❌ Add (Phase 2) |
| **date-fns** | Date utilities | ❌ Add |
| **@stripe/react-stripe-js** | Payment widget | ❌ Add (Phase 4) |

### Backend

| Technology | Purpose | Status |
|-----------|---------|--------|
| Next.js API Routes | API layer | ✅ Existing |
| Axios | HTTP client | ✅ Existing |
| **@anthropic-ai/sdk** | Claude (AI co-pilot, summaries) | ❌ Add |
| **openai** | Whisper transcription | ❌ Add |
| **stripe** | Payment processing | ❌ Add (Phase 4) |
| **livekit-server-sdk** | WebRTC server (or Daily.co) | ❌ Add (Phase 2) |
| **@aws-sdk/client-s3** | Recording storage (DO Spaces) | ❌ Add |
| **googleapis** | Google Calendar OAuth | ❌ Add (Phase 3) |
| **resend** | Transactional email | ❌ Add |

### External Services

| Service | Purpose | Pricing |
|---------|---------|---------|
| **LiveKit Cloud** (or Daily.co) | WebRTC video infrastructure | $0.004/min/participant |
| **Stripe** | Payment processing | 2.9% + $0.30 per transaction |
| **Anthropic Claude** | AI co-pilot, summaries | Per token |
| **OpenAI Whisper** | Speech-to-text | $0.006/min |
| **Resend** | Email | Free tier 100/day |
| **DigitalOcean Spaces** | Recording storage | $5/mo for 250GB |
| **Google Calendar API** | Calendar sync | Free |

---

## 1.7 Reusable Components from Home Screen

### Direct Reuse (No Modification)

| Component | Source | Use In Mentors |
|-----------|--------|----------------|
| `LayoutShell` | `layout/` | All pages |
| `Sidebar` | `layout/` | Add "Mentors" nav item |
| `HelpWidget` | `layout/` | All pages |
| `Modal` | `shared/` | Booking modal, confirmations |
| `SearchBar` | `shared/` | Mentor search |
| `NavigationTabs` | `shared/` | Profile sections, dashboard tabs |
| `Avatar` | `shared/` | Mentor photos, mentee photos |
| `StatCard` | `shared/` | Dashboard stat tiles |
| `ProgressBar` | `shared/` | Goal completion bars |
| `ProgressRing` | `shared/` | Skill levels in profile |
| `DonutChart` | `shared/` | Earnings breakdown |
| `DataTable` | `shared/` | Sessions list, mentees list |
| `TagPill` | `shared/` | Skills, categories, languages |
| `FilterChips` | `shared/` | Active filter indicators |
| `SortDropdown` | `shared/` | Sort mentors |
| `ViewToggle` | `shared/` | Grid/list for mentors |
| `Breadcrumb` | `shared/` | Navigation context |
| `ToggleSwitch` | `shared/` | Mentor mode toggle |
| `CalendarPicker` | `shared/` | Date selection in booking |

### Adapt with Modification

| Source Component | Adapt To | Notes |
|-----------------|----------|-------|
| `ContentCard` | `MentorCard` | Add rating, price, availability |
| `Leaderboard` | `FeaturedMentorsCarousel` | Top mentors display |
| `AIChatbotPanel` | `SessionAIAssistant` | Add session context |
| `CreateContentModal` | `BookSessionModal` | Multi-step modal pattern |
| `QuizStatsHeader` | `MentorDashboardHeader` | Stats display pattern |
| `InterviewCard` (peer-review) | `RelationshipCard` | Mentee-mentor relationship |
| `CourseChart` | `EarningsCard` | Bar chart for revenue |

### New from Scratch

| Component | Reason |
|-----------|--------|
| `VideoCallContainer` | WebRTC-specific, no existing pattern |
| `RatingStars` | Reusable star rating widget |
| `MentorAvailabilityCard` | Calendar with available slots |
| `PreSessionBriefing` | AI-generated mentee context modal |
| `SessionNotesPanel` | Real-time collaborative notes |

---

## 1.8 Data Models

```typescript
// ── Core Mentor Entity ──────────────────────────────────────

export type MentorStatus = 'pending_approval' | 'active' | 'paused' | 'suspended';
export type SessionType = 'quick_chat' | 'deep_dive' | 'subscription';
export type SessionStatus = 'requested' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
export type RelationshipStatus = 'active' | 'paused' | 'ended';

export interface Mentor {
  id: string;
  userId: string;

  // Identity
  name: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string;
  title: string;                       // "Senior UX Designer at Meta"
  company?: string;
  location: string;
  timezone: string;
  languages: string[];

  // Bio
  bio: string;                          // Long-form
  shortBio: string;                     // Card preview (1 line)
  yearsExperience: number;
  expertise: string[];                  // Skills/topics
  categories: string[];                 // "Design", "Engineering", "Career"

  // Pricing
  pricing: MentorPricing;

  // Stats
  rating: number;                       // 0-5
  reviewCount: number;
  totalSessions: number;
  responseTimeHours: number;
  completionRate: number;               // % of accepted requests

  // Status
  isFeatured: boolean;
  isAvailableNow: boolean;
  status: MentorStatus;

  // Related entities
  experience: WorkExperience[];
  education?: Education[];
  reviews: Review[];
  resources: RecommendedResource[];

  createdAt: string;
  approvedAt?: string;
}

export interface MentorPricing {
  quickChat: { duration: 30; price: number; currency: string };
  deepDive: { duration: 60; price: number; currency: string };
  subscription?: { monthlyPrice: number; sessionsPerMonth: number; currency: string };
  freeIntroSession: boolean;            // 15-min free intro
}

export interface WorkExperience {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
}

export interface Education {
  school: string;
  degree: string;
  field: string;
  graduationYear?: number;
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  reviewerColor: string;
  rating: number;
  text: string;
  sessionType: SessionType;
  createdAt: string;
  mentorReply?: string;
}

export interface RecommendedResource {
  type: 'course' | 'book' | 'video' | 'article' | 'podcast';
  title: string;
  url: string;
  description: string;
  icon: string;
}

// ── Sessions ────────────────────────────────────────────────

export interface MentorshipSession {
  id: string;
  mentorId: string;
  menteeId: string;
  relationshipId: string;
  type: SessionType;
  status: SessionStatus;

  // Scheduling
  scheduledStart: string;
  scheduledEnd: string;
  actualStart?: string;
  actualEnd?: string;
  durationMinutes: number;
  timezone: string;

  // Content
  topic: string;
  agenda?: string;
  menteeContext: string;                // What mentee filled in booking
  preBriefing?: PreSessionBriefing;     // AI-generated for mentor

  // Live session data
  videoRoomId?: string;
  recordingUrl?: string;
  transcriptUrl?: string;

  // Collaboration
  notes: SessionNote[];
  files: SharedFile[];
  goals: SessionGoal[];
  actionItems: ActionItem[];

  // Post-session
  rating?: number;
  feedback?: string;
  summary?: string;                     // AI-generated

  // Payment
  amountCharged: number;
  currency: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  stripePaymentIntentId?: string;

  createdAt: string;
}

export interface SessionNote {
  id: string;
  sessionId: string;
  authorId: string;
  authorName: string;
  content: string;
  isShared: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SessionGoal {
  id: string;
  sessionId: string;
  text: string;
  completed: boolean;
  completedAt?: string;
  dueDate?: string;
}

export interface ActionItem {
  id: string;
  text: string;
  assignedTo: 'mentor' | 'mentee';
  dueDate?: string;
  completed: boolean;
}

export interface SharedFile {
  id: string;
  sessionId: string;
  uploadedBy: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string;
}

export interface PreSessionBriefing {
  recentCourses: string[];
  weakAreas: { topic: string; score: number }[];
  strongAreas: { topic: string; score: number }[];
  suggestedTopics: string[];
  pastSessionsCount: number;
  goalsToReview: SessionGoal[];
}

// ── Relationships ──────────────────────────────────────────

export interface MentorshipRelationship {
  id: string;
  mentorId: string;
  menteeId: string;
  status: RelationshipStatus;
  startedAt: string;
  endedAt?: string;
  totalSessions: number;
  upcomingSession?: MentorshipSession;
  lastSession?: MentorshipSession;
  goals: SessionGoal[];
  customLearningPathId?: string;        // Mentor-built learning path
  notes: string;                        // Long-running mentor notes
}

// ── Availability ────────────────────────────────────────────

export interface AvailabilitySlot {
  mentorId: string;
  dayOfWeek: number;                    // 0-6
  startTime: string;                    // "09:00"
  endTime: string;                      // "12:00"
  timezone: string;
}

export interface BookingSlot {
  mentorId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

// ── Earnings ────────────────────────────────────────────────

export interface MentorEarnings {
  mentorId: string;
  totalEarned: number;
  totalPaidOut: number;
  pendingBalance: number;
  currency: string;
  thisMonth: number;
  lastMonth: number;
  byMonth: { month: string; amount: number }[];
}

// ── AI Match Quiz ──────────────────────────────────────────

export interface AIMatchQuizAnswer {
  goal: 'career_growth' | 'skill_development' | 'job_search' | 'career_pivot' | 'leadership';
  experience: 'beginner' | 'intermediate' | 'advanced';
  budget: 'free' | 'budget' | 'mid' | 'premium';
  timeCommitment: 'one_time' | 'monthly' | 'weekly';
  preferredCategories: string[];
  language: string;
}
```

---

# STEP 2 — DESIGN LOGIC

## 2.1 Card vs List Approach

**Recommendation: Both, with Grid as default**

| View | When To Use | Why |
|------|------------|-----|
| **Grid (Cards)** — Default | Discovery, browsing | Visual identity (avatars, colors), better for emotional decisions |
| **List (Rows)** | Comparing many mentors | Scannable, sortable, more info-dense |

User can toggle between them via the existing `ViewToggle` component. Preference saved in `localStorage`.

## 2.2 Smart Grouping Logic

On `/mentors` hub, mentors auto-grouped:

```
┌── ⭐ Featured       (admin-curated, top 5)
├── 🔥 Trending       (most booked this week)
├── ✨ AI Recommended (based on mentee's profile)
├── 🆕 New Mentors    (joined in last 30 days)
└── 📚 All Mentors    (paginated grid)
```

## 2.3 Pagination Strategy

| Documents | Strategy |
|-----------|----------|
| <50 mentors | Show all, no pagination |
| 50-200 | "Load More" button at bottom |
| 200+ | Infinite scroll + virtualization |

## 2.4 Performance Considerations

| Metric | Target |
|--------|--------|
| First paint | <500ms |
| Time to interactive | <1s |
| Mentor card render | <50ms |
| Search debounce | 300ms |
| Filter update | <100ms |

### Optimization Strategies

| Strategy | Implementation |
|----------|---------------|
| **Code splitting** | Each section (hub/dashboard/session-room) is its own bundle |
| **Image optimization** | Next.js `<Image>` with lazy loading |
| **Server components** | Mentor list uses RSC for initial fetch |
| **Memoization** | `useMemo` for filtered/sorted lists |
| **Optimistic UI** | Booking, accept/decline updates instantly |
| **Prefetch on hover** | Prefetch profile route when hovering card |
| **WebSocket fallback** | Long-polling if WebSocket fails (sessions) |
| **Recording compression** | H.264 + Opus, streaming upload |

## 2.5 Responsive Design

| Breakpoint | Mentor Hub | Dashboard | Session Room |
|-----------|-----------|-----------|--------------|
| Desktop (1440+) | 3-col grid | 8/4 split | Large video + side panel |
| Laptop (1024) | 3-col grid | 8/4 split | Medium video + side panel |
| Tablet (768) | 2-col grid | 1-col stack | Hidden sidebar, swipeable |
| Mobile (375) | 1-col list | 1-col stack | Full-screen video, modal panel |

## 2.6 Empty States

| Page | Empty State Design |
|------|-------------------|
| Mentor Hub (no results) | Illustration + "No mentors match. Try adjusting filters." |
| Mentor Dashboard (no sessions) | "Your first session awaits! Set availability to start." |
| My Mentors (no relationships) | "Start your mentorship journey. Browse mentors →" |
| Earnings (no income yet) | "Complete your first session to start earning." |

## 2.7 Loading States

| Component | Loading Pattern |
|-----------|----------------|
| Mentor cards | Skeleton with avatar placeholder + text bars |
| Profile page | Hero skeleton + 3 column layout placeholders |
| Session room | "Connecting to video..." with spinner |
| AI summary | Streaming text appearance (token by token) |

---

# STEP 3 — BACKEND REQUIREMENTS

## 3.1 API Endpoints

### Mentor Discovery & Profile

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/mentors` | List mentors (paginated, filtered) |
| `GET` | `/api/mentors/[id]` | Get single mentor profile |
| `GET` | `/api/mentors/[id]/reviews` | Get reviews (paginated) |
| `GET` | `/api/mentors/[id]/availability` | Get available slots (next 14 days) |
| `POST` | `/api/mentors/matching` | AI Match quiz → recommendations |
| `GET` | `/api/mentors/categories` | List all categories |
| `GET` | `/api/mentors/featured` | Get featured mentors |

### Query Parameters for `/api/mentors`

```typescript
GET /api/mentors?
  category=design&
  skills=ux,figma&
  minPrice=20&
  maxPrice=100&
  language=en&
  availability=this_week&
  sort=rating&
  order=desc&
  page=1&
  limit=20
```

### Mentor Application & Profile Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/mentors/become` | Submit mentor application |
| `GET` | `/api/mentors/me` | Get current user's mentor profile |
| `PUT` | `/api/mentors/me` | Update mentor profile |
| `PUT` | `/api/mentors/me/availability` | Update availability slots |
| `PUT` | `/api/mentors/me/pricing` | Update pricing tiers |
| `POST` | `/api/mentors/me/pause` | Pause mentor account |
| `POST` | `/api/mentors/me/resume` | Resume mentor account |

### Booking & Sessions

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/mentors/sessions/book` | Create booking (with payment) |
| `GET` | `/api/mentors/sessions` | List sessions (filter by role) |
| `GET` | `/api/mentors/sessions/[id]` | Get session details |
| `POST` | `/api/mentors/sessions/[id]/accept` | Mentor accepts booking |
| `POST` | `/api/mentors/sessions/[id]/decline` | Mentor declines booking |
| `POST` | `/api/mentors/sessions/[id]/cancel` | Cancel session (with refund) |
| `POST` | `/api/mentors/sessions/[id]/reschedule` | Reschedule session |
| `POST` | `/api/mentors/sessions/[id]/start` | Start session (creates video room) |
| `POST` | `/api/mentors/sessions/[id]/end` | End session (triggers post-processing) |
| `POST` | `/api/mentors/sessions/[id]/review` | Submit review after session |

### Session Collaboration (Real-time)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/mentors/sessions/[id]/notes` | Get all notes |
| `POST` | `/api/mentors/sessions/[id]/notes` | Add note |
| `PUT` | `/api/mentors/sessions/[id]/notes/[noteId]` | Update note |
| `DELETE` | `/api/mentors/sessions/[id]/notes/[noteId]` | Delete note |
| `GET` | `/api/mentors/sessions/[id]/goals` | Get session goals |
| `POST` | `/api/mentors/sessions/[id]/goals` | Add goal |
| `PUT` | `/api/mentors/sessions/[id]/goals/[goalId]` | Toggle complete |
| `GET` | `/api/mentors/sessions/[id]/files` | List shared files |
| `POST` | `/api/mentors/sessions/[id]/files` | Upload file |

### AI-Powered Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/mentors/sessions/[id]/briefing` | Generate pre-session briefing for mentor |
| `POST` | `/api/mentors/sessions/[id]/ai/copilot` | Get AI suggestion during session |
| `POST` | `/api/mentors/sessions/[id]/ai/summary` | Generate post-session summary |
| `POST` | `/api/mentors/sessions/[id]/transcribe` | Transcribe recording (Whisper) |
| `POST` | `/api/mentors/matching` | AI mentor recommendations from quiz |

### Relationships

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/mentors/relationships` | List mentee's mentor relationships |
| `GET` | `/api/mentors/relationships/[id]` | Get relationship details |
| `PUT` | `/api/mentors/relationships/[id]` | Update relationship goals/notes |
| `POST` | `/api/mentors/relationships/[id]/end` | End relationship |

### Earnings & Payouts (Phase 4)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/mentors/earnings` | Get earnings summary |
| `GET` | `/api/mentors/earnings/transactions` | List all transactions |
| `POST` | `/api/mentors/earnings/payout` | Request payout |
| `POST` | `/api/mentors/payment/intent` | Create Stripe payment intent |
| `POST` | `/api/mentors/payment/webhook` | Stripe webhook handler |

### Real-time WebSocket Events

| Event | Direction | Payload |
|-------|-----------|---------|
| `session.note.added` | server → clients | `{ note: SessionNote }` |
| `session.note.updated` | server → clients | `{ note: SessionNote }` |
| `session.goal.toggled` | server → clients | `{ goalId, completed }` |
| `session.file.uploaded` | server → clients | `{ file: SharedFile }` |
| `session.user.joined` | server → clients | `{ userId }` |
| `session.user.left` | server → clients | `{ userId }` |
| `session.ai.suggestion` | server → mentor | `{ suggestion }` |
| `mentor.request.received` | server → mentor | `{ session }` |

## 3.2 Database Schema

```sql
-- Mentors
CREATE TABLE mentors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(255),
  company VARCHAR(255),
  location VARCHAR(100),
  timezone VARCHAR(50),
  languages TEXT[],
  bio TEXT,
  short_bio VARCHAR(255),
  years_experience INT,
  expertise TEXT[],
  categories TEXT[],
  rating DECIMAL(3,2) DEFAULT 0,
  review_count INT DEFAULT 0,
  total_sessions INT DEFAULT 0,
  response_time_hours INT,
  completion_rate DECIMAL(5,2),
  is_featured BOOLEAN DEFAULT FALSE,
  status VARCHAR(20) DEFAULT 'pending_approval',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ
);

CREATE INDEX idx_mentors_status ON mentors(status);
CREATE INDEX idx_mentors_categories ON mentors USING GIN(categories);
CREATE INDEX idx_mentors_expertise ON mentors USING GIN(expertise);
CREATE INDEX idx_mentors_rating ON mentors(rating DESC);

-- Mentor Pricing
CREATE TABLE mentor_pricing (
  mentor_id UUID REFERENCES mentors(id) ON DELETE CASCADE,
  session_type VARCHAR(20),
  duration_minutes INT,
  price DECIMAL(10,2),
  currency VARCHAR(3) DEFAULT 'USD',
  PRIMARY KEY (mentor_id, session_type)
);

-- Mentor Availability
CREATE TABLE mentor_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID REFERENCES mentors(id) ON DELETE CASCADE,
  day_of_week INT,                       -- 0-6
  start_time TIME,
  end_time TIME,
  timezone VARCHAR(50)
);

-- Mentor Experience
CREATE TABLE mentor_experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID REFERENCES mentors(id) ON DELETE CASCADE,
  company VARCHAR(255),
  role VARCHAR(255),
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN DEFAULT FALSE,
  description TEXT,
  display_order INT
);

-- Sessions
CREATE TABLE mentorship_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID NOT NULL REFERENCES mentors(id),
  mentee_id UUID NOT NULL REFERENCES users(id),
  relationship_id UUID REFERENCES mentorship_relationships(id),
  session_type VARCHAR(20),
  status VARCHAR(20) DEFAULT 'requested',
  scheduled_start TIMESTAMPTZ,
  scheduled_end TIMESTAMPTZ,
  actual_start TIMESTAMPTZ,
  actual_end TIMESTAMPTZ,
  duration_minutes INT,
  timezone VARCHAR(50),
  topic VARCHAR(500),
  agenda TEXT,
  mentee_context TEXT,
  video_room_id VARCHAR(255),
  recording_url TEXT,
  transcript_url TEXT,
  summary TEXT,                          -- AI-generated
  rating INT,
  feedback TEXT,
  amount_charged DECIMAL(10,2),
  currency VARCHAR(3),
  payment_status VARCHAR(20),
  stripe_payment_intent_id VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sessions_mentor ON mentorship_sessions(mentor_id, scheduled_start);
CREATE INDEX idx_sessions_mentee ON mentorship_sessions(mentee_id, scheduled_start);
CREATE INDEX idx_sessions_status ON mentorship_sessions(status);

-- Session Notes
CREATE TABLE session_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES mentorship_sessions(id) ON DELETE CASCADE,
  author_id UUID REFERENCES users(id),
  content TEXT,
  is_shared BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Session Goals
CREATE TABLE session_goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES mentorship_sessions(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  due_date DATE
);

-- Session Files
CREATE TABLE session_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES mentorship_sessions(id) ON DELETE CASCADE,
  uploaded_by UUID REFERENCES users(id),
  file_name VARCHAR(255),
  file_url TEXT,
  file_size BIGINT,
  mime_type VARCHAR(100),
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews
CREATE TABLE mentor_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID REFERENCES mentors(id) ON DELETE CASCADE,
  session_id UUID REFERENCES mentorship_sessions(id),
  reviewer_id UUID REFERENCES users(id),
  rating INT CHECK (rating BETWEEN 1 AND 5),
  text TEXT,
  mentor_reply TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Relationships (long-term mentor-mentee)
CREATE TABLE mentorship_relationships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID REFERENCES mentors(id),
  mentee_id UUID REFERENCES users(id),
  status VARCHAR(20) DEFAULT 'active',
  started_at TIMESTAMPTZ DEFAULT NOW(),
  ended_at TIMESTAMPTZ,
  total_sessions INT DEFAULT 0,
  custom_learning_path_id UUID,
  notes TEXT,
  UNIQUE(mentor_id, mentee_id)
);

-- Earnings & Payouts
CREATE TABLE mentor_earnings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID REFERENCES mentors(id),
  session_id UUID REFERENCES mentorship_sessions(id),
  gross_amount DECIMAL(10,2),
  platform_fee DECIMAL(10,2),
  net_amount DECIMAL(10,2),
  currency VARCHAR(3),
  status VARCHAR(20),                    -- 'pending', 'available', 'paid_out'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE mentor_payouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id UUID REFERENCES mentors(id),
  amount DECIMAL(10,2),
  currency VARCHAR(3),
  stripe_payout_id VARCHAR(255),
  status VARCHAR(20),
  requested_at TIMESTAMPTZ DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);
```

## 3.3 Storage Considerations

| Asset Type | Storage |
|-----------|---------|
| Mentor avatars | DigitalOcean Spaces + CDN |
| Session recordings | DigitalOcean Spaces (encrypted) |
| Transcripts | PostgreSQL (text) + Spaces (full file) |
| Shared files | DigitalOcean Spaces |
| AI summaries | PostgreSQL `summary` column |

## 3.4 Caching Strategy

```
Browser cache (5 min) → CDN (1 min) → Redis (10 min) → PostgreSQL
```

| Data | Cache TTL |
|------|-----------|
| Mentor list | 5 min |
| Mentor profile | 10 min |
| Availability slots | 1 min (volatile) |
| Reviews | 30 min |
| User session | Forever (until logout) |

---

# STEP 4 — ENHANCEMENTS

## 4.1 Phase 1 Enhancements (MVP)

| Feature | Description |
|---------|-------------|
| **AI Mentor Match Quiz** | 5-question quiz → personalized top 5 recommendations |
| **Featured carousel** | Admin-curated top mentors |
| **Smart filters** | Dynamic filter chips based on selections |
| **Free intro session** | 15-min free trial with each mentor |
| **Mentor verification badge** | "Verified" badge for vetted mentors |

## 4.2 Phase 2 Enhancements (Sessions)

| Feature | Description |
|---------|-------------|
| **Pre-session briefing** | AI generates "what mentee needs" summary for mentor |
| **Real-time AI co-pilot** | Claude suggests questions, action items during call |
| **Auto-transcription** | Whisper transcribes session in real-time |
| **AI session summary** | Post-session Claude summary + action items |
| **Mentor-built learning paths** | Mentor creates custom path for their mentee |
| **Goal tracking dashboard** | Visualize mentee progress on goals |
| **Session recording** | Record + replay (with consent) |

## 4.3 Phase 3 Enhancements (Advanced)

| Feature | Description |
|---------|-------------|
| **Group mentoring** | One mentor, multiple mentees in same session |
| **Mentor circles** | Cohort-based mentoring (4-6 mentees) |
| **Live workshop mode** | Mentor hosts live workshops (1-many) |
| **Anonymous Q&A** | Mentees can ask questions anonymously |
| **Reverse mentoring** | Junior mentors senior on new tech/trends |
| **Peer mentoring** | Mentees mentor each other |
| **Mentor matching ML** | Learn from successful pairs to improve matching |
| **Session highlights reel** | AI auto-generates 2-min highlights from session |

## 4.4 Phase 4 Enhancements (Engagement)

| Feature | Description |
|---------|-------------|
| **Mentorship streaks** | Gamification: track consecutive weeks of sessions |
| **Achievement badges** | "First session", "10 sessions", "5-star streak" |
| **Mentor leaderboard** | Top mentors by hours, sessions, ratings |
| **Mentee progress wall** | Public sharing of milestones |
| **Mentorship certificates** | LinkedIn-shareable certificates after milestones |
| **Anniversary reminders** | Celebrate mentorship anniversaries |

## 4.5 Phase 5 Enhancements (Enterprise)

| Feature | Description |
|---------|-------------|
| **Org-wide mentor program** | Companies invite all employees, set up internal mentors |
| **Manager dashboards** | Track team's mentorship engagement |
| **Skills gap analysis** | Identify org-wide skill gaps → recommend mentors |
| **Mentorship ROI reports** | Measure business impact (promotions, retention) |
| **Custom evaluation rubrics** | Org-specific mentor criteria |
| **API access** | Embed mentor matching in HR systems |
| **SAML/SSO** | Enterprise authentication |

## 4.6 Differentiators vs Competitors

| Feature | Trenning | Qooper | Together | MentorCruise |
|---------|----------|--------|----------|--------------|
| **AI Co-pilot during sessions** | ✅ | ❌ | ❌ | ❌ |
| **Pre-session AI briefing** | ✅ | ❌ | ❌ | ❌ |
| **Course-grounded mentoring** | ✅ | ❌ | ❌ | ❌ |
| **LMS integration** | ✅ | ❌ | ⚠️ Limited | ❌ |
| **AI session summaries** | ✅ | ❌ | ❌ | ❌ |
| **Mentor-built learning paths** | ✅ | ❌ | ❌ | ❌ |
| **Adaptive matching** | ✅ | ⚠️ Basic | ✅ | ✅ |
| **Group mentoring** | ⚠️ Phase 3 | ✅ | ✅ | ❌ |
| **In-app video** | ✅ | ✅ | ✅ | ❌ (uses Zoom) |

## 4.7 Monetization Models

| Model | Description | Target |
|-------|-------------|--------|
| **Pay per session** | $25 (30min) / $50 (60min) | Casual mentees |
| **Subscription** | $200/mo for 4 sessions/mo with same mentor | Committed learners |
| **Free intro** | 15-min free first session per mentor | Trial conversion |
| **Org plan** | Per-seat pricing for companies | Enterprise |
| **Platform fee** | 15% commission on each session | Trenning revenue |
| **Premium mentors** | Higher commission, top placement | Featured mentors |

## 4.8 Security & Privacy

| Concern | Mitigation |
|---------|-----------|
| Recording consent | Both parties must consent before recording |
| Data privacy | GDPR-compliant, EU data residency option |
| Financial security | PCI-DSS via Stripe, no card data on our servers |
| Identity verification | KYC for high-paying mentors |
| Content moderation | AI flags inappropriate session content |
| Background checks | Optional for enterprise mentors |

---

## Implementation Phases Summary

| Phase | Duration | Key Features |
|-------|----------|--------------|
| **Phase 1: MVP** | 2 weeks | Browse, profile, booking, mentor dashboard, mentee dashboard |
| **Phase 2: Live Sessions** | 2 weeks | Video room, shared notes, goals, files |
| **Phase 3: AI Magic** | 2 weeks | AI matching, briefings, transcripts, summaries, co-pilot |
| **Phase 4: Monetization** | 2 weeks | Stripe, earnings, payouts, subscription |
| **Phase 5: Advanced** | 2-4 weeks | Group sessions, gamification, enterprise |

**Total MVP timeline: 4 weeks (Phase 1 + 2)**
**Production-ready: 8 weeks (Phase 1-4)**
**Full feature set: 12 weeks (all phases)**

---

## Sources

- [Trenning V2 — Fikri Studio (Behance)](https://www.behance.net/gallery/202271645/Trenning-V2-SaaS-Learning-Management-System-(LMS))
- [Top Mentoring Platforms 2026 — Qooper](https://www.qooper.io/blog/top-10-online-mentoring-platforms)
- [Together Mentoring](https://www.togetherplatform.com/)
- [MentorCruise](https://mentorcruise.com/)
- [Best Mentoring Software 2026 — Gartner](https://www.gartner.com/reviews/market/mentoring-software)

---

*End of Execution Plan — Awaiting Approval*
