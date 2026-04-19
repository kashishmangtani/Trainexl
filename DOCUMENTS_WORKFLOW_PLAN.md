# Trenning — Documents Workflow Execution Plan
## NotebookLM-style Knowledge Studio for Enterprise LMS

> **Version:** 1.0
> **Author:** System Architect
> **Date:** April 2026
> **Status:** PLANNING — Awaiting Approval

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Component Breakdown](#2-component-breakdown)
3. [Workflow — Step by Step](#3-workflow--step-by-step)
4. [File Structure](#4-file-structure)
5. [APIs Required](#5-apis-required)
6. [AI Pipeline](#6-ai-pipeline)
7. [State Management](#7-state-management)
8. [Tech Stack](#8-tech-stack)
9. [Reusable UI Components](#9-reusable-ui-components)
10. [AI Model Decisions](#10-ai-model-decisions)
11. [Infrastructure Requirements](#11-infrastructure-requirements)
12. [Advanced Features & Enhancements](#12-advanced-features--enhancements)
13. [Open Notebook Reference Analysis](#13-open-notebook-reference-analysis)
14. [Implementation Phases](#14-implementation-phases)

---

## 1. System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js 16)                       │
│  ┌──────────────┐  ┌──────────────────┐  ┌───────────────────────┐ │
│  │ LEFT PANEL   │  │ CENTER PANEL     │  │ RIGHT PANEL           │ │
│  │ Sources      │  │ Document Editor  │  │ AI Studio             │ │
│  │ Upload/Manage│  │ Rich Text + AI   │  │ Actions + Chat        │ │
│  └──────┬───────┘  └────────┬─────────┘  └───────────┬───────────┘ │
│         │                   │                         │             │
│         └───────────────────┼─────────────────────────┘             │
│                             │                                       │
│                      React State (Context + Reducer)                │
└─────────────────────────────┼───────────────────────────────────────┘
                              │ REST API
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        BACKEND (Next.js API Routes)                 │
│  ┌───────────┐  ┌───────────────┐  ┌─────────────┐  ┌───────────┐ │
│  │ Source     │  │ Document      │  │ AI Pipeline │  │ Transform │ │
│  │ Ingestion │  │ CRUD          │  │ Controller  │  │ Engine    │ │
│  └─────┬─────┘  └───────┬───────┘  └──────┬──────┘  └─────┬─────┘ │
│        │                │                  │               │       │
│        ▼                ▼                  ▼               ▼       │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │                    Service Layer                              │ │
│  │  SourceService │ DocumentService │ AIService │ TransformSvc   │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────┼───────────────────────────────────────┘
                              │
          ┌───────────────────┼────────────────────┐
          ▼                   ▼                    ▼
    ┌───────────┐    ┌──────────────┐    ┌──────────────────┐
    │ File Store│    │ Vector DB    │    │ External AI APIs │
    │ (S3/DO   │    │ (Pinecone/   │    │ (Claude, OpenAI, │
    │  Spaces)  │    │  Qdrant)     │    │  ElevenLabs,     │
    └───────────┘    └──────────────┘    │  Replicate)      │
                                         └──────────────────┘
```

### Data Flow Architecture

```
SOURCE INGESTION:
  Upload File/URL → Extract Text → Chunk → Generate Embeddings → Store in Vector DB
       │                                                              │
       └──────── Store original file in Object Storage ───────────────┘

DOCUMENT GENERATION:
  User selects sources → Retrieve relevant chunks → LLM generates document
       │
       ├──► User edits in rich text editor
       ├──► AI assists (expand, summarize, rewrite)
       └──► Save document with version history

CONTENT TRANSFORMATION:
  Document → Transform Engine → Output (Audio/Video/Slides/Quiz/etc.)
       │
       └──► Each transform has its own AI pipeline
```

---

## 2. Component Breakdown

### Frontend Components

#### A. Page-Level Component
```
DocumentsWorkspacePage (src/app/documents/page.tsx)
├── DocumentsProvider (Context wrapper)
│   ├── SourcesPanel (Left)
│   ├── DocumentEditor (Center)
│   └── AIStudioPanel (Right)
└── PanelResizer (drag-to-resize panels)
```

#### B. Left Panel — Sources

| Component | Description |
|-----------|-------------|
| `SourcesPanel` | Container for entire left panel |
| `SourcesHeader` | Title "Sources" + source count |
| `AddSourceButton` | "+ Add Sources" button → opens modal |
| `AddSourceModal` | Upload modal with tabs (File / URL / Record) |
| `FileUploadZone` | Drag-and-drop + click to upload area |
| `URLInputForm` | Paste URL form with validation |
| `SourceList` | Scrollable list of added sources |
| `SourceItem` | Individual source card (icon, name, type, size, status) |
| `SourceItemActions` | Delete, preview, re-process actions |
| `SourcePreviewModal` | Preview source content in modal |
| `SourceProcessingIndicator` | Progress bar during ingestion |

#### C. Center Panel — Document Editor

| Component | Description |
|-----------|-------------|
| `DocumentEditorPanel` | Container for editor panel |
| `EditorHeader` | Document title (editable) + status + save indicator |
| `EditorToolbar` | Rich text formatting toolbar (bold, italic, headings, lists, etc.) |
| `EditorCanvas` | Main contentEditable / ProseMirror editor area |
| `AIWritingAssistant` | Floating AI toolbar (expand, summarize, rewrite, continue) |
| `InlineAIMenu` | Right-click or slash (/) command menu for AI actions |
| `SourceCitationPopover` | Shows source reference when citation is clicked |
| `WordCount` | Live word/character count in footer |
| `AutosaveIndicator` | Shows save status (Saved / Saving... / Error) |

#### D. Right Panel — AI Studio

| Component | Description |
|-----------|-------------|
| `AIStudioPanel` | Container for right panel |
| `AIStudioTabs` | Tab navigation: Actions | Chat |
| **Actions Tab** | |
| `TransformGrid` | Grid of transformation cards |
| `TransformCard` | Individual transform option (icon + label + description) |
| `LanguageSelector` | Dropdown for vernacular language conversion |
| `TransformProgressModal` | Progress during generation |
| `TransformResultPreview` | Preview generated output |
| **Chat Tab** | |
| `AIChatPanel` | Chat interface container |
| `ChatMessageList` | Scrollable message history |
| `ChatMessage` | Individual message (user or AI) with citations |
| `ChatInput` | Text input + voice record button + send |
| `VoiceRecorder` | Audio recording with waveform |
| `CitationChip` | Inline source citation in AI responses |

### Backend Components

| Service | Description |
|---------|-------------|
| `SourceIngestionService` | Handles file upload, text extraction, chunking |
| `EmbeddingService` | Generates vector embeddings for chunks |
| `VectorStoreService` | CRUD operations on vector database |
| `DocumentService` | Document CRUD, versioning, export |
| `AICompletionService` | LLM calls for writing, summarizing, chat |
| `TransformService` | Orchestrates content transformations |
| `AudioGenerationService` | Text-to-speech pipeline |
| `SlideGenerationService` | Document-to-slides pipeline |
| `FileStorageService` | S3/DigitalOcean Spaces file operations |

---

## 3. Workflow — Step by Step

### 3.1 Source Addition Flow

```
1. User clicks "+ Add Sources"
2. Modal opens with tabs: Upload File | Paste URL | Record Audio
3a. FILE: User drops/selects file → upload to storage → extract text → chunk → embed → store
3b. URL: User pastes URL → fetch content → extract text → chunk → embed → store
3c. AUDIO: User records → transcribe (Whisper) → chunk → embed → store
4. Source appears in list with processing status (uploading → processing → ready)
5. User can click source to preview extracted content
6. User can delete source to remove from workspace
```

### 3.2 Document Creation Flow

```
1. User starts with blank editor OR clicks "Generate from Sources" in AI Studio
2. IF generating: AI reads all source embeddings → creates structured document
3. Document appears in editor with source citations [1], [2], etc.
4. User can:
   a. Edit text directly
   b. Select text → AI toolbar appears (Expand / Summarize / Rewrite / Explain)
   c. Type "/" → slash command menu (heading, list, quote, AI actions)
   d. Continue writing → AI suggests completions
5. Document auto-saves every 30 seconds
6. Version history tracks changes
```

### 3.3 AI Chat Flow

```
1. User switches to Chat tab in AI Studio
2. Types question or records voice
3. System retrieves relevant chunks from sources (RAG)
4. LLM generates response with inline citations
5. User can click citation to see source context
6. Conversation history maintained per document workspace
```

### 3.4 Content Transformation Flow

```
1. User clicks a transform card (e.g., "Generate Audio")
2. System validates document has content
3. Transform-specific options modal appears (e.g., voice selection, language)
4. User confirms → background job starts
5. Progress indicator shows status
6. On completion → preview/download available
7. Output stored in workspace for future access
```

---

## 4. File Structure

```
src/
├── app/
│   ├── documents/
│   │   ├── page.tsx                          # Documents workspace page
│   │   ├── layout.tsx                        # Documents layout (optional custom)
│   │   └── [workspaceId]/
│   │       └── page.tsx                      # Specific workspace
│   │
│   └── api/
│       └── documents/
│           ├── sources/
│           │   ├── route.ts                  # POST upload, GET list
│           │   ├── [id]/route.ts             # GET, DELETE individual source
│           │   └── process/route.ts          # POST trigger processing
│           ├── workspaces/
│           │   ├── route.ts                  # POST create, GET list
│           │   └── [id]/route.ts             # GET, PUT, DELETE workspace
│           ├── editor/
│           │   ├── route.ts                  # GET/PUT document content
│           │   ├── versions/route.ts         # GET version history
│           │   └── export/route.ts           # POST export (PDF, DOCX)
│           ├── ai/
│           │   ├── generate/route.ts         # POST generate document from sources
│           │   ├── assist/route.ts           # POST inline AI assist (expand, summarize)
│           │   ├── chat/route.ts             # POST chat with sources
│           │   └── translate/route.ts        # POST translate document
│           └── transform/
│               ├── audio/route.ts            # POST generate audio
│               ├── slides/route.ts           # POST generate slide deck
│               ├── quiz/route.ts             # POST generate quiz
│               ├── mindmap/route.ts          # POST generate mind map
│               ├── flashcards/route.ts       # POST generate flashcards
│               ├── summary/route.ts          # POST generate summary/report
│               └── [jobId]/route.ts          # GET job status
│
├── components/
│   └── documents/
│       ├── panels/
│       │   ├── SourcesPanel.tsx
│       │   ├── DocumentEditorPanel.tsx
│       │   └── AIStudioPanel.tsx
│       ├── sources/
│       │   ├── AddSourceModal.tsx
│       │   ├── FileUploadZone.tsx
│       │   ├── URLInputForm.tsx
│       │   ├── SourceList.tsx
│       │   ├── SourceItem.tsx
│       │   └── SourcePreviewModal.tsx
│       ├── editor/
│       │   ├── EditorToolbar.tsx
│       │   ├── EditorCanvas.tsx
│       │   ├── AIWritingAssistant.tsx
│       │   ├── InlineAIMenu.tsx
│       │   └── SourceCitationPopover.tsx
│       ├── ai-studio/
│       │   ├── TransformGrid.tsx
│       │   ├── TransformCard.tsx
│       │   ├── LanguageSelector.tsx
│       │   ├── TransformProgressModal.tsx
│       │   └── TransformResultPreview.tsx
│       ├── chat/
│       │   ├── AIChatPanel.tsx
│       │   ├── ChatMessageList.tsx
│       │   ├── ChatMessage.tsx
│       │   ├── ChatInput.tsx
│       │   └── VoiceRecorder.tsx
│       └── shared/
│           ├── PanelResizer.tsx
│           └── DocumentsProvider.tsx
│
├── lib/
│   ├── documents/
│   │   ├── types.ts                          # TypeScript interfaces
│   │   ├── context.tsx                       # React Context + Reducer
│   │   ├── api.ts                            # API client functions
│   │   ├── constants.ts                      # Transform types, file types, etc.
│   │   └── utils.ts                          # Helper functions
│   └── ai/
│       ├── embeddings.ts                     # Embedding generation
│       ├── chunking.ts                       # Text chunking strategies
│       ├── extraction.ts                     # File content extraction
│       ├── rag.ts                            # RAG pipeline
│       └── transforms.ts                     # Transform pipelines
│
└── services/
    ├── source-ingestion.ts                   # Source processing pipeline
    ├── vector-store.ts                       # Vector DB operations
    ├── file-storage.ts                       # S3/Spaces operations
    ├── ai-completion.ts                      # LLM API calls
    └── transform-engine.ts                   # Content transformation
```

---

## 5. APIs Required

### Internal APIs (Next.js API Routes)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/documents/workspaces` | POST | Create new workspace |
| `/api/documents/workspaces` | GET | List all workspaces |
| `/api/documents/workspaces/[id]` | GET/PUT/DELETE | Workspace CRUD |
| `/api/documents/sources` | POST | Upload source file/URL |
| `/api/documents/sources` | GET | List sources for workspace |
| `/api/documents/sources/[id]` | GET/DELETE | Source operations |
| `/api/documents/sources/process` | POST | Trigger source processing |
| `/api/documents/editor` | GET/PUT | Get/save document content |
| `/api/documents/editor/versions` | GET | List version history |
| `/api/documents/editor/export` | POST | Export as PDF/DOCX |
| `/api/documents/ai/generate` | POST | Generate document from sources |
| `/api/documents/ai/assist` | POST | Inline AI assistance |
| `/api/documents/ai/chat` | POST | Chat with sources (RAG) |
| `/api/documents/ai/translate` | POST | Translate document |
| `/api/documents/transform/audio` | POST | Generate audio |
| `/api/documents/transform/slides` | POST | Generate slides |
| `/api/documents/transform/quiz` | POST | Generate quiz |
| `/api/documents/transform/mindmap` | POST | Generate mind map |
| `/api/documents/transform/flashcards` | POST | Generate flashcards |
| `/api/documents/transform/[jobId]` | GET | Check job status |

### External APIs

| API | Purpose | Provider |
|-----|---------|----------|
| Claude API (Anthropic) | Document generation, summarization, chat, reasoning | Anthropic |
| OpenAI API | Embeddings (text-embedding-3-small), GPT-4o fallback | OpenAI |
| ElevenLabs API | Text-to-speech (audio generation) | ElevenLabs |
| Replicate API | Video generation (optional, via Runway/Kling models) | Replicate |
| Google Cloud TTS | Alternative TTS for vernacular languages | Google |
| Pinecone / Qdrant | Vector database for source embeddings | Pinecone/Qdrant |
| DigitalOcean Spaces | File storage (S3-compatible) | DigitalOcean |
| pdf-parse / Tika | PDF text extraction | Open Source |

---

## 6. AI Pipeline

### 6.1 Source → Embeddings Pipeline

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Source Input  │ ──► │ Extraction   │ ──► │ Chunking     │ ──► │ Embedding    │
│ (PDF/URL/    │     │ (pdf-parse,  │     │ (recursive   │     │ (text-embed- │
│  Audio/Text) │     │  cheerio,    │     │  char split,  │     │  ding-3-     │
│              │     │  whisper)    │     │  1000 tokens) │     │  small)      │
└──────────────┘     └──────────────┘     └──────────────┘     └──────┬───────┘
                                                                       │
                                                                       ▼
                                                               ┌──────────────┐
                                                               │ Vector Store │
                                                               │ (Pinecone/   │
                                                               │  Qdrant)     │
                                                               └──────────────┘
```

### 6.2 RAG Pipeline (Chat & Document Generation)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ User Query / │ ──► │ Query        │ ──► │ Vector       │ ──► │ Context      │
│ Generate Cmd │     │ Embedding    │     │ Similarity   │     │ Assembly     │
│              │     │              │     │ Search       │     │ (top-k       │
│              │     │              │     │ (top 10)     │     │  reranking)  │
└──────────────┘     └──────────────┘     └──────────────┘     └──────┬───────┘
                                                                       │
                     ┌──────────────┐     ┌──────────────┐            │
                     │ Response +   │ ◄── │ LLM Call     │ ◄──────────┘
                     │ Citations    │     │ (Claude 3.5  │
                     │              │     │  Sonnet)     │
                     └──────────────┘     └──────────────┘
```

### 6.3 Transform Pipelines

| Transform | Pipeline |
|-----------|----------|
| **Audio** | Document → Section splitting → TTS per section (ElevenLabs/Google) → Stitch → MP3 |
| **Video** | Document → Script generation (Claude) → Slide frames → TTS narration → Video assembly (Replicate) |
| **Slides** | Document → Outline extraction (Claude) → Slide JSON → PPTX generation (pptxgenjs) |
| **Mind Map** | Document → Concept extraction (Claude) → Hierarchical JSON → SVG/Canvas render |
| **Quiz** | Document → Question generation (Claude) → Quiz JSON → Trenning quiz format |
| **Flashcards** | Document → Key concept extraction (Claude) → Front/back pairs → Card JSON |
| **Report** | Document → Structured summary (Claude) → PDF generation (react-pdf) |
| **Infographic** | Document → Data extraction (Claude) → Layout JSON → SVG render |
| **Data Table** | Document → Tabular data extraction (Claude) → CSV/table format |
| **Translation** | Document → Paragraph-level translation (Claude/Google) → Reassembled document |

---

## 7. State Management

### Approach: React Context + useReducer

```typescript
// State Shape
interface DocumentsState {
  // Workspace
  workspace: Workspace | null;

  // Sources
  sources: Source[];
  sourcesLoading: boolean;
  uploadProgress: Record<string, number>;

  // Editor
  document: DocumentContent | null;
  documentDirty: boolean;
  lastSaved: Date | null;

  // AI Studio
  activeTab: 'actions' | 'chat';
  chatMessages: ChatMessage[];
  chatLoading: boolean;

  // Transforms
  activeTransforms: TransformJob[];

  // UI
  leftPanelWidth: number;
  rightPanelWidth: number;
  leftPanelCollapsed: boolean;
  rightPanelCollapsed: boolean;
}

// Action Types
type DocumentsAction =
  | { type: 'SET_WORKSPACE'; payload: Workspace }
  | { type: 'ADD_SOURCE'; payload: Source }
  | { type: 'REMOVE_SOURCE'; payload: string }
  | { type: 'UPDATE_SOURCE_STATUS'; payload: { id: string; status: SourceStatus } }
  | { type: 'SET_UPLOAD_PROGRESS'; payload: { id: string; progress: number } }
  | { type: 'SET_DOCUMENT'; payload: DocumentContent }
  | { type: 'SET_DOCUMENT_DIRTY'; payload: boolean }
  | { type: 'ADD_CHAT_MESSAGE'; payload: ChatMessage }
  | { type: 'SET_CHAT_LOADING'; payload: boolean }
  | { type: 'ADD_TRANSFORM_JOB'; payload: TransformJob }
  | { type: 'UPDATE_TRANSFORM_JOB'; payload: { id: string; status: JobStatus } }
  | { type: 'SET_PANEL_WIDTH'; payload: { panel: 'left' | 'right'; width: number } }
  | { type: 'TOGGLE_PANEL'; payload: 'left' | 'right' };
```

### Why Context + Reducer (not Zustand/Redux)

1. **Consistency**: Matches existing codebase pattern (useState throughout)
2. **Scoped**: State only needed within documents workspace, not globally
3. **No extra dependency**: Keeps bundle size minimal
4. **Server-compatible**: Works with Next.js 16 server components

---

## 8. Tech Stack

### Frontend
| Technology | Purpose | Already in Project |
|-----------|---------|-------------------|
| Next.js 16.2 | Framework | ✅ Yes |
| React 19 | UI library | ✅ Yes |
| TypeScript | Type safety | ✅ Yes |
| Tailwind CSS 4 | Styling | ✅ Yes |
| Lucide React | Icons | ✅ Yes |
| clsx | Class utilities | ✅ Yes |
| **TipTap** | Rich text editor | ❌ Add |
| **@tiptap/extension-ai** | AI writing toolbar | ❌ Add |

### Backend
| Technology | Purpose | Already in Project |
|-----------|---------|-------------------|
| Next.js API Routes | API layer | ✅ Yes |
| Axios | HTTP client | ✅ Yes |
| **@anthropic-ai/sdk** | Claude API | ❌ Add |
| **openai** | Embeddings & GPT | ❌ Add |
| **@pinecone-database/pinecone** | Vector store | ❌ Add |
| **pdf-parse** | PDF extraction | ❌ Add |
| **cheerio** | HTML/URL extraction | ❌ Add |
| **pptxgenjs** | Slide generation | ❌ Add |
| **@react-pdf/renderer** | PDF generation | ❌ Add |
| **@aws-sdk/client-s3** | File storage (DO Spaces) | ❌ Add |

### External Services
| Service | Purpose | Pricing Model |
|---------|---------|--------------|
| Anthropic Claude | Primary LLM (generation, reasoning, chat) | Per token |
| OpenAI | Embeddings (text-embedding-3-small) | Per token |
| ElevenLabs | Text-to-speech (audio) | Per character |
| Pinecone | Vector database | Free tier + paid |
| DigitalOcean Spaces | File/object storage | $5/mo for 250GB |

---

## 9. Reusable UI Components from Home Screen

### Direct Reuse (No Modification)

| Component | Location | Reuse In |
|-----------|----------|----------|
| `LayoutShell` | `layout/LayoutShell.tsx` | Page wrapper with sidebar |
| `Sidebar` | `layout/Sidebar.tsx` | Left navigation (add "Documents" item) |
| `HelpWidget` | `layout/HelpWidget.tsx` | Bottom-right help button |
| `Modal` | `shared/Modal.tsx` | Add source modal, transform modals |
| `SearchBar` | `shared/SearchBar.tsx` | Source search, chat input base |
| `TagPill` | `shared/TagPill.tsx` | Source type tags, language tags |
| `ProgressBar` | `shared/ProgressBar.tsx` | Upload progress, transform progress |
| `Avatar` | `shared/Avatar.tsx` | Chat messages, user indicators |
| `NavigationTabs` | `shared/NavigationTabs.tsx` | AI Studio tabs (Actions / Chat) |
| `Breadcrumb` | `shared/Breadcrumb.tsx` | Documents > Workspace breadcrumb |
| `ToggleSwitch` | `shared/ToggleSwitch.tsx` | Settings toggles |

### Adapt with Modification

| Component | Adapt For |
|-----------|-----------|
| `StatCard` | Transform cards (icon + label + description) |
| `ContentCard` | Source item cards |
| `EditorToolbar` (course-editor) | Document editor toolbar (extend) |
| `EditorContent` (course-editor) | Editor canvas (replace with TipTap) |
| `AIWritingMenu` (course-editor) | AI writing assistant (extend for sources) |
| `AIChatbotPanel` (learner-course) | AI chat panel (extend with citations) |
| `QuickActionChips` (dashboard) | Transform action chips |

### New Components (Build from Scratch)

| Component | Reason |
|-----------|--------|
| `SourcesPanel` | Unique to documents workflow |
| `FileUploadZone` | Drag-drop upload, not in existing codebase |
| `PanelResizer` | 3-panel resizable layout, new pattern |
| `VoiceRecorder` | Audio input for chat, new feature |
| `SourceCitationPopover` | Citation linking, new feature |
| `TransformGrid` | Grid of transform options, new layout |
| `MindMapRenderer` | SVG mind map visualization, new |

---

## 10. AI Model Decisions

### Primary Models

| Task | Model | Reasoning |
|------|-------|-----------|
| **Document Generation** | Claude 3.5 Sonnet | Best at long-form structured writing, 200K context for multiple sources |
| **Summarization** | Claude 3.5 Haiku | Fast, cost-effective for summaries |
| **Chat / Q&A** | Claude 3.5 Sonnet | Strong reasoning with citations |
| **Translation** | Claude 3.5 Sonnet | Excellent multilingual capabilities, handles vernacular well |
| **Quiz Generation** | Claude 3.5 Sonnet | Good at structured output (JSON) |
| **Embeddings** | OpenAI text-embedding-3-small | Industry standard, 1536 dimensions, cost-effective |
| **Audio (TTS)** | ElevenLabs Multilingual v2 | Natural voice quality, multilingual support |
| **Transcription (STT)** | OpenAI Whisper (via API) | Best open STT, multilingual |
| **Video** | Replicate (Runway Gen-3) | Text-to-video, optional/premium feature |
| **Slides** | Claude 3.5 Sonnet + pptxgenjs | LLM generates structure, library renders PPTX |

### Model Selection Rationale

1. **Claude over GPT-4o for generation**: Superior at long-form writing with consistent structure, better at following complex formatting instructions, 200K context handles multiple large sources
2. **OpenAI for embeddings**: text-embedding-3-small is the most cost-effective high-quality embedding model, wide ecosystem support
3. **ElevenLabs over Google TTS**: More natural voice quality, better for long-form content (podcast-style), supports voice cloning for custom mentor voices
4. **Pinecone over Qdrant**: Managed service reduces ops burden, serverless tier available, excellent query performance

---

## 11. Infrastructure Requirements

### Storage

| Service | Purpose | Specs |
|---------|---------|-------|
| **DigitalOcean Spaces** | Source files (PDFs, audio, video) + generated outputs | S3-compatible, CDN-backed |
| **Pinecone** | Vector embeddings for RAG | Serverless, 1536 dimensions |
| **DigitalOcean Managed DB** | Workspace metadata, document content, chat history | PostgreSQL |

### Processing

| Requirement | Solution |
|-------------|----------|
| File upload (large files) | Presigned URLs → direct upload to Spaces |
| PDF parsing | `pdf-parse` (server-side, in API route) |
| Audio transcription | Whisper API (streaming) |
| Background jobs | Next.js API routes + polling (Phase 1), BullMQ + Redis (Phase 2) |
| Rate limiting | API route middleware |

### Environment Variables Needed

```env
# AI Services
ANTHROPIC_API_KEY=
OPENAI_API_KEY=
ELEVENLABS_API_KEY=

# Vector Store
PINECONE_API_KEY=
PINECONE_INDEX=
PINECONE_ENVIRONMENT=

# File Storage (DigitalOcean Spaces)
DO_SPACES_KEY=
DO_SPACES_SECRET=
DO_SPACES_BUCKET=
DO_SPACES_ENDPOINT=
DO_SPACES_REGION=

# Database
DATABASE_URL=

# App
NEXT_PUBLIC_APP_URL=
```

---

## 12. Advanced Features & Enhancements

### Phase 1 Enhancements (Ship with MVP)

| Feature | Description |
|---------|-------------|
| **Source Citation Linking** | AI responses include `[1]`, `[2]` citations that link back to exact source passages |
| **Context-Aware Answers** | RAG pipeline uses top-k relevant chunks, not entire documents |
| **Auto-save** | Document auto-saves every 30s with dirty-state indicator |
| **Export** | Export document as PDF or DOCX |

### Phase 2 Enhancements (Post-Launch)

| Feature | Description |
|---------|-------------|
| **Multi-Document Reasoning** | Query across multiple workspaces simultaneously |
| **Version History** | Git-like document versions with diff view and rollback |
| **Collaboration** | Real-time co-editing with cursor presence (Y.js + WebSocket) |
| **Smart Tagging** | AI auto-tags sources and documents for clustering |
| **Personal Knowledge Base** | Cross-workspace search, knowledge graph visualization |
| **Source Quality Scoring** | AI rates source relevance and reliability |
| **Template Library** | Pre-built document templates (research paper, lesson plan, report) |
| **Webhook Integrations** | Trigger actions on document events (Slack, email) |

### Phase 3 Enhancements (Scale)

| Feature | Description |
|---------|-------------|
| **Voice-First Interaction** | Full voice-to-document workflow |
| **Multi-Modal Sources** | Image analysis, diagram extraction |
| **Custom AI Agents** | User-defined AI personas with specific expertise |
| **API Access** | Public API for programmatic document generation |
| **Offline Mode** | PWA with local-first storage |

---

## 13. Open Notebook Reference Analysis

### What Open Notebook Does Well

1. **Multi-provider AI support** — Supports 16+ LLM providers via Esperanto abstraction layer. We can adopt a similar provider-agnostic approach.
2. **Fine-grained context control** — Users can select exactly which sources/notes reach the AI. Critical for quality responses.
3. **Podcast generation** — Multi-speaker podcast with customizable profiles. We should support this under "Audio" transform.
4. **Full-text + vector search** — Dual search strategy. We should implement both.
5. **Privacy-first** — Self-hostable. Important for enterprise LMS customers.

### What We Can Reuse (Conceptually)

| Open Notebook Feature | Our Adaptation |
|----------------------|----------------|
| Source ingestion pipeline | Adapt for our file types (PDF, URL, audio, video, text) |
| Notebook organization | Map to "Workspaces" within Documents |
| Customizable actions | Map to our "Transform" cards |
| Podcast generation | Reuse concept for Audio transform, add multi-voice support |
| Citation tracking | Implement in our RAG pipeline + editor |
| Provider abstraction | Use Anthropic as primary, OpenAI as fallback, keep interface abstract |

### What We Should Improve Over Open Notebook

| Area | Open Notebook | Our Improvement |
|------|--------------|-----------------|
| **UI/UX** | Basic Streamlit/Next UI | Enterprise-grade Trenning design system |
| **Editor** | Simple note-taking | Full rich text editor (TipTap) with AI inline assistance |
| **Transforms** | Podcast only | 10+ transforms (audio, video, slides, quiz, mind map, etc.) |
| **LMS Integration** | Standalone | Deep integration with courses, quizzes, learning paths |
| **Collaboration** | Single user | Multi-user with real-time co-editing (Phase 2) |
| **Mobile** | Not optimized | Responsive design from day one |
| **Deployment** | Docker self-host | Cloud-native on DigitalOcean with managed services |

---

## 14. Implementation Phases

### Phase 1: Core MVP (2-3 weeks)

**Week 1: Foundation**
- [ ] Set up `/documents` route and 3-panel layout
- [ ] Build SourcesPanel with file upload (PDF, text, URL)
- [ ] Implement source ingestion pipeline (extract → chunk → embed)
- [ ] Set up Pinecone vector store
- [ ] Set up DigitalOcean Spaces for file storage

**Week 2: Editor + AI**
- [ ] Integrate TipTap rich text editor
- [ ] Build AI writing assistant (expand, summarize, rewrite)
- [ ] Implement RAG chat pipeline
- [ ] Build AI Studio chat panel with citations
- [ ] Document auto-save

**Week 3: Transforms + Polish**
- [ ] Build transform grid UI
- [ ] Implement 3 core transforms: Audio, Slides, Quiz
- [ ] Translation support
- [ ] Export as PDF/DOCX
- [ ] Polish, responsive design, error handling

### Phase 2: Extended Transforms (1-2 weeks)
- [ ] Mind Map generation + renderer
- [ ] Flashcards generation
- [ ] Report/Summary generation
- [ ] Infographic generation
- [ ] Data Table extraction
- [ ] Video generation (premium)

### Phase 3: Advanced Features (2-3 weeks)
- [ ] Version history with diff view
- [ ] Multi-document reasoning
- [ ] Collaboration (Y.js)
- [ ] Template library
- [ ] Personal knowledge base
- [ ] Smart tagging & clustering

---

## Appendix A: TypeScript Interfaces

```typescript
// Core Types
interface Workspace {
  id: string;
  title: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
  sourceCount: number;
  documentWordCount: number;
}

interface Source {
  id: string;
  workspaceId: string;
  name: string;
  type: 'pdf' | 'text' | 'url' | 'audio' | 'video';
  status: 'uploading' | 'processing' | 'ready' | 'error';
  fileUrl: string;
  fileSize: number;
  extractedText?: string;
  chunkCount: number;
  createdAt: Date;
}

interface DocumentContent {
  id: string;
  workspaceId: string;
  title: string;
  content: string; // HTML or TipTap JSON
  wordCount: number;
  lastSaved: Date;
  version: number;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  timestamp: Date;
  inputType: 'text' | 'audio';
}

interface Citation {
  sourceId: string;
  sourceName: string;
  text: string;
  chunkIndex: number;
  relevanceScore: number;
}

interface TransformJob {
  id: string;
  workspaceId: string;
  type: TransformType;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  outputUrl?: string;
  error?: string;
  createdAt: Date;
}

type TransformType =
  | 'audio'
  | 'video'
  | 'slides'
  | 'mindmap'
  | 'report'
  | 'flashcards'
  | 'quiz'
  | 'infographic'
  | 'datatable'
  | 'translation';
```

---

## Appendix B: UI Wireframe (ASCII)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ [≡] trenning        [Ask AI]  [Search...]  [🔔] [AI] Ricky F.    ▼   │
├────┬─────────────────────────────────────────────────────────────────────┤
│ 🏠 │                                                                    │
│ 🔍 │  ┌─Sources─────────┐ ┌─Document Editor──────────┐ ┌─AI Studio────┐│
│ 📄 │  │ Sources (4)      │ │ 📝 My Research Document  │ │ [Actions|Chat]│
│ 📋 │  │ [+ Add Sources]  │ │ ─────────────────────────│ │              ││
│ 📊 │  │                  │ │ B I U H1 H2 • — "" 📎   │ │ 🔊 Audio    ││
│    │  │ 📄 Design.pdf    │ │                          │ │ 🎬 Video    ││
│    │  │    Ready ✓       │ │ The future of UI design  │ │ 📊 Slides   ││
│    │  │                  │ │ is shaped by several key │ │ 🧠 Mind Map ││
│    │  │ 🔗 article.com  │ │ trends. According to [1],│ │ 📋 Report   ││
│    │  │    Ready ✓       │ │ the integration of AI... │ │ 🃏 Flashcard││
│    │  │                  │ │                          │ │ ❓ Quiz     ││
│ ➕ │  │ 🎵 interview.mp3│ │      [AI: Expand ▾]      │ │ 📈 Infograph││
│ ⚡ │  │    Processing... │ │                          │ │ 📊 Data Tbl ││
│ 💬 │  │                  │ │                          │ │ 🌐 Translate││
│ ⚙️ │  │ 📝 notes.txt    │ │                          │ │              ││
│    │  │    Ready ✓       │ │                          │ │──────────────││
│ RF │  │                  │ │                          │ │ 💬 Chat...   ││
│    │  └──────────────────┘ └──────────────────────────┘ └──────────────┘│
│    │  Have an issue? Report An Issue                              [?]   │
└────┴────────────────────────────────────────────────────────────────────┘
```

---

*End of Execution Plan — Awaiting Approval*
