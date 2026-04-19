// Documents Workflow — TypeScript Interfaces

export interface Workspace {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  sourceCount: number;
  documentWordCount: number;
}

export type SourceType = 'pdf' | 'text' | 'url' | 'audio' | 'video' | 'image';
export type SourceStatus = 'uploading' | 'processing' | 'ready' | 'error';

export interface Source {
  id: string;
  workspaceId: string;
  name: string;
  type: SourceType;
  status: SourceStatus;
  fileUrl: string;
  fileSize: number;
  extractedText?: string;
  chunkCount: number;
  createdAt: string;
  icon: string;
  progress?: number;
}

export interface DocumentContent {
  id: string;
  workspaceId: string;
  title: string;
  content: string;
  wordCount: number;
  lastSaved: string;
  version: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  timestamp: string;
  inputType: 'text' | 'audio';
}

export interface Citation {
  sourceId: string;
  sourceName: string;
  text: string;
  chunkIndex: number;
  relevanceScore: number;
}

export type TransformType =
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

export type JobStatus = 'queued' | 'processing' | 'completed' | 'failed';

export interface TransformJob {
  id: string;
  workspaceId: string;
  type: TransformType;
  status: JobStatus;
  progress: number;
  outputUrl?: string;
  error?: string;
  createdAt: string;
}

// State
export interface DocumentsState {
  sources: Source[];
  sourcesLoading: boolean;
  document: DocumentContent;
  documentDirty: boolean;
  activeTab: 'actions' | 'chat';
  chatMessages: ChatMessage[];
  chatLoading: boolean;
  activeTransforms: TransformJob[];
  leftPanelCollapsed: boolean;
  rightPanelCollapsed: boolean;
}

export type DocumentsAction =
  | { type: 'ADD_SOURCE'; payload: Source }
  | { type: 'REMOVE_SOURCE'; payload: string }
  | { type: 'UPDATE_SOURCE_STATUS'; payload: { id: string; status: SourceStatus; progress?: number } }
  | { type: 'SET_DOCUMENT'; payload: Partial<DocumentContent> }
  | { type: 'SET_DOCUMENT_DIRTY'; payload: boolean }
  | { type: 'SET_ACTIVE_TAB'; payload: 'actions' | 'chat' }
  | { type: 'ADD_CHAT_MESSAGE'; payload: ChatMessage }
  | { type: 'SET_CHAT_LOADING'; payload: boolean }
  | { type: 'ADD_TRANSFORM_JOB'; payload: TransformJob }
  | { type: 'UPDATE_TRANSFORM_JOB'; payload: { id: string; status: JobStatus; progress?: number } }
  | { type: 'TOGGLE_PANEL'; payload: 'left' | 'right' };


// ── DASHBOARD TYPES ─────────────────────────────────────────

export type DocumentStatus = 'draft' | 'in_review' | 'completed' | 'archived';
export type ShareLevel = 'private' | 'team' | 'public';

export interface DocTag {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

export interface Collaborator {
  userId: string;
  name: string;
  initials: string;
  color: string;
  role: 'owner' | 'editor' | 'viewer';
  isOnline: boolean;
}

export interface DashboardDocument {
  // Identity
  id: string;
  workspaceId: string;
  title: string;
  slug: string;

  // Content Preview
  summary: string;
  coverColor: string;      // gradient CSS
  coverEmoji: string;      // e.g., "📄"

  // Metadata
  sourceCount: number;
  wordCount: number;
  estimatedReadTime: number;

  // Status
  status: DocumentStatus;
  isStarred: boolean;
  isAiGenerated: boolean;

  // Organization
  tags: DocTag[];
  folderId: string | null;
  projectId: string | null;

  // Collaboration
  ownerName: string;
  ownerInitials: string;
  ownerColor: string;
  collaborators: Collaborator[];
  shareLevel: ShareLevel;

  // Timestamps
  createdAt: string;
  updatedAt: string;
  lastOpenedAt: string;
}

export interface DocumentTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  coverColor: string;
  category: 'academic' | 'business' | 'creative' | 'technical';
  isFeatured: boolean;
}

export type DashboardViewMode = 'grid' | 'list';
export type DashboardTab = 'all' | 'starred' | 'shared' | 'archived';
export type DashboardSortBy = 'recent' | 'alphabetical' | 'oldest' | 'most-sources';
export type DashboardDateFilter = 'all' | 'today' | 'week' | 'month';
export type DashboardTypeFilter = 'all' | 'ai-generated' | 'manual';

export interface DashboardFilters {
  tags: string[];
  dateRange: DashboardDateFilter;
  type: DashboardTypeFilter;
}
