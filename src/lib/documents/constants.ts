// Documents Workflow — Constants

import { Headphones, Video, Presentation, Brain, FileText, CreditCard, HelpCircle, BarChart3, Table2, Languages } from 'lucide-react';
import type { Source, ChatMessage, DashboardDocument, DocumentTemplate, DocTag } from './types';

export const ACCEPTED_FILE_TYPES = {
  pdf: '.pdf',
  text: '.txt,.md,.doc,.docx,.rtf',
  audio: '.mp3,.wav,.m4a,.ogg,.webm',
  video: '.mp4,.mov,.avi,.webm',
  image: '.png,.jpg,.jpeg,.gif,.svg',
};

export const SOURCE_TYPE_ICONS: Record<string, string> = {
  pdf: '📄',
  text: '📝',
  url: '🔗',
  audio: '🎵',
  video: '🎬',
  image: '🖼️',
};

export const SOURCE_TYPE_COLORS: Record<string, string> = {
  pdf: 'var(--color-red)',
  text: 'var(--color-primary)',
  url: 'var(--color-cyan)',
  audio: 'var(--color-amber)',
  video: 'var(--color-magenta)',
  image: 'var(--color-green)',
};

export const TRANSFORM_ITEMS = [
  { type: 'audio' as const, label: 'Audio', description: 'Convert to podcast or narration', icon: Headphones, color: 'var(--color-amber)' },
  { type: 'video' as const, label: 'Video', description: 'Generate video presentation', icon: Video, color: 'var(--color-magenta)' },
  { type: 'slides' as const, label: 'Slide Deck', description: 'Create presentation slides', icon: Presentation, color: 'var(--color-primary)' },
  { type: 'mindmap' as const, label: 'Mind Map', description: 'Visualize key concepts', icon: Brain, color: 'var(--color-green)' },
  { type: 'report' as const, label: 'Report', description: 'Generate structured report', icon: FileText, color: 'var(--color-cyan)' },
  { type: 'flashcards' as const, label: 'Flashcards', description: 'Create study flashcards', icon: CreditCard, color: 'var(--color-red)' },
  { type: 'quiz' as const, label: 'Quiz', description: 'Auto-generate quiz questions', icon: HelpCircle, color: 'var(--color-primary-dark)' },
  { type: 'infographic' as const, label: 'Infographic', description: 'Visual data summary', icon: BarChart3, color: 'var(--color-teal-pink)' },
  { type: 'datatable' as const, label: 'Data Table', description: 'Extract tabular data', icon: Table2, color: 'var(--color-text-secondary)' },
  { type: 'translation' as const, label: 'Translate', description: 'Convert to another language', icon: Languages, color: 'var(--color-amber)' },
];

export const LANGUAGES = [
  'Hindi', 'Spanish', 'French', 'German', 'Japanese', 'Korean',
  'Chinese', 'Arabic', 'Portuguese', 'Russian', 'Tamil', 'Telugu',
  'Bengali', 'Marathi', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi',
];

// Mock sources for initial state
export const MOCK_SOURCES: Source[] = [
  { id: 's1', workspaceId: 'w1', name: 'UI Design Principles.pdf', type: 'pdf', status: 'ready', fileUrl: '#', fileSize: 2400000, chunkCount: 24, createdAt: new Date().toISOString(), icon: '📄' },
  { id: 's2', workspaceId: 'w1', name: 'Nielsen Norman Group Article', type: 'url', status: 'ready', fileUrl: 'https://nngroup.com/articles/ten-usability-heuristics', fileSize: 45000, chunkCount: 8, createdAt: new Date().toISOString(), icon: '🔗' },
  { id: 's3', workspaceId: 'w1', name: 'Expert Interview.mp3', type: 'audio', status: 'processing', fileUrl: '#', fileSize: 15000000, chunkCount: 0, createdAt: new Date().toISOString(), icon: '🎵', progress: 65 },
];

export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  { id: 'c1', role: 'assistant', content: 'Hello! I\'m your AI research assistant. I can help you explore your sources, generate documents, and answer questions. What would you like to work on?', citations: [], timestamp: new Date().toISOString(), inputType: 'text' },
];

export const INITIAL_DOCUMENT_CONTENT = `<h1>Untitled Document</h1><p>Start writing or use AI to generate content from your sources...</p>`;


// ── DASHBOARD MOCK DATA ─────────────────────────────────────

export const MOCK_TAGS: DocTag[] = [
  { id: 't1', name: 'UX Design', color: 'var(--color-primary)' },
  { id: 't2', name: 'Research', color: 'var(--color-cyan)' },
  { id: 't3', name: 'Strategy', color: 'var(--color-magenta)' },
  { id: 't4', name: 'Internal', color: 'var(--color-amber)' },
  { id: 't5', name: 'Client', color: 'var(--color-green)' },
  { id: 't6', name: 'Urgent', color: 'var(--color-red)' },
];

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(d.getHours() - Math.floor(Math.random() * 23));
  return d.toISOString();
}

function hoursAgo(hours: number): string {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return d.toISOString();
}

export const MOCK_DASHBOARD_DOCUMENTS: DashboardDocument[] = [
  {
    id: 'doc-1', workspaceId: 'w1', title: 'UI Design Principles — Research Summary',
    slug: 'ui-design-principles',
    summary: 'Comprehensive analysis of core UI design principles derived from Nielsen heuristics, user-centered design methodology, and modern accessibility standards.',
    coverColor: 'linear-gradient(135deg, #6466E9 0%, #584CE1 100%)',
    coverEmoji: '📘',
    sourceCount: 3, wordCount: 2450, estimatedReadTime: 10,
    status: 'draft', isStarred: true, isAiGenerated: true,
    tags: [MOCK_TAGS[0], MOCK_TAGS[1]],
    folderId: null, projectId: null,
    ownerName: 'Ricky F.', ownerInitials: 'RF', ownerColor: 'var(--color-primary)',
    collaborators: [
      { userId: 'u2', name: 'Annette B.', initials: 'AB', color: 'var(--color-cyan)', role: 'editor', isOnline: true },
    ],
    shareLevel: 'team',
    createdAt: daysAgo(5), updatedAt: hoursAgo(2), lastOpenedAt: hoursAgo(1),
  },
  {
    id: 'doc-2', workspaceId: 'w2', title: 'Q2 Product Roadmap Planning',
    slug: 'q2-product-roadmap',
    summary: 'Strategic roadmap for Q2 initiatives including feature prioritization, resource allocation, and cross-team coordination milestones.',
    coverColor: 'linear-gradient(135deg, #F3B33E 0%, #DC4838 100%)',
    coverEmoji: '🗺️',
    sourceCount: 5, wordCount: 1820, estimatedReadTime: 8,
    status: 'in_review', isStarred: true, isAiGenerated: false,
    tags: [MOCK_TAGS[2], MOCK_TAGS[5]],
    folderId: null, projectId: null,
    ownerName: 'Ricky F.', ownerInitials: 'RF', ownerColor: 'var(--color-primary)',
    collaborators: [
      { userId: 'u3', name: 'Devon E.', initials: 'DE', color: 'var(--color-amber)', role: 'editor', isOnline: false },
      { userId: 'u4', name: 'Kathryn M.', initials: 'KM', color: 'var(--color-green)', role: 'viewer', isOnline: true },
    ],
    shareLevel: 'team',
    createdAt: daysAgo(10), updatedAt: hoursAgo(5), lastOpenedAt: hoursAgo(3),
  },
  {
    id: 'doc-3', workspaceId: 'w3', title: 'User Research Interview Notes',
    slug: 'user-research-notes',
    summary: 'Compiled insights from 12 user interviews covering pain points, feature requests, and workflow observations across customer segments.',
    coverColor: 'linear-gradient(135deg, #64D990 0%, #57A9DC 100%)',
    coverEmoji: '💬',
    sourceCount: 12, wordCount: 3200, estimatedReadTime: 13,
    status: 'completed', isStarred: false, isAiGenerated: false,
    tags: [MOCK_TAGS[1], MOCK_TAGS[4]],
    folderId: null, projectId: null,
    ownerName: 'Annette B.', ownerInitials: 'AB', ownerColor: 'var(--color-cyan)',
    collaborators: [],
    shareLevel: 'private',
    createdAt: daysAgo(7), updatedAt: hoursAgo(26), lastOpenedAt: hoursAgo(25),
  },
  {
    id: 'doc-4', workspaceId: 'w4', title: 'Heuristic Evaluation Framework',
    slug: 'heuristic-evaluation',
    summary: 'Detailed framework for conducting heuristic evaluations on digital products with scoring rubrics and severity classification.',
    coverColor: 'linear-gradient(135deg, #CA48A5 0%, #6466E9 100%)',
    coverEmoji: '🔍',
    sourceCount: 2, wordCount: 1650, estimatedReadTime: 7,
    status: 'draft', isStarred: false, isAiGenerated: true,
    tags: [MOCK_TAGS[0]],
    folderId: null, projectId: null,
    ownerName: 'Ricky F.', ownerInitials: 'RF', ownerColor: 'var(--color-primary)',
    collaborators: [],
    shareLevel: 'private',
    createdAt: daysAgo(3), updatedAt: hoursAgo(48), lastOpenedAt: hoursAgo(48),
  },
  {
    id: 'doc-5', workspaceId: 'w5', title: 'Onboarding Flow Wireframes Documentation',
    slug: 'onboarding-wireframes',
    summary: 'Complete documentation of the redesigned onboarding flow including wireframes, user stories, and interaction specifications.',
    coverColor: 'linear-gradient(135deg, #57A9DC 0%, #66C1BC 100%)',
    coverEmoji: '🎨',
    sourceCount: 4, wordCount: 2100, estimatedReadTime: 9,
    status: 'in_review', isStarred: false, isAiGenerated: false,
    tags: [MOCK_TAGS[0], MOCK_TAGS[3]],
    folderId: null, projectId: null,
    ownerName: 'Devon E.', ownerInitials: 'DE', ownerColor: 'var(--color-amber)',
    collaborators: [
      { userId: 'u1', name: 'Ricky F.', initials: 'RF', color: 'var(--color-primary)', role: 'editor', isOnline: true },
    ],
    shareLevel: 'team',
    createdAt: daysAgo(4), updatedAt: hoursAgo(72), lastOpenedAt: hoursAgo(72),
  },
  {
    id: 'doc-6', workspaceId: 'w6', title: 'Competitor Analysis 2026',
    slug: 'competitor-analysis-2026',
    summary: 'Deep-dive analysis of 8 key competitors covering features, pricing, positioning, and strategic gaps in the market.',
    coverColor: 'linear-gradient(135deg, #DC4838 0%, #F3B33E 100%)',
    coverEmoji: '📊',
    sourceCount: 8, wordCount: 4100, estimatedReadTime: 17,
    status: 'completed', isStarred: true, isAiGenerated: true,
    tags: [MOCK_TAGS[2], MOCK_TAGS[1]],
    folderId: null, projectId: null,
    ownerName: 'Ricky F.', ownerInitials: 'RF', ownerColor: 'var(--color-primary)',
    collaborators: [],
    shareLevel: 'private',
    createdAt: daysAgo(14), updatedAt: daysAgo(7), lastOpenedAt: daysAgo(7),
  },
  {
    id: 'doc-7', workspaceId: 'w7', title: 'Design System Component Library',
    slug: 'design-system-components',
    summary: 'Complete reference for the Trenning design system including tokens, components, patterns, and usage guidelines.',
    coverColor: 'linear-gradient(135deg, #584CE1 0%, #CA48A5 100%)',
    coverEmoji: '🎯',
    sourceCount: 6, wordCount: 5200, estimatedReadTime: 22,
    status: 'completed', isStarred: false, isAiGenerated: false,
    tags: [MOCK_TAGS[0], MOCK_TAGS[3]],
    folderId: null, projectId: null,
    ownerName: 'Ricky F.', ownerInitials: 'RF', ownerColor: 'var(--color-primary)',
    collaborators: [
      { userId: 'u2', name: 'Annette B.', initials: 'AB', color: 'var(--color-cyan)', role: 'editor', isOnline: false },
      { userId: 'u5', name: 'Floyd M.', initials: 'FM', color: 'var(--color-green)', role: 'viewer', isOnline: false },
    ],
    shareLevel: 'team',
    createdAt: daysAgo(21), updatedAt: daysAgo(14), lastOpenedAt: daysAgo(10),
  },
  {
    id: 'doc-8', workspaceId: 'w8', title: 'Accessibility Audit Report',
    slug: 'accessibility-audit',
    summary: 'WCAG 2.1 AA compliance audit across key user flows with prioritized remediation recommendations.',
    coverColor: 'linear-gradient(135deg, #64D990 0%, #6466E9 100%)',
    coverEmoji: '♿',
    sourceCount: 3, wordCount: 2800, estimatedReadTime: 12,
    status: 'completed', isStarred: false, isAiGenerated: true,
    tags: [MOCK_TAGS[0], MOCK_TAGS[4]],
    folderId: null, projectId: null,
    ownerName: 'Kathryn M.', ownerInitials: 'KM', ownerColor: 'var(--color-green)',
    collaborators: [],
    shareLevel: 'team',
    createdAt: daysAgo(30), updatedAt: daysAgo(28), lastOpenedAt: daysAgo(28),
  },
  {
    id: 'doc-9', workspaceId: 'w9', title: 'Brand Guidelines Refresh',
    slug: 'brand-guidelines',
    summary: 'Updated brand guidelines covering voice, tone, typography, color palette, and visual identity standards.',
    coverColor: 'linear-gradient(135deg, #F3B33E 0%, #CA48A5 100%)',
    coverEmoji: '✨',
    sourceCount: 1, wordCount: 980, estimatedReadTime: 4,
    status: 'draft', isStarred: false, isAiGenerated: false,
    tags: [MOCK_TAGS[2]],
    folderId: null, projectId: null,
    ownerName: 'Ricky F.', ownerInitials: 'RF', ownerColor: 'var(--color-primary)',
    collaborators: [],
    shareLevel: 'private',
    createdAt: daysAgo(45), updatedAt: daysAgo(40), lastOpenedAt: daysAgo(35),
  },
];

export const MOCK_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'tpl-1', name: 'Blank Document', description: 'Start with an empty canvas',
    icon: '📄', coverColor: 'linear-gradient(135deg, #6B7280 0%, #9CA3AF 100%)',
    category: 'business', isFeatured: true,
  },
  {
    id: 'tpl-2', name: 'Research Paper', description: 'Academic paper with sections and citations',
    icon: '🎓', coverColor: 'linear-gradient(135deg, #6466E9 0%, #584CE1 100%)',
    category: 'academic', isFeatured: true,
  },
  {
    id: 'tpl-3', name: 'Meeting Notes', description: 'Structured template for meeting minutes',
    icon: '📝', coverColor: 'linear-gradient(135deg, #64D990 0%, #57A9DC 100%)',
    category: 'business', isFeatured: true,
  },
  {
    id: 'tpl-4', name: 'Lesson Plan', description: 'Course material with objectives and assessments',
    icon: '📚', coverColor: 'linear-gradient(135deg, #F3B33E 0%, #DC4838 100%)',
    category: 'academic', isFeatured: true,
  },
  {
    id: 'tpl-5', name: 'Project Proposal', description: 'Formal proposal with scope and timeline',
    icon: '💼', coverColor: 'linear-gradient(135deg, #CA48A5 0%, #6466E9 100%)',
    category: 'business', isFeatured: true,
  },
  {
    id: 'tpl-6', name: 'Creative Brief', description: 'Creative direction for design projects',
    icon: '🎨', coverColor: 'linear-gradient(135deg, #57A9DC 0%, #CA48A5 100%)',
    category: 'creative', isFeatured: false,
  },
];
