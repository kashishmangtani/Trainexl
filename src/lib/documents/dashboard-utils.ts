// Documents Dashboard — Utility Functions

import type { DashboardDocument, DashboardFilters, DashboardSortBy } from './types';

export function getRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getSmartGroup(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);
  const monthAgo = new Date(today);
  monthAgo.setDate(monthAgo.getDate() - 30);

  if (date >= today) return 'Today';
  if (date >= yesterday) return 'Yesterday';
  if (date >= weekAgo) return 'This Week';
  if (date >= monthAgo) return 'This Month';
  return 'Older';
}

export const GROUP_ORDER = ['Today', 'Yesterday', 'This Week', 'This Month', 'Older'];

export function groupDocumentsByTime(documents: DashboardDocument[]): Record<string, DashboardDocument[]> {
  const groups: Record<string, DashboardDocument[]> = {};

  documents.forEach((doc) => {
    const group = getSmartGroup(doc.updatedAt);
    if (!groups[group]) groups[group] = [];
    groups[group].push(doc);
  });

  return groups;
}

export function filterDocuments(
  documents: DashboardDocument[],
  searchQuery: string,
  filters: DashboardFilters,
  tab: 'all' | 'starred' | 'shared' | 'archived'
): DashboardDocument[] {
  return documents.filter((doc) => {
    // Tab filter
    if (tab === 'starred' && !doc.isStarred) return false;
    if (tab === 'shared' && doc.shareLevel === 'private') return false;
    if (tab === 'archived' && doc.status !== 'archived') return false;
    if (tab !== 'archived' && doc.status === 'archived') return false;

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesTitle = doc.title.toLowerCase().includes(q);
      const matchesSummary = doc.summary.toLowerCase().includes(q);
      const matchesTags = doc.tags.some((t) => t.name.toLowerCase().includes(q));
      if (!matchesTitle && !matchesSummary && !matchesTags) return false;
    }

    // Tag filter
    if (filters.tags.length > 0) {
      const docTagIds = doc.tags.map((t) => t.id);
      if (!filters.tags.some((t) => docTagIds.includes(t))) return false;
    }

    // Date filter
    if (filters.dateRange !== 'all') {
      const updated = new Date(doc.updatedAt);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (filters.dateRange === 'today' && updated < today) return false;
      if (filters.dateRange === 'week') {
        const w = new Date(today);
        w.setDate(w.getDate() - 7);
        if (updated < w) return false;
      }
      if (filters.dateRange === 'month') {
        const m = new Date(today);
        m.setDate(m.getDate() - 30);
        if (updated < m) return false;
      }
    }

    // Type filter
    if (filters.type === 'ai-generated' && !doc.isAiGenerated) return false;
    if (filters.type === 'manual' && doc.isAiGenerated) return false;

    return true;
  });
}

export function sortDocuments(documents: DashboardDocument[], sortBy: DashboardSortBy): DashboardDocument[] {
  const sorted = [...documents];
  switch (sortBy) {
    case 'recent':
      return sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    case 'oldest':
      return sorted.sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime());
    case 'alphabetical':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'most-sources':
      return sorted.sort((a, b) => b.sourceCount - a.sourceCount);
    default:
      return sorted;
  }
}

export function getDashboardStats(documents: DashboardDocument[]) {
  const nonArchived = documents.filter((d) => d.status !== 'archived');
  return {
    total: nonArchived.length,
    drafts: nonArchived.filter((d) => d.status === 'draft').length,
    completed: nonArchived.filter((d) => d.status === 'completed').length,
    starred: nonArchived.filter((d) => d.isStarred).length,
    shared: nonArchived.filter((d) => d.shareLevel !== 'private').length,
    aiGenerated: nonArchived.filter((d) => d.isAiGenerated).length,
  };
}
