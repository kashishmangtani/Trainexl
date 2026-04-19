# Trenning — AI Peer Review & Mock Interview System
## Comprehensive Execution Plan

> **Version:** 1.0
> **Author:** Senior AI Product Architect
> **Date:** April 2026
> **Status:** PLANNING — Awaiting Approval

---

## Table of Contents

- [Step 0 — Ideation: Parameters, Metrics & Innovations](#step-0--ideation)
- [Step 1 — System Architecture & Planning](#step-1--system-architecture--planning)
- [Step 2 — AI Model Selection & Justification](#step-2--ai-model-selection--justification)
- [Step 3 — Parameter Framework & Scoring System](#step-3--parameter-framework--scoring-system)
- [Step 4 — Enhancements & Differentiators](#step-4--enhancements--differentiators)

---

# STEP 0 — IDEATION

## 0.1 Extended Evaluation Parameters

Beyond the baseline four (Psychometry, Productivity, Mannerism & Confidence, Skills), here are **16 additional parameters** organized in a Play Store rating system:

### Universal Parameters (Apply to ALL interviews)

| # | Parameter | What It Measures | Detection Method |
|---|-----------|-----------------|-----------------|
| 1 | **Communication Clarity** | Articulation, vocabulary range, sentence structure | Speech-to-text + NLP analysis |
| 2 | **Critical Thinking** | Logical reasoning, problem decomposition, analytical depth | Answer structure analysis via LLM |
| 3 | **Emotional Intelligence (EQ)** | Empathy signals, self-awareness, social awareness | Facial emotion + tone analysis |
| 4 | **Adaptability** | Response to unexpected questions, pivot ability | Adaptive questioning engine tracking |
| 5 | **Engagement Level** | Active listening signals, eye contact consistency, head nods | Vision model + posture tracking |
| 6 | **Stress Resilience** | Performance under pressure, composure during hard questions | Heart rate proxy (facial flush), voice tremor, pause patterns |
| 7 | **Time Management** | Answer conciseness, staying on-topic, not over-elaborating | Response duration + relevance scoring |
| 8 | **Self-Awareness** | Acknowledging gaps, honest self-assessment | LLM semantic analysis of introspective answers |
| 9 | **Leadership Indicators** | Decision-making language, ownership language ("I led", "I decided") | NLP keyword + sentiment analysis |
| 10 | **Cultural Fit** | Values alignment, team collaboration signals | Contextual LLM scoring against company values |

### Course/Job-Specific Parameters (Configurable per interview)

| # | Parameter | Applies To | Detection Method |
|---|-----------|-----------|-----------------|
| 11 | **Technical Depth** | Engineering, Medical, Legal roles | Domain-specific LLM evaluation with rubrics |
| 12 | **Creative Thinking** | Design, Marketing, Product roles | Novelty scoring of ideas via LLM |
| 13 | **Sales Acumen** | Sales, BD roles | Persuasion indicators, closing language patterns |
| 14 | **Teaching Ability** | Education, Training roles | Explanation clarity, analogy usage, scaffolding |
| 15 | **Compliance Awareness** | Finance, Healthcare, Legal | Regulatory reference accuracy |
| 16 | **Customer Empathy** | Support, UX, Product roles | User-centric language scoring |

---

## 0.2 Advanced Evaluation Metrics

### Hidden Behavioral Signals

| Signal | Description | AI Detection Method |
|--------|-------------|-------------------|
| **Micro-expressions** | Fleeting facial expressions (0.04-0.2s) revealing true emotions | MediaPipe face mesh @ 30fps + emotion classifier |
| **Gaze Aversion Patterns** | Looking away during specific topics (deception/uncertainty indicator) | Eye tracking via iris landmark detection |
| **Speech Disfluencies** | "Um", "uh", filler words, false starts | Whisper transcription + filler word counter |
| **Response Latency** | Time between question end and answer start | Timestamp analysis (optimal: 1-3 seconds) |
| **Vocal Pitch Variation** | Monotone vs. dynamic speaking | FFT analysis on audio stream |
| **Posture Shifts** | Leaning forward (engagement) vs. leaning back (disengagement) | MediaPipe pose estimation |
| **Hand Gestures** | Illustrative gestures (positive) vs. self-soothing (anxiety) | Hand landmark tracking |
| **Blink Rate** | Increased blink rate correlates with cognitive load | Eye blink detection via face mesh |
| **Smile Authenticity** | Duchenne smile (genuine) vs. social smile (forced) | AU detection (Action Units 6+12 vs. 12 only) |
| **Verbal Mirroring** | Candidate adopting interviewer's language patterns | NLP similarity scoring |

### AI-Based Scoring Models

| Model | Purpose | Architecture |
|-------|---------|-------------|
| **Composite Interview Score (CIS)** | Single 0-100 score aggregating all parameters | Weighted ensemble with learnable weights |
| **Behavioral Consistency Index (BCI)** | Measures alignment between verbal and non-verbal signals | Cross-modal agreement scoring |
| **Growth Trajectory Predictor (GTP)** | Predicts improvement potential based on patterns | Regression model on historical interview data |
| **Role Fit Matrix (RFM)** | Radar chart matching candidate profile to role requirements | Cosine similarity between candidate vector and role vector |

---

## 0.3 Innovative Features & Enhancements

### Real-Time Features

| Feature | Description |
|---------|-------------|
| **Live Coaching Mode** | During practice interviews, subtle real-time hints appear (e.g., "Slow down", "Make eye contact") |
| **Adaptive Difficulty** | AI adjusts question difficulty based on performance — gets harder when candidate excels, easier when struggling |
| **Dynamic Follow-ups** | AI generates follow-up questions based on answer gaps or interesting points |
| **Confidence Meter** | Real-time visual indicator showing AI's assessment of candidate confidence |

### Post-Interview Features

| Feature | Description |
|---------|-------------|
| **Emotion Timeline** | Moment-by-moment emotion graph overlaid on interview recording |
| **Answer Replay with Annotations** | Mentor can replay specific answers with AI-generated annotations |
| **Peer Benchmarking** | Compare performance against anonymized cohort averages |
| **Improvement Roadmap** | AI generates personalized 30/60/90 day improvement plan |
| **Interview Highlights Reel** | Auto-generated 2-min "best moments" compilation |

### Gamification

| Element | Implementation |
|---------|---------------|
| **Interview Streaks** | Track consecutive days of practice |
| **Achievement Badges** | "First Interview", "Confidence Master", "Technical Guru", "Perfect Eye Contact" |
| **Skill Trees** | Visual progression map showing skill development across parameters |
| **Leaderboard** | Optional peer ranking (opt-in only, privacy-first) |
| **XP System** | Points for completing interviews, improving scores, peer reviews given |

### Collaboration Features

| Feature | Description |
|---------|-------------|
| **Mentor Review Queue** | Mentors get assigned interviews to review with priority scoring |
| **Calibration Sessions** | Multiple mentors rate same interview, system identifies scoring drift |
| **Comment Threads** | Mentors can leave timestamped comments on interview recordings |
| **Shared Rubrics** | Organization-wide evaluation criteria templates |

---

# STEP 1 — SYSTEM ARCHITECTURE & PLANNING

## 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js 16 + React 19)                     │
│                                                                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────────────────────┐│
│  │  INTERVIEW ROOM   │  │ PERFORMANCE      │  │ MENTOR REVIEW              ││
│  │  ┌─────────────┐  │  │ DASHBOARD        │  │ PANEL                      ││
│  │  │ AI Avatar   │  │  │ ┌──────────────┐ │  │ ┌──────────────────────┐  ││
│  │  │ (Video)     │  │  │ │ Score Cards  │ │  │ │ Video Replay         │  ││
│  │  └─────────────┘  │  │ │ Charts       │ │  │ │ + Annotations        │  ││
│  │  ┌─────────────┐  │  │ │ Timeline     │ │  │ │ + Notes              │  ││
│  │  │ Candidate   │  │  │ │ Breakdown    │ │  │ │ + Scoring Override   │  ││
│  │  │ Camera Feed │  │  │ └──────────────┘ │  │ └──────────────────────┘  ││
│  │  └─────────────┘  │  └──────────────────┘  └────────────────────────────┘│
│  └──────────────────┘                                                       │
│                                                                             │
│                    WebRTC (Camera/Mic) + WebSocket (Real-time)               │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                    ┌──────────────────┼──────────────────┐
                    ▼                  ▼                  ▼
          ┌─────────────┐    ┌──────────────┐    ┌──────────────┐
          │ Interview    │    │ AI Pipeline  │    │ Report       │
          │ Orchestrator │    │ Service      │    │ Generator    │
          │ (WebSocket)  │    │ (AI APIs)    │    │ (Batch)      │
          └──────┬──────┘    └──────┬───────┘    └──────┬───────┘
                 │                  │                    │
     ┌───────────┼──────────────────┼────────────────────┤
     ▼           ▼                  ▼                    ▼
┌─────────┐ ┌──────────┐ ┌──────────────────┐ ┌──────────────┐
│ PostgreSQL│ │ Redis    │ │ External AI APIs │ │ Object Store │
│ (Sessions,│ │ (RT State│ │ Claude, Whisper, │ │ (Recordings, │
│  Scores,  │ │  Queue)  │ │ ElevenLabs,     │ │  Reports)    │
│  Reports) │ │          │ │ MediaPipe)      │ │              │
└───────────┘ └──────────┘ └──────────────────┘ └──────────────┘
```

## 1.2 Interview Flow — Step by Step

### Phase 1: Setup (Pre-Interview)

```
1. Mentor creates interview:
   ├── Selects interview type (Technical / Behavioral / HR / Custom)
   ├── Chooses course/role context
   ├── Sets duration (15/30/45/60 min)
   ├── Configures parameters to evaluate
   ├── Selects difficulty level (Beginner / Intermediate / Advanced / Adaptive)
   └── Optionally uploads job description / course material for context

2. System generates question bank:
   ├── LLM generates 20-30 questions based on context
   ├── Questions tagged by difficulty, category, parameter
   └── Follow-up question trees pre-generated

3. Interview link/session created:
   └── Candidate receives notification/link
```

### Phase 2: Interview Room (Live Session)

```
4. Candidate enters interview room:
   ├── Camera + microphone permission requested
   ├── System checks: lighting, audio quality, internet speed
   ├── Brief calibration (30s of neutral face/voice baseline)
   └── AI avatar introduces itself and explains the process

5. Interview loop (per question):
   ├── AI avatar asks question (TTS + animated avatar)
   ├── Candidate responds (camera + mic recording)
   │   ├── Real-time: face mesh analysis (30fps)
   │   ├── Real-time: audio features extraction
   │   └── Real-time: speech-to-text transcription
   ├── AI evaluates response:
   │   ├── Answer quality (relevance, depth, structure)
   │   ├── Behavioral signals (confidence, engagement)
   │   └── Decides: follow-up / next question / adjust difficulty
   └── AI avatar provides acknowledgment / transitions

6. Closing:
   ├── AI avatar thanks candidate
   ├── Brief self-assessment prompt (How do you think you did?)
   └── Session ends, recording saved
```

### Phase 3: Analysis (Post-Interview)

```
7. Batch analysis pipeline:
   ├── Full transcription finalized (Whisper)
   ├── Frame-by-frame behavioral analysis
   ├── Cross-modal consistency scoring
   └── Composite scores calculated

8. Report generation:
   ├── Parameter-wise scores (radar chart)
   ├── Strengths & weaknesses summary
   ├── Improvement recommendations
   ├── Emotion timeline
   ├── Key moments highlighted
   └── Peer benchmark comparison

9. Mentor review:
   ├── Mentor views report + recording
   ├── Can override AI scores
   ├── Adds notes/feedback
   └── Shares report with candidate (optional)
```

## 1.3 Component Breakdown

### Frontend Components

```
src/app/peer-review/
├── page.tsx                              # Interview hub (list/create)
├── create/page.tsx                       # Create new interview session
├── [sessionId]/
│   ├── page.tsx                          # Interview room (live)
│   ├── report/page.tsx                   # Performance report
│   └── review/page.tsx                   # Mentor review panel

src/components/peer-review/
├── setup/
│   ├── InterviewTypeSelector.tsx         # Choose interview type
│   ├── ParameterConfigurator.tsx         # Select evaluation parameters
│   ├── DifficultySelector.tsx            # Set difficulty level
│   ├── DurationPicker.tsx               # Set interview duration
│   └── ContextUploader.tsx              # Upload JD/course material
├── room/
│   ├── InterviewRoom.tsx                 # Main interview room container
│   ├── AIAvatarVideo.tsx                 # AI avatar display (HeyGen/D-ID)
│   ├── CandidateCamera.tsx              # Candidate webcam feed
│   ├── QuestionDisplay.tsx              # Current question overlay
│   ├── RealTimeFeedback.tsx             # Live coaching hints (practice mode)
│   ├── InterviewTimer.tsx               # Countdown timer
│   ├── InterviewControls.tsx            # Pause/End/Skip controls
│   └── SystemCheckOverlay.tsx           # Pre-interview hardware check
├── report/
│   ├── PerformanceDashboard.tsx          # Main report view
│   ├── ScoreRadarChart.tsx              # Radar chart of all parameters
│   ├── ParameterScoreCard.tsx           # Individual parameter detail
│   ├── EmotionTimeline.tsx              # Emotion graph over time
│   ├── AnswerBreakdown.tsx              # Per-question analysis
│   ├── BehavioralInsights.tsx           # Non-verbal analysis summary
│   ├── ImprovementRoadmap.tsx           # AI-generated improvement plan
│   ├── PeerBenchmark.tsx                # Comparison with cohort
│   └── ExportReportButton.tsx           # Export as PDF
├── review/
│   ├── MentorReviewPanel.tsx            # Full mentor review interface
│   ├── VideoReplayWithAnnotations.tsx   # Annotated video player
│   ├── ScoreOverridePanel.tsx           # Override AI scores
│   ├── MentorNotesEditor.tsx            # Rich text notes
│   └── FeedbackTimeline.tsx             # Timestamped comments
└── shared/
    ├── InterviewCard.tsx                 # Interview session card (list view)
    ├── ParameterBadge.tsx               # Parameter score badge
    ├── ConfidenceMeter.tsx              # Real-time confidence indicator
    └── InterviewStatusBadge.tsx         # Status: Scheduled/Live/Completed
```

### Backend API Routes

```
src/app/api/peer-review/
├── sessions/
│   ├── route.ts                          # POST create, GET list
│   └── [id]/
│       ├── route.ts                      # GET, PUT, DELETE session
│       ├── start/route.ts                # POST start interview
│       ├── end/route.ts                  # POST end interview
│       └── report/route.ts              # GET generated report
├── questions/
│   ├── generate/route.ts                 # POST generate question bank
│   ├── next/route.ts                     # POST get next question (adaptive)
│   └── evaluate/route.ts                # POST evaluate answer
├── analysis/
│   ├── behavioral/route.ts               # POST analyze video frame
│   ├── voice/route.ts                    # POST analyze audio segment
│   ├── composite/route.ts               # POST calculate composite score
│   └── report/route.ts                  # POST generate full report
├── avatar/
│   ├── speak/route.ts                    # POST generate avatar speech
│   └── stream/route.ts                  # GET avatar video stream
└── mentor/
    ├── notes/route.ts                    # POST/GET mentor notes
    ├── override/route.ts                 # POST override scores
    └── feedback/route.ts                # POST submit feedback
```

## 1.4 AI Pipeline Architecture

### Real-Time Pipeline (During Interview)

```
CAMERA FEED (30fps) ──────────────────────────────────────────────┐
  │                                                                │
  ├── Every frame: MediaPipe Face Mesh (468 landmarks)             │
  │     ├── Emotion classification (7 emotions)                    │
  │     ├── Eye contact tracking (gaze direction)                  │
  │     ├── Blink rate counter                                     │
  │     └── Head pose estimation (pitch, yaw, roll)                │
  │                                                                │
  ├── Every 5 frames: Pose estimation                              │
  │     ├── Posture assessment (upright vs slouched)               │
  │     └── Hand gesture classification                            │
  │                                                                │
  └── Aggregate every 5 seconds: Behavioral snapshot ──────────────┤
                                                                    │
MICROPHONE (continuous) ───────────────────────────────────────────┤
  │                                                                │
  ├── Streaming: Whisper/Deepgram (real-time transcription)        │
  │                                                                │
  ├── Every segment: Audio features extraction                     │
  │     ├── Pitch (F0) and pitch variation                         │
  │     ├── Energy/volume levels                                   │
  │     ├── Speech rate (words per minute)                         │
  │     ├── Pause detection and duration                           │
  │     └── Filler word counting                                   │
  │                                                                │
  └── Aggregate: Voice confidence score ───────────────────────────┤
                                                                    │
                                                                    ▼
                                                      ┌─────────────────┐
                                                      │ REAL-TIME        │
                                                      │ AGGREGATOR       │
                                                      │ (WebSocket)      │
                                                      │                  │
                                                      │ Outputs:         │
                                                      │ • Confidence %   │
                                                      │ • Engagement %   │
                                                      │ • Stress level   │
                                                      │ • Next Q trigger │
                                                      └─────────────────┘
```

### Post-Interview Pipeline (Batch Analysis)

```
RECORDED SESSION ──────────────────────────────────────────────────┐
  │                                                                │
  ├── Full transcription (Whisper large-v3)                        │
  │     └── Speaker diarization + timestamps                       │
  │                                                                │
  ├── Per-answer LLM evaluation (Claude Sonnet)                    │
  │     ├── Relevance score (0-10)                                 │
  │     ├── Depth score (0-10)                                     │
  │     ├── Structure score (0-10)                                 │
  │     ├── Key points identified                                  │
  │     ├── Missing points noted                                   │
  │     └── Improvement suggestions                                │
  │                                                                │
  ├── Behavioral analysis aggregation                              │
  │     ├── Emotion distribution over time                         │
  │     ├── Confidence trajectory                                  │
  │     ├── Engagement heatmap                                     │
  │     └── Cross-modal consistency (verbal vs non-verbal)         │
  │                                                                │
  └── Composite scoring ──────────────────────────────────────────▶│
                                                                    │
                                                      ┌─────────────────┐
                                                      │ REPORT           │
                                                      │ GENERATOR        │
                                                      │ (Claude Opus)    │
                                                      │                  │
                                                      │ Outputs:         │
                                                      │ • Radar chart    │
                                                      │ • Parameter scores│
                                                      │ • Narrative report│
                                                      │ • Improvement plan│
                                                      │ • Peer benchmark │
                                                      └─────────────────┘
```

## 1.5 Scoring System Design

### Composite Score Formula

```
CIS = Σ(Wᵢ × Pᵢ) / Σ(Wᵢ)

Where:
  CIS = Composite Interview Score (0-100)
  Wᵢ  = Weight of parameter i
  Pᵢ  = Normalized score of parameter i (0-100)
```

### Default Weightage (Behavioral Interview)

| Parameter | Weight | Score Source |
|-----------|--------|-------------|
| Communication Clarity | 15% | Voice + Text |
| Answer Relevance | 20% | LLM evaluation |
| Critical Thinking | 15% | LLM evaluation |
| Confidence & Composure | 12% | Voice + Vision |
| Engagement Level | 8% | Vision (eye contact, posture) |
| Emotional Intelligence | 10% | Vision + Text |
| Time Management | 5% | Duration analysis |
| Adaptability | 5% | Adaptive Q performance |
| Self-Awareness | 5% | Text analysis |
| Leadership Indicators | 5% | Text analysis |

### Scoring Scale

```
90-100: Exceptional  (★★★★★)
75-89:  Strong       (★★★★☆)
60-74:  Competent    (★★★☆☆)
40-59:  Developing   (★★☆☆☆)
0-39:   Needs Work   (★☆☆☆☆)
```

## 1.6 Report Generation Logic

```
1. Collect all raw scores:
   ├── Per-question text evaluation (Claude)
   ├── Behavioral analysis aggregates (MediaPipe)
   ├── Voice analysis aggregates (Audio features)
   └── Timing data (response latencies, duration)

2. Normalize scores to 0-100 scale:
   └── Each sub-metric mapped to percentile vs. historical data

3. Apply role-specific weightage:
   └── Weightage template selected based on interview type

4. Generate narrative report (Claude Opus):
   ├── Prompt includes all scores + transcription + behavioral data
   ├── Structured output: strengths, weaknesses, recommendations
   └── Professional tone, actionable insights

5. Create visual assets:
   ├── Radar chart (parameter scores)
   ├── Emotion timeline (line graph)
   ├── Score distribution (bar chart)
   └── Improvement roadmap (milestone timeline)

6. Package report:
   ├── Interactive web report
   ├── PDF export option
   └── Shareable link with access control
```

## 1.7 Database Schema

```sql
-- Interview Sessions
CREATE TABLE interview_sessions (
  id UUID PRIMARY KEY,
  mentor_id UUID REFERENCES users(id),
  candidate_id UUID REFERENCES users(id),
  type VARCHAR(50),          -- 'technical', 'behavioral', 'hr', 'custom'
  role_context TEXT,          -- Job description or course context
  difficulty VARCHAR(20),     -- 'beginner', 'intermediate', 'advanced', 'adaptive'
  duration_minutes INT,
  status VARCHAR(20),         -- 'scheduled', 'in_progress', 'completed', 'cancelled'
  recording_url TEXT,
  created_at TIMESTAMP,
  started_at TIMESTAMP,
  ended_at TIMESTAMP
);

-- Questions Asked
CREATE TABLE interview_questions (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES interview_sessions(id),
  question_text TEXT,
  question_type VARCHAR(30),  -- 'open', 'situational', 'technical', 'follow_up'
  difficulty INT,             -- 1-5
  category VARCHAR(50),
  order_index INT,
  asked_at TIMESTAMP
);

-- Candidate Answers
CREATE TABLE interview_answers (
  id UUID PRIMARY KEY,
  question_id UUID REFERENCES interview_questions(id),
  session_id UUID REFERENCES interview_sessions(id),
  transcription TEXT,
  audio_url TEXT,
  response_latency_ms INT,
  duration_ms INT,
  relevance_score DECIMAL(4,2),
  depth_score DECIMAL(4,2),
  structure_score DECIMAL(4,2),
  ai_feedback TEXT,
  created_at TIMESTAMP
);

-- Behavioral Analysis (per-segment)
CREATE TABLE behavioral_segments (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES interview_sessions(id),
  timestamp_start INT,       -- milliseconds from session start
  timestamp_end INT,
  dominant_emotion VARCHAR(20),
  emotion_scores JSONB,      -- {"happy": 0.7, "neutral": 0.2, ...}
  eye_contact_ratio DECIMAL(4,2),
  posture_score DECIMAL(4,2),
  confidence_score DECIMAL(4,2),
  engagement_score DECIMAL(4,2),
  speech_rate_wpm INT,
  filler_word_count INT,
  pitch_variation DECIMAL(4,2)
);

-- Parameter Scores (final)
CREATE TABLE parameter_scores (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES interview_sessions(id),
  parameter_name VARCHAR(50),
  raw_score DECIMAL(5,2),
  weighted_score DECIMAL(5,2),
  weight DECIMAL(4,2),
  ai_justification TEXT,
  mentor_override DECIMAL(5,2),
  mentor_notes TEXT
);

-- Interview Reports
CREATE TABLE interview_reports (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES interview_sessions(id),
  composite_score DECIMAL(5,2),
  strengths TEXT[],
  weaknesses TEXT[],
  improvement_plan JSONB,
  narrative_summary TEXT,
  radar_chart_data JSONB,
  emotion_timeline JSONB,
  peer_benchmark_data JSONB,
  generated_at TIMESTAMP,
  report_url TEXT
);

-- Mentor Notes
CREATE TABLE mentor_notes (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES interview_sessions(id),
  mentor_id UUID REFERENCES users(id),
  timestamp_ref INT,          -- linked to specific moment
  note_text TEXT,
  note_type VARCHAR(20),      -- 'observation', 'feedback', 'override_reason'
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- Evaluation Templates (configurable per org)
CREATE TABLE evaluation_templates (
  id UUID PRIMARY KEY,
  org_id UUID,
  name VARCHAR(100),
  interview_type VARCHAR(50),
  parameters JSONB,           -- [{name, weight, rubric}]
  question_bank_config JSONB,
  is_default BOOLEAN,
  created_at TIMESTAMP
);
```

## 1.8 Tech Stack

### Frontend

| Technology | Purpose | Status |
|-----------|---------|--------|
| Next.js 16 | Framework | ✅ Exists |
| React 19 | UI | ✅ Exists |
| TypeScript | Types | ✅ Exists |
| Tailwind CSS 4 | Styling | ✅ Exists |
| Lucide React | Icons | ✅ Exists |
| **MediaPipe Face Mesh** | Browser-side face analysis | ❌ Add (@mediapipe/face_mesh) |
| **Recharts** | Charts (radar, line, bar) | ❌ Add |
| **WebRTC adapter** | Camera/mic access | ❌ Add |
| **RecordRTC** | Audio/video recording | ❌ Add |

### Backend / AI

| Technology | Purpose | Status |
|-----------|---------|--------|
| Next.js API Routes | API layer | ✅ Exists |
| **@anthropic-ai/sdk** | Claude for evaluation/generation | ❌ Add |
| **openai** | Whisper STT, embeddings | ❌ Add |
| **@deepgram/sdk** | Real-time transcription | ❌ Add |
| **HeyGen/D-ID API** | AI avatar video | ❌ Add (via REST) |
| **ElevenLabs** | TTS for avatar voice | ❌ Add |
| **@aws-sdk/client-s3** | Recording storage | ❌ Add |

### Infrastructure

| Service | Purpose |
|---------|---------|
| PostgreSQL | Session data, scores, reports |
| Redis | Real-time state, WebSocket pub/sub |
| DigitalOcean Spaces | Video recordings, report PDFs |
| Pinecone | Question bank embeddings (for similarity) |

## 1.9 Reusable UI Components from Home Screen

### Direct Reuse (14 components)

| Component | Reuse For |
|-----------|-----------|
| `Modal` | Interview setup, feedback submission |
| `ProgressBar` | Interview progress, score bars |
| `ProgressRing` | Circular score displays |
| `Avatar` | Candidate/mentor/AI avatars |
| `StatCard` | Score summary cards |
| `DonutChart` | Parameter distribution |
| `DataTable` | Answer breakdown, history |
| `NavigationTabs` | Report sections (Overview/Details/Behavioral) |
| `SearchBar` | Filter interviews |
| `FilterChips` | Filter by type/status/date |
| `TagPill` | Parameter tags, status badges |
| `Breadcrumb` | Navigation within interview flow |
| `ToggleSwitch` | Settings toggles |
| `SortDropdown` | Sort interviews list |

### Adapt from Existing (5 components)

| Source Component | Create | Adaptation |
|-----------------|--------|------------|
| `QuizStatsHeader` | `InterviewStatsHeader` | Change stats to interview metrics |
| `QuestionBreakdown` | `AnswerBreakdown` | Add behavioral overlay |
| `AIChatbotPanel` | `AIFeedbackPanel` | Add interview context |
| `CreateWithAIModal` | `InterviewSetupWizard` | Multi-step interview creation |
| `CourseChart` | `ScoreRadarChart` | Change to radar chart |

---

# STEP 2 — AI MODEL SELECTION & JUSTIFICATION

## 2.1 Video Avatar AI

### Recommended: **Simli (cost-optimized) or Tavus (premium quality)**

| Criteria | Simli | Tavus | HeyGen | D-ID | Synthesia |
|----------|-------|-------|--------|------|-----------|
| **Real-time streaming** | ✅ WebRTC+WS | ✅ WebRTC | ✅ WebSocket | ✅ WebRTC | ❌ Pre-render |
| **Latency** | <300ms (best) | ~600ms | ~500ms | ~800ms | N/A |
| **Lip sync quality** | ★★★★☆ | ★★★★★ | ★★★★★ | ★★★★☆ | ★★★★★ |
| **Emotional states** | ⚠️ Limited | ✅ Active listening | ✅ Basic | ❌ | ❌ |
| **BYO-LLM support** | ✅ Pipecat | ✅ Yes | ✅ Lite mode | ✅ Yes | ❌ |
| **Pricing** | **$0.009/min** | ~$0.32/min | ~$0.10/min | ~$0.35/min | ~$0.50/min |
| **Free tier** | $10 credits | Trial | Trial | $18/mo | $18/mo |

**Primary: Simli** — 35x cheaper than alternatives, sub-300ms latency (lowest), Pipecat integration for BYO-LLM, WebRTC streaming. Best for scale.

**Premium: Tavus** — Phoenix-4 model generates emotional states and active listening behavior in real-time. Best realism for high-stakes interviews.

**Fallback**: HeyGen LiveAvatar (good balance of features and cost)

## 2.2 Vision Model

### Recommended: **MediaPipe Face Mesh + Custom Classifier**

| Criteria | MediaPipe | OpenCV + DNN | GPT-4 Vision | Amazon Rekognition |
|----------|-----------|-------------|-------------|-------------------|
| **Runs in browser** | ✅ Yes (WASM) | ❌ Server only | ❌ API call | ❌ API call |
| **Real-time (30fps)** | ✅ Yes | ⚠️ With GPU | ❌ Too slow | ❌ Too slow |
| **Face landmarks** | 468 points | 68 points | N/A | N/A |
| **Privacy** | ✅ Local processing | ⚠️ Server | ❌ Cloud | ❌ Cloud |
| **Cost** | Free | Free | $0.01/image | $0.001/image |
| **Accuracy** | ★★★★☆ | ★★★☆☆ | ★★★★★ | ★★★★☆ |

**Why MediaPipe**: Runs entirely in the browser (no video sent to server), 30fps real-time, free, excellent accuracy. 468 face landmarks enable precise emotion detection, eye tracking, and micro-expression analysis. Privacy-preserving.

**Architecture**: MediaPipe extracts landmarks → Custom TensorFlow.js classifier maps landmarks to emotions/signals → Scores aggregated every 5 seconds.

## 2.3 Speech Analysis

### Recommended: **Deepgram Nova-3 (real-time) + AssemblyAI (post-processing intelligence)**

| Criteria | Deepgram Nova-3 | Whisper API | AssemblyAI | Google STT |
|----------|----------------|-------------|-----------|------------|
| **Real-time streaming** | ✅ WebSocket | ❌ Batch only | ✅ WebSocket | ✅ Streaming |
| **Latency** | **<300ms** (best) | N/A | ~300ms | ~250ms |
| **Word Error Rate** | **5.26%** (best) | ~8% | ~7% | ~9% |
| **Speaker diarization** | ✅ Yes | ❌ No | ✅ Yes | ✅ Yes |
| **Audio intelligence** | ✅ Sentiment, topics | ❌ No | ✅ Sentiment, PII, safety | ❌ No |
| **End-of-turn detection** | ✅ Flux (built-in) | ❌ No | ❌ No | ❌ No |
| **Free tier** | **$200 credits** | Pay per use | Pay per use | 60min/mo |
| **Pricing** | $0.0077/min stream | $0.006/min | $0.006/min | $0.012/min |

**Why dual approach**:
- **Deepgram Nova-3** for real-time transcription during interview — lowest latency, best accuracy (5.26% WER), built-in end-of-turn detection (Flux) perfect for knowing when candidate finishes speaking, $200 free credits
- **AssemblyAI** for post-interview analysis — sentiment analysis, entity detection, PII redaction, content safety scoring built into the API

**Voice feature extraction**: Custom audio analysis pipeline using Web Audio API for pitch, energy, speech rate — runs in browser, no API cost.

## 2.4 LLM

### Recommended: **Claude 3.5 Sonnet (primary) + Claude 3.5 Haiku (real-time)**

| Task | Model | Reasoning |
|------|-------|-----------|
| **Question generation** | Claude Sonnet | Complex, needs context understanding, structured output |
| **Real-time answer evaluation** | Claude Haiku | Fast (~200ms), sufficient for quick scoring |
| **Follow-up question generation** | Claude Haiku | Speed critical for conversational flow |
| **Full report narrative** | Claude Sonnet | Needs depth, nuance, professional writing |
| **Improvement roadmap** | Claude Sonnet | Requires analysis + creativity |

**Why Claude over GPT-4o**: Better at structured evaluation rubrics, more consistent scoring, superior at nuanced behavioral language analysis. 200K context handles entire interview transcripts in one pass.

---

# STEP 3 — PARAMETER FRAMEWORK & SCORING SYSTEM

## 3.1 Universal Parameters (Always Evaluated)

| Parameter | Sub-metrics | Detection | Weight Range |
|-----------|------------|-----------|-------------|
| **Communication** | Clarity, vocabulary, grammar, coherence | STT + NLP | 10-20% |
| **Confidence** | Voice steadiness, eye contact, posture, speech pace | Voice + Vision | 8-15% |
| **Critical Thinking** | Logic, reasoning, problem decomposition | LLM answer eval | 10-20% |
| **Engagement** | Eye contact %, head nods, facial responsiveness | Vision | 5-12% |
| **Emotional Intelligence** | Empathy language, self-awareness, social cues | LLM + Vision | 5-15% |
| **Composure** | Stress response, recovery from tough questions | Voice tremor + Vision | 5-10% |
| **Time Management** | Conciseness, pacing, staying on-topic | Duration + LLM | 3-8% |

## 3.2 Course/Job-Specific Parameters (Configurable)

| Context | Parameters Added | Default Weight |
|---------|-----------------|---------------|
| **Software Engineering** | Technical depth, code reasoning, system design thinking | +25% for technical |
| **Sales / BD** | Persuasion, objection handling, closing signals | +20% for sales acumen |
| **Management** | Leadership language, delegation thinking, strategic vision | +20% for leadership |
| **Design / Creative** | Creative thinking, visual communication, user empathy | +20% for creativity |
| **Teaching** | Explanation clarity, scaffolding, patience signals | +20% for teaching |
| **Healthcare** | Compliance awareness, patient empathy, clinical reasoning | +20% for domain |

## 3.3 Scoring Logic

```typescript
interface ParameterScore {
  parameter: string;
  rawScore: number;          // 0-100 from AI
  confidence: number;        // 0-1 (how confident AI is in the score)
  subMetrics: {
    name: string;
    score: number;
    evidence: string[];      // Specific moments supporting the score
  }[];
  weight: number;            // Configurable weight
  weightedScore: number;     // rawScore × weight
}

// Composite calculation with confidence weighting
function calculateComposite(params: ParameterScore[]): number {
  const totalWeight = params.reduce((sum, p) => sum + p.weight, 0);
  const weightedSum = params.reduce(
    (sum, p) => sum + (p.rawScore * p.weight * p.confidence),
    0
  );
  const confidenceSum = params.reduce(
    (sum, p) => sum + (p.weight * p.confidence),
    0
  );
  return Math.round(weightedSum / confidenceSum);
}
```

## 3.4 Star Rating Mapping (Play Store Style)

```
Overall Interview Rating: ★★★★☆ (4.2/5)

Individual Parameters:
├── Communication:      ★★★★★  (92/100)
├── Technical Depth:    ★★★★☆  (78/100)
├── Confidence:         ★★★☆☆  (65/100)
├── Critical Thinking:  ★★★★☆  (81/100)
├── Engagement:         ★★★★★  (88/100)
├── Emotional IQ:       ★★★★☆  (75/100)
├── Composure:          ★★★☆☆  (62/100)
└── Time Management:    ★★★★☆  (79/100)
```

---

# STEP 4 — ENHANCEMENTS & DIFFERENTIATORS

## 4.1 Competitive Differentiators

| Feature | Us | HireVue | Pymetrics | Interviewing.io |
|---------|----|---------|-----------|-----------------|
| AI Avatar interviewer | ✅ | ❌ | ❌ | ❌ |
| Real-time behavioral analysis | ✅ | ✅ | ✅ | ❌ |
| Browser-side privacy (no video upload) | ✅ | ❌ | ❌ | ❌ |
| Mentor review + override | ✅ | ❌ | ❌ | ❌ |
| Adaptive difficulty | ✅ | ⚠️ Limited | ❌ | ❌ |
| LMS integration | ✅ | ❌ | ❌ | ❌ |
| Emotion timeline | ✅ | ⚠️ Basic | ✅ | ❌ |
| Peer benchmarking | ✅ | ❌ | ✅ | ❌ |
| Practice mode with coaching | ✅ | ❌ | ❌ | ✅ |
| Custom evaluation templates | ✅ | ❌ | ❌ | ❌ |

## 4.2 Future Upgrades (Roadmap)

### Phase 2 (Post-Launch)
- **Group Interview Mode** — Multiple candidates, AI moderates discussion
- **Panel Interview** — Multiple AI avatars with different personalities
- **AR Presentation Mode** — Candidate presents slides while AI evaluates
- **Voice Cloning** — Mentor's voice used for AI avatar
- **Multi-language Support** — Interviews in 20+ languages

### Phase 3 (Scale)
- **Interview Simulation Library** — Pre-built scenarios (investor pitch, crisis management)
- **AI Candidate Prep Coach** — Personalized practice based on weakness areas
- **Organization Analytics** — Aggregate hiring/training insights
- **API Marketplace** — Third-party apps can plug into evaluation data
- **Mobile App** — On-the-go interview practice

## 4.3 Monetization Ideas

| Model | Description |
|-------|-------------|
| **Per-interview pricing** | $2-5 per AI interview session |
| **Tier-based** | Free (3/month), Pro ($29/month unlimited), Enterprise (custom) |
| **Add-on packs** | Advanced behavioral analysis, custom avatars, priority processing |
| **API access** | Developers pay per API call for evaluation engine |
| **White-label** | Organizations brand the platform as their own |

---

## Implementation Phases

### Phase 1: MVP (3-4 weeks)
- [ ] Interview setup wizard (type, parameters, duration)
- [ ] Interview room with candidate camera + AI avatar (text-based initially)
- [ ] Basic question generation (Claude) with adaptive follow-ups
- [ ] Speech-to-text transcription (Deepgram real-time)
- [ ] Answer evaluation scoring (Claude)
- [ ] Basic report with parameter scores + radar chart
- [ ] Mentor notes panel

### Phase 2: Behavioral AI (2-3 weeks)
- [ ] MediaPipe face mesh integration (browser-side)
- [ ] Emotion detection + confidence scoring
- [ ] Eye contact tracking
- [ ] Voice feature analysis (pitch, pace, fillers)
- [ ] Emotion timeline in reports
- [ ] Behavioral insights section

### Phase 3: Avatar + Polish (2-3 weeks)
- [ ] HeyGen Interactive Avatar integration
- [ ] Real-time lip-synced AI interviewer
- [ ] Video recording + replay
- [ ] Mentor review with annotated video
- [ ] PDF report export
- [ ] Peer benchmarking
- [ ] Practice mode with live coaching

---

*End of Execution Plan — Awaiting Approval*
