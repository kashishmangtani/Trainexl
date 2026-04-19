# Trenning — Documents Dashboard Execution Plan
## Intermediate Dashboard Layer for Documents Workflow

> **Version:** 1.0
> **Author:** Senior Product Architect
> **Date:** April 2026
> **Status:** PLANNING — Awaiting Approval

---

## Table of Contents

- [Step 0 — Ideation & Enhancements](#step-0--ideation--enhancements)
- [Step 1 — Planning & Architecture](#step-1--planning--architecture)
- [Step 2 — Dashboard Design Logic](#step-2--dashboard-design-logic)
- [Step 3 — Backend Requirements](#step-3--backend-requirements)
- [Step 4 — Enhancements & Future Roadmap](#step-4--enhancements--future-roadmap)

---

# STEP 0 — IDEATION & ENHANCEMENTS

## 0.1 Current State Analysis

**What exists today:**
- Home → click "Documents" → opens workspace directly
- Workspace has 3 panels: Sources / Editor / AI Studio
- No way to browse or resume previous documents
- No document organization

**Pain points:**
- Users can't access past documents
- No way to organize multiple projects/notebooks
- No search or filtering across documents
- No collaboration awareness (who's working on what)
- No templates or quick-start options

## 0.2 Product Inspiration Analysis

### From NotebookLM
| Feature | Adaptation |
|---------|-----------|
| **Notebook cards** with cover gradient + emoji | Document cards with colored headers |
| **"Recent" auto-group** | Smart grouping by time |
| **Source count badge** | Show "3 sources" on each card |
| **Last edited timestamp** | "2 hours ago" style |
| **Featured notebook templates** | Pre-built document templates |

### From Notion
| Feature | Adaptation |
|---------|-----------|
| **Nested pages / workspaces** | Folder hierarchy (optional Phase 2) |
| **Cover images + icons** | Document thumbnails with emoji/gradient |
| **Quick actions on hover** | Duplicate, Star, Archive, Share |
| **Favorites / Starred** | Pin important documents to top |
| **Templates gallery** | "Research Paper", "Meeting Notes", "Lesson Plan" |
| **Database view with properties** | Table view with sortable columns |

### From Google Docs
| Feature | Adaptation |
|---------|-----------|
| **Recent documents with thumbnails** | Visual preview of first page |
| **Owner + shared with indicators** | Avatar stack showing collaborators |
| **Offline indicator** | Sync status on each card |
| **Filter by "Owned by me" / "Shared"** | Ownership filter |

## 0.3 Dashboard Enhancement Ideas

### Organization Systems

| System | Description | Complexity |
|--------|-------------|-----------|
| **Smart Groups** | Auto-grouped by time (Today, Yesterday, This Week, This Month, Older) | Low |
| **Manual Folders** | User creates folders to organize documents | Medium |
| **Tags System** | Multi-tag per document, color-coded | Low |
| **Projects** | Link documents to existing projects (reuse `projectsData`) | Medium |
| **Favorites/Starred** | Quick access to pinned documents | Low |
| **Smart Collections** | AI auto-groups related documents by topic | High |

### Tagging & Categorization

| Tag Type | Examples |
|----------|----------|
| **Status** | Draft, In Review, Completed, Archived |
| **Type** | Research, Lesson Plan, Report, Meeting Notes, Proposal |
| **Priority** | 🔴 Urgent, 🟡 Normal, 🟢 Low |
| **Subject/Topic** | UI Design, Marketing, Engineering (user-defined) |
| **AI-Generated** | ✨ Auto-marked for AI-created documents |

### Search & Filtering Enhancements

| Feature | Description |
|---------|-------------|
| **Global Full-Text Search** | Search inside document content, not just titles |
| **Semantic Search** | "Find documents about design principles" → AI-powered search via embeddings |
| **Recent Searches** | Quick access to previous searches |
| **Saved Filters** | Save filter combinations (e.g., "My Drafts This Week") |
| **Advanced Filters** | Multi-criteria (date + tag + owner + source count) |
| **Keyboard Shortcuts** | `Cmd+K` for quick search |

### Collaboration Features

| Feature | Description |
|---------|-------------|
| **Shared With Me** | Documents shared by others |
| **Collaborator Avatars** | Stack of mini avatars on each card |
| **Real-time Presence** | Green dot when someone is editing |
| **Comment Badge** | Number of unread comments |
| **Activity Feed** | "Ricky edited X 2h ago" style notifications |
| **Share from Dashboard** | Right-click menu → Share without opening |

### Discovery & Inspiration

| Feature | Description |
|---------|-------------|
| **Featured Templates** | Pre-built templates at top of dashboard |
| **Suggested Documents** | AI recommends based on recent activity |
| **Trending in Project** | Popular documents within current project |
| **Recently Viewed** | Documents you opened but didn't edit |

---

# STEP 1 — PLANNING & ARCHITECTURE

## 1.1 System Architecture

```
┌────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js)                         │
│                                                                    │
│  ┌──────────────┐        ┌──────────────────────────────────────┐│
│  │ Home         │  click │ NEW: Documents Dashboard             ││
│  │ (Dashboard)  │────────▶│ ┌──────────────────────────────────┐││
│  │              │        │ │ Header (Search + Filters + New)  │││
│  └──────────────┘        │ ├──────────────────────────────────┤││
│                          │ │ Quick Stats Row                  │││
│                          │ ├──────────────────────────────────┤││
│                          │ │ Smart Groups:                    │││
│                          │ │ ├─ Starred                       │││
│                          │ │ ├─ Recent (Today/Week/Month)     │││
│                          │ │ └─ All Documents (Grid/List)     │││
│                          │ └──────────────────────────────────┘││
│                          │                                      ││
│                          │ click card ──────▶ Workspace Page    ││
│                          │ click "+ New" ────▶ Workspace Page   ││
│                          └──────────────────────────────────────┘│
│                                      │                           │
│                                      ▼                           │
│                          ┌──────────────────────────────────────┐│
│                          │ EXISTING: /documents/[workspaceId]   ││
│                          │ 3-Panel Workspace (Unchanged)        ││
│                          └──────────────────────────────────────┘│
└────────────────────────────────────────────────────────────────────┘
                                       │
                                       ▼
┌────────────────────────────────────────────────────────────────────┐
│                      BACKEND (Next.js API)                         │
│                                                                    │
│  /api/documents/workspaces   (CRUD)                                │
│  /api/documents/search        (Full-text + semantic)               │
│  /api/documents/templates     (Pre-built starters)                 │
│  /api/documents/star          (Toggle favorite)                    │
│  /api/documents/archive       (Soft delete)                        │
└────────────────────────────────────────────────────────────────────┘
                                       │
                                       ▼
                              ┌─────────────────┐
                              │  Database       │
                              │  (PostgreSQL)   │
                              │                 │
                              │  workspaces     │
                              │  documents      │
                              │  tags           │
                              │  collaborators  │
                              │  activity_log   │
                              └─────────────────┘
```

## 1.2 User Flow (Dashboard → Workspace)

### Flow A: Access Existing Document

```
1. User clicks "Documents" in sidebar
   ↓
2. Loads /documents (new Dashboard page)
   ├── Shows stats (total docs, drafts, shared)
   ├── Shows search bar at top
   ├── Shows smart groups (Starred, Recent)
   └── Shows document grid/list
   ↓
3. User searches or browses
   ↓
4. User clicks a document card
   ↓
5. Redirects to /documents/[workspaceId]
   ↓
6. Opens existing 3-panel workspace
   ├── Sources panel (left)
   ├── Editor panel (center)
   └── AI Studio panel (right)
```

### Flow B: Create New Document

```
1. User clicks "Documents" in sidebar
   ↓
2. Loads /documents (Dashboard)
   ↓
3. User clicks "+ New Document" button
   ├── Option A: Blank workspace
   └── Option B: Start from template
   ↓
4. Creates new workspace record in DB
   ↓
5. Redirects to /documents/[newWorkspaceId]
   ↓
6. Opens fresh 3-panel workspace
```

### Flow C: Quick Actions from Dashboard

```
1. User hovers over a document card
   ↓
2. Sees action icons appear:
   ├── ⭐ Star/Unstar
   ├── 📋 Duplicate
   ├── 🔗 Share
   ├── 🗂️ Move to folder
   └── 🗑️ Archive
   ↓
3. User clicks action
   ↓
4. Action executes without leaving dashboard
```

## 1.3 Component Breakdown

### New Components

```
src/app/documents/
├── page.tsx                              # MODIFIED: Dashboard (replaces direct workspace)
├── [workspaceId]/
│   └── page.tsx                          # NEW: Workspace at dynamic route
└── workspace/
    └── page.tsx                          # (Optional: blank starter)

src/components/documents/dashboard/
├── DocumentsHeader.tsx                   # Title + Search + New button
├── DocumentsStatsRow.tsx                 # Stats: Total / Drafts / Shared / Starred
├── DocumentsToolbar.tsx                  # Filters + View toggle + Sort
├── DocumentCard.tsx                      # Single card (grid view)
├── DocumentListRow.tsx                   # Single row (list view)
├── SmartGroup.tsx                        # Group wrapper (e.g., "Today", "This Week")
├── EmptyState.tsx                        # "No documents yet" placeholder
├── NewDocumentDropdown.tsx               # Dropdown: Blank / From template
├── TemplateGallery.tsx                   # Template cards row
├── FilterChips.tsx                       # Active filter indicators (reuse shared)
├── DocumentCardActions.tsx               # Hover actions (star, duplicate, archive)
├── SearchResults.tsx                     # Results view when searching
└── DocumentContextMenu.tsx               # Right-click menu
```

### Reused from Existing

```
From src/components/shared/:
├── Modal                    # For delete confirmation, rename dialog
├── SearchBar                # Dashboard search input
├── NavigationTabs           # View switcher (All/Starred/Shared/Archived)
├── ViewToggle               # Grid ↔ List
├── SortDropdown             # Sort by: Recent, Alphabetical, etc.
├── FilterChips              # Active filters display
├── Avatar                   # Collaborator avatars
├── TagPill                  # Tag display
├── ProgressBar              # Loading state
└── StatCard                 # Stats tiles

From src/components/layout/:
├── LayoutShell              # Page wrapper (sidebar + main)
├── Sidebar                  # Left nav (no changes)
└── HelpWidget               # Help button
```

## 1.4 File Structure

```
src/
├── app/
│   └── documents/
│       ├── page.tsx                      # 🔄 MODIFIED — Now shows dashboard
│       ├── [workspaceId]/
│       │   └── page.tsx                  # ✨ NEW — Workspace at dynamic route
│       └── api/
│           └── workspaces/
│               ├── route.ts              # GET all, POST new
│               ├── [id]/route.ts         # GET/PUT/DELETE specific
│               ├── [id]/star/route.ts    # POST toggle favorite
│               └── search/route.ts       # POST semantic search
│
├── components/
│   └── documents/
│       ├── dashboard/                    # ✨ NEW folder
│       │   ├── DocumentsHeader.tsx
│       │   ├── DocumentsStatsRow.tsx
│       │   ├── DocumentsToolbar.tsx
│       │   ├── DocumentCard.tsx
│       │   ├── DocumentListRow.tsx
│       │   ├── SmartGroup.tsx
│       │   ├── EmptyState.tsx
│       │   ├── NewDocumentDropdown.tsx
│       │   ├── TemplateGallery.tsx
│       │   ├── DocumentCardActions.tsx
│       │   └── DocumentContextMenu.tsx
│       ├── panels/                       # 🔒 UNCHANGED
│       │   ├── SourcesPanel.tsx
│       │   ├── DocumentEditorPanel.tsx
│       │   └── AIStudioPanel.tsx
│       ├── sources/                      # 🔒 UNCHANGED
│       │   └── SourceItem.tsx
│       └── ...
│
└── lib/
    └── documents/
        ├── types.ts                      # 🔄 EXTEND — Add DashboardDocument type
        ├── constants.ts                  # 🔄 EXTEND — Add templates, mock dashboard data
        ├── context.tsx                   # 🔒 UNCHANGED
        └── dashboard-utils.ts            # ✨ NEW — Date grouping, sorting helpers
```

## 1.5 State Management

### Dashboard Page State

```typescript
interface DocumentsDashboardState {
  // Data
  documents: DashboardDocument[];
  templates: DocumentTemplate[];
  isLoading: boolean;
  error: string | null;

  // View
  viewMode: 'grid' | 'list';
  activeTab: 'all' | 'starred' | 'shared' | 'archived';

  // Search & Filter
  searchQuery: string;
  filters: {
    tags: string[];
    dateRange: 'all' | 'today' | 'week' | 'month';
    type: 'all' | 'ai-generated' | 'manual';
    owner: 'all' | 'me' | 'others';
  };
  sortBy: 'recent' | 'alphabetical' | 'oldest' | 'most-sources';

  // UI State
  selectedDocumentId: string | null;
  contextMenuPos: { x: number; y: number } | null;
  showNewDocumentDropdown: boolean;
}
```

**Approach:** React `useState` for local state (matches existing codebase pattern). Data fetched via `useEffect` → later replaced with server components when API is ready.

### Workspace State (Unchanged)

Existing `DocumentsContext` remains untouched. Workspace page receives `workspaceId` as prop and loads its own state.

## 1.6 Document Data Model

```typescript
interface DashboardDocument {
  // Identity
  id: string;
  workspaceId: string;          // Links to 3-panel workspace
  title: string;
  slug: string;                 // URL-friendly

  // Content Preview
  summary: string;              // First 200 chars or AI-generated
  previewImage?: string;        // Optional cover image
  coverColor: string;           // Gradient color if no image
  coverEmoji: string;           // Default "📄" if no emoji

  // Metadata
  sourceCount: number;          // How many sources attached
  wordCount: number;
  estimatedReadTime: number;    // In minutes

  // Status
  status: 'draft' | 'in_review' | 'completed' | 'archived';
  isStarred: boolean;
  isAiGenerated: boolean;

  // Organization
  tags: Tag[];
  folderId: string | null;
  projectId: string | null;     // Link to existing project

  // Collaboration
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  collaborators: Collaborator[];
  shareLevel: 'private' | 'team' | 'public';

  // Timestamps
  createdAt: string;
  updatedAt: string;
  lastOpenedAt: string;
  lastEditedBy: string;

  // Version
  currentVersion: number;
  totalVersions: number;
}

interface Tag {
  id: string;
  name: string;
  color: string;                // Hex or CSS var
  icon?: string;
}

interface Collaborator {
  userId: string;
  name: string;
  avatar: string;
  role: 'owner' | 'editor' | 'viewer';
  isOnline: boolean;
}

interface DocumentTemplate {
  id: string;
  name: string;                 // "Research Paper", "Meeting Notes"
  description: string;
  icon: string;
  coverColor: string;
  category: 'academic' | 'business' | 'creative' | 'technical';
  previewContent: string;       // Pre-filled TipTap JSON
  suggestedSources: string[];
}
```

## 1.7 Tech Stack

| Layer | Technology | Status |
|-------|-----------|--------|
| Framework | Next.js 16 | ✅ Existing |
| UI | React 19 + TypeScript | ✅ Existing |
| Styling | Inline styles + CSS vars | ✅ Existing |
| Icons | Lucide React | ✅ Existing |
| State | React useState + Context | ✅ Existing |
| Date handling | Native Intl API | ✅ No lib needed |
| Drag-drop (future) | @dnd-kit/core | ❌ Add in Phase 2 |
| Full-text search | Fuse.js (client) or Postgres FTS (server) | ❌ Phase 2 |
| Semantic search | Pinecone (reuse existing setup) | ❌ Phase 3 |

## 1.8 Reusable Components from Home Screen

| Component | Location | Reuse Purpose |
|-----------|----------|---------------|
| `LayoutShell` | `layout/` | Page wrapper with sidebar |
| `Sidebar` | `layout/` | Left navigation (no changes needed) |
| `HelpWidget` | `layout/` | Help button |
| `SearchBar` | `shared/` | Top search input |
| `NavigationTabs` | `shared/` | Tab switcher (All/Starred/Shared) |
| `ViewToggle` | `shared/` | Grid ↔ List toggle |
| `SortDropdown` | `shared/` | Sort selector |
| `FilterChips` | `shared/` | Active filter indicators |
| `Avatar` | `shared/` | User/collaborator avatars |
| `TagPill` | `shared/` | Document tags |
| `Modal` | `shared/` | Delete confirm, rename dialog |
| `StatCard` | `shared/` | Stats row tiles |
| `ContentCard` | `shared/` | Base card styling pattern |

---

# STEP 2 — DASHBOARD DESIGN LOGIC

## 2.1 Card vs List Approach — Recommendation: **BOTH (Toggle)**

### Primary: Grid View (Cards) — Default

**Why cards are primary:**
- **Visual recognition**: Cover colors + emojis help users identify docs at a glance
- **Scannable**: Eye can scan many items quickly
- **Showcases AI features**: Shows source count, preview, tags prominently
- **Matches NotebookLM pattern**: Familiar mental model
- **Desktop-optimized**: Good use of widescreen space

**Card Layout (3 columns at 1440px):**
```
┌─────────────────────────┐
│ 📄                       │  ← Emoji (top-left)
│    [Cover Gradient]      │  ← Color background
│                          │
│ ⭐ ✨ [3 sources]        │  ← Badges
│                          │
│ Document Title           │  ← H3 (truncate 2 lines)
│ Short preview summary... │  ← Body text (truncate 2 lines)
│                          │
│ [#UX] [#Design] +1       │  ← Tag pills
│                          │
│ ─────────────────────    │  ← Divider
│ 👤👤  •  2h ago    ⋯    │  ← Avatars + timestamp + menu
└─────────────────────────┘
```

### Secondary: List View — For Power Users

**Why list view matters:**
- **Dense information**: See 20+ documents without scrolling
- **Sortable columns**: Quick sorting by any field
- **Familiar**: Users coming from Google Drive expect it
- **Better for large collections**: 100+ documents

**List Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ ☐ 📄 Title           Tags      Sources  Owner    Updated    Status │
├─────────────────────────────────────────────────────────────────────┤
│ ☐ 📘 UI Principles  UX, Dsgn   3        You      2h ago    Draft  │
│ ☐ 📗 Meeting Notes  Internal   0        RF       1d ago    Done   │
│ ☐ 📙 Research Prep  AI ✨       5        You      3d ago    Draft  │
└─────────────────────────────────────────────────────────────────────┘
```

### Toggle Persistence
Save user's preference in `localStorage` with key `documents-view-mode` so it persists across sessions.

## 2.2 Pagination / Infinite Scroll — Recommendation: **Hybrid**

### Smart Grouping + "Load More"

**For <50 documents:**
- Show all, grouped by smart time buckets
- No pagination needed

**For 50-200 documents:**
- Show first 30 cards initially
- "Load More" button at bottom
- Lazy-load on click

**For 200+ documents:**
- Infinite scroll with Intersection Observer
- Virtual scrolling for list view (react-window)
- Background prefetch next page

### Grouping Logic
```
Smart Groups (auto):
├── ⭐ Starred              (always shown at top)
├── 📅 Today                (edited today)
├── 📆 Yesterday
├── 📅 This Week            (Mon-Sun)
├── 📆 This Month
└── 📚 Older               (collapsed by default)
```

**Why grouping beats pure pagination:**
- Users think in time, not page numbers
- Matches mental model ("I worked on that yesterday")
- Natural pagination without "Next/Previous" buttons

## 2.3 Performance Considerations

### Initial Load
| Metric | Target |
|--------|--------|
| First paint | <500ms |
| Interactive | <1s |
| Documents rendered | <100ms per 30 cards |

### Optimization Strategies

| Strategy | Implementation |
|----------|---------------|
| **Code splitting** | Dashboard separate from Workspace bundle |
| **Image lazy loading** | `loading="lazy"` on cover images |
| **Virtual scrolling** | react-window for 100+ items in list view |
| **Debounced search** | 300ms debounce on search input |
| **Memoized filters** | `useMemo` for filter/sort operations |
| **Server components** | Use RSC for initial data fetch (Next.js 16) |
| **Optimistic UI** | Star/archive actions update instantly, sync in background |
| **Prefetch on hover** | Prefetch workspace route on card hover |
| **Skeleton loaders** | Show placeholders during load |

### Bundle Size Budget
```
Dashboard page: <50KB (gzipped)
├── React components: ~20KB
├── Lucide icons (tree-shaken): ~10KB
├── Utilities: ~5KB
└── Styles (inline): ~15KB
```

---

# STEP 3 — BACKEND REQUIREMENTS

## 3.1 API Endpoints

### Workspaces CRUD

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/documents/workspaces` | List all documents (paginated, filtered) |
| `GET` | `/api/documents/workspaces/:id` | Get single workspace metadata |
| `POST` | `/api/documents/workspaces` | Create new workspace (+ optional template) |
| `PUT` | `/api/documents/workspaces/:id` | Update title, tags, status |
| `DELETE` | `/api/documents/workspaces/:id` | Soft delete (move to archive) |
| `POST` | `/api/documents/workspaces/:id/duplicate` | Clone a workspace |
| `POST` | `/api/documents/workspaces/:id/restore` | Restore from archive |

### Query Parameters for GET

```typescript
GET /api/documents/workspaces?
  search=ui design&
  tags=ux,design&
  status=draft&
  owner=me&
  sort=recent&
  order=desc&
  page=1&
  limit=30&
  includeArchived=false
```

### Response Format

```typescript
{
  documents: DashboardDocument[],
  pagination: {
    total: 142,
    page: 1,
    limit: 30,
    hasMore: true
  },
  stats: {
    total: 142,
    drafts: 45,
    shared: 12,
    starred: 8
  }
}
```

### Search Endpoint

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/documents/search` | Full-text + semantic search |

```typescript
POST /api/documents/search
{
  query: "design principles",
  mode: "hybrid",      // "fulltext" | "semantic" | "hybrid"
  filters: { ... },
  limit: 20
}
```

### Star / Archive Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/documents/workspaces/:id/star` | Toggle favorite |
| `POST` | `/api/documents/workspaces/:id/archive` | Archive |
| `POST` | `/api/documents/workspaces/:id/unarchive` | Unarchive |

### Tags Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/documents/tags` | List all user tags |
| `POST` | `/api/documents/tags` | Create new tag |
| `POST` | `/api/documents/workspaces/:id/tags` | Add/remove tags from doc |
| `DELETE` | `/api/documents/tags/:id` | Delete tag |

### Templates

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/documents/templates` | List all templates |
| `GET` | `/api/documents/templates/:id` | Get template details |

## 3.2 Database Schema

```sql
-- Workspaces (main document entity)
CREATE TABLE workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE,
  summary TEXT,
  cover_emoji VARCHAR(10) DEFAULT '📄',
  cover_color VARCHAR(50) DEFAULT 'var(--color-primary)',
  content_json JSONB,           -- TipTap document JSON
  word_count INT DEFAULT 0,
  source_count INT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'draft',
  is_starred BOOLEAN DEFAULT FALSE,
  is_ai_generated BOOLEAN DEFAULT FALSE,
  is_archived BOOLEAN DEFAULT FALSE,
  folder_id UUID REFERENCES folders(id),
  project_id UUID REFERENCES projects(id),
  owner_id UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  last_opened_at TIMESTAMPTZ DEFAULT NOW(),
  last_edited_by UUID REFERENCES users(id),
  current_version INT DEFAULT 1
);

CREATE INDEX idx_workspaces_owner ON workspaces(owner_id);
CREATE INDEX idx_workspaces_updated ON workspaces(updated_at DESC);
CREATE INDEX idx_workspaces_starred ON workspaces(is_starred) WHERE is_starred = TRUE;
CREATE INDEX idx_workspaces_archived ON workspaces(is_archived);
CREATE INDEX idx_workspaces_search ON workspaces USING gin(to_tsvector('english', title || ' ' || COALESCE(summary, '')));

-- Tags (many-to-many with workspaces)
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL,
  color VARCHAR(50),
  icon VARCHAR(10),
  owner_id UUID REFERENCES users(id),
  UNIQUE(owner_id, name)
);

CREATE TABLE workspace_tags (
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (workspace_id, tag_id)
);

-- Collaborators
CREATE TABLE workspace_collaborators (
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  role VARCHAR(20) DEFAULT 'viewer',   -- 'owner', 'editor', 'viewer'
  added_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (workspace_id, user_id)
);

-- Folders (optional organization)
CREATE TABLE folders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  parent_id UUID REFERENCES folders(id),
  owner_id UUID REFERENCES users(id),
  color VARCHAR(50),
  icon VARCHAR(10),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Templates
CREATE TABLE document_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  category VARCHAR(50),
  icon VARCHAR(10),
  cover_color VARCHAR(50),
  preview_content JSONB,        -- TipTap JSON
  is_featured BOOLEAN DEFAULT FALSE,
  usage_count INT DEFAULT 0
);

-- Activity Log (for "Recent activity" feed)
CREATE TABLE workspace_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  action VARCHAR(50),           -- 'created', 'edited', 'shared', 'archived'
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_activity_workspace ON workspace_activity(workspace_id, created_at DESC);
```

## 3.3 Storage Considerations

### Document Content
- **Small docs (<10KB)**: Store directly in `workspaces.content_json` (JSONB)
- **Large docs (>10KB)**: Store pointer in DB, content in object storage (DigitalOcean Spaces)
- **Version history**: Separate `workspace_versions` table with diff storage

### Cover Images
- **Option A**: User-uploaded → DigitalOcean Spaces with CDN
- **Option B**: AI-generated gradient covers (no storage needed)
- **Recommended**: Start with gradient covers, add image upload in Phase 2

### Search Indexing
- **Phase 1**: PostgreSQL full-text search (`tsvector`) — free, fast for <100k docs
- **Phase 2**: Add semantic search via Pinecone (reuse existing AI infrastructure)
- **Phase 3**: Elasticsearch if scale exceeds PostgreSQL capability

### Caching Strategy
```
Dashboard data flow:
Browser cache (5 min) → CDN (1 min) → Redis (10 min) → PostgreSQL
```

### Size Estimates (for capacity planning)
```
Average document: ~20KB JSON + ~5KB metadata = 25KB
10,000 documents: ~250MB
100,000 documents: ~2.5GB (manageable in single DB)
1,000,000 documents: Need sharding/partitioning
```

---

# STEP 4 — ENHANCEMENTS & FUTURE ROADMAP

## 4.1 Phase 1 — MVP Enhancements (Ship with Dashboard)

| Feature | Description | Priority |
|---------|-------------|----------|
| **AI Summary Preview** | First 2 lines AI-generated from content | ⭐⭐⭐ |
| **Auto-save indicator** | "Saved 2m ago" on each card | ⭐⭐⭐ |
| **Smart time grouping** | Today/Yesterday/This Week auto-groups | ⭐⭐⭐ |
| **Star/favorite** | Quick toggle on cards | ⭐⭐⭐ |
| **Archive** | Soft delete with restore | ⭐⭐ |
| **Duplicate** | Clone document with one click | ⭐⭐ |
| **Templates gallery** | 5-6 starter templates | ⭐⭐ |
| **Hover quick actions** | Star, share, more on hover | ⭐⭐ |

## 4.2 Phase 2 — Post-Launch (1-2 months)

| Feature | Description |
|---------|-------------|
| **Version History** | See all edits, restore previous versions, diff view |
| **Folder Structure** | Drag-drop organization into folders |
| **Custom Tags** | User-defined tags with colors |
| **Sharing & Permissions** | Share link with view/edit/comment access levels |
| **Real-time Collaboration** | See who's editing right now (presence indicators) |
| **Comments & Mentions** | Inline comments with @mentions |
| **Export Options** | PDF, DOCX, Markdown export from dashboard |
| **Bulk Actions** | Select multiple docs → bulk archive, tag, move |
| **Activity Feed** | "Ricky edited X" activity stream |

## 4.3 Phase 3 — Advanced Features (3-6 months)

| Feature | Description |
|---------|-------------|
| **AI Auto-tagging** | AI suggests tags based on content |
| **Smart Collections** | AI auto-groups related documents |
| **Semantic Search** | "Find docs about design" via embeddings |
| **Content Analytics** | Reading time, word count trends, edit frequency |
| **Cross-document Linking** | Reference other documents ([[doc]]) |
| **Workspace Templates** | Save custom templates from existing docs |
| **Document Sharing Link** | Public view-only links with expiration |
| **Embed Documents** | Embed in other pages/courses |
| **API for 3rd-party apps** | REST API for external integrations |

## 4.4 Monetization Opportunities

| Tier | Features | Target |
|------|----------|--------|
| **Free** | 10 documents, basic templates, solo only | Individual learners |
| **Pro ($15/mo)** | Unlimited docs, all templates, version history, 1 collaborator | Freelancers |
| **Team ($30/user/mo)** | Everything in Pro + real-time collab + comments + shared workspaces | Small teams |
| **Enterprise (custom)** | SSO, audit logs, custom templates, API access, dedicated support | Orgs |

## 4.5 Differentiators vs Competitors

| Feature | Trenning | Notion | NotebookLM | Google Docs |
|---------|----------|--------|------------|-------------|
| **LMS Integration** | ✅ | ❌ | ❌ | ❌ |
| **Source-grounded AI** | ✅ | ⚠️ | ✅ | ❌ |
| **Quiz generation from docs** | ✅ | ❌ | ❌ | ❌ |
| **Mentor review workflow** | ✅ | ❌ | ❌ | ❌ |
| **Video/Audio transforms** | ✅ | ❌ | ✅ | ❌ |
| **Course material grounding** | ✅ | ❌ | ❌ | ❌ |

---

## Implementation Timeline

### Sprint 1 (Week 1) — Foundation
- [ ] Create `/documents/[workspaceId]` route
- [ ] Move existing workspace to dynamic route
- [ ] Build Dashboard page skeleton
- [ ] Add DashboardDocument types and mock data
- [ ] Update sidebar link

### Sprint 2 (Week 2) — Dashboard UI
- [ ] Build DocumentCard + DocumentListRow
- [ ] Build DocumentsHeader with search
- [ ] Build DocumentsToolbar (filters + view toggle)
- [ ] Implement smart time grouping
- [ ] Grid/List view toggle

### Sprint 3 (Week 3) — Actions & Polish
- [ ] Star/favorite functionality
- [ ] Archive/delete flow
- [ ] Hover quick actions
- [ ] Empty state
- [ ] Loading skeletons
- [ ] Keyboard shortcuts (Cmd+K search)

### Sprint 4 (Week 4) — Templates & Backend
- [ ] Template gallery UI
- [ ] API routes (mock or real)
- [ ] Database schema
- [ ] Integration testing
- [ ] Responsive design check

---

## Critical Constraints

### What MUST NOT Change
1. **Existing workspace 3-panel layout** — Sources/Editor/AI Studio stays identical
2. **Workspace state management** — `DocumentsContext` unchanged
3. **Existing routes that other features use** — No breaking changes
4. **Design system tokens** — Use existing CSS variables

### What MUST Change
1. `/documents` route now shows Dashboard (not workspace)
2. Workspace moves to `/documents/[workspaceId]`
3. Sidebar "Documents" link still points to `/documents` (now opens Dashboard)
4. Home page "Documents" quick action stays at `/documents`

### Migration Path
```
Before: /documents → Workspace (direct)
After:  /documents → Dashboard → /documents/new → Workspace
        /documents → Dashboard → /documents/[id] → Workspace
```

No breaking changes for users — clicking "Documents" still works, just adds a layer.

---

*End of Execution Plan — Awaiting Approval*
