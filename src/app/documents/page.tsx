'use client';

import { useState, useMemo, useEffect } from 'react';
import { Search, Grid3x3, List, ArrowDownUp, FileText, Sparkles, Star, Users, X } from 'lucide-react';
import NavigationTabs from '@/components/shared/NavigationTabs';
import DocumentCard from '@/components/documents/dashboard/DocumentCard';
import DocumentListRow from '@/components/documents/dashboard/DocumentListRow';
import NewDocumentDropdown from '@/components/documents/dashboard/NewDocumentDropdown';
import { MOCK_DASHBOARD_DOCUMENTS, MOCK_TAGS, MOCK_TEMPLATES } from '@/lib/documents/constants';
import type { DashboardDocument, DashboardViewMode, DashboardTab, DashboardSortBy, DashboardFilters } from '@/lib/documents/types';
import { filterDocuments, sortDocuments, groupDocumentsByTime, GROUP_ORDER, getDashboardStats } from '@/lib/documents/dashboard-utils';

const TABS: DashboardTab[] = ['all', 'starred', 'shared', 'archived'];
const TAB_LABELS: Record<DashboardTab, string> = {
  all: 'All Documents',
  starred: 'Starred',
  shared: 'Shared',
  archived: 'Archived',
};

const SORT_OPTIONS: { value: DashboardSortBy; label: string }[] = [
  { value: 'recent', label: 'Recently Updated' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'alphabetical', label: 'Alphabetical' },
  { value: 'most-sources', label: 'Most Sources' },
];

export default function DocumentsDashboardPage() {
  const [documents, setDocuments] = useState<DashboardDocument[]>(MOCK_DASHBOARD_DOCUMENTS);
  const [viewMode, setViewMode] = useState<DashboardViewMode>('grid');
  const [activeTab, setActiveTab] = useState<DashboardTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<DashboardSortBy>('recent');
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState<DashboardFilters>({ tags: [], dateRange: 'all', type: 'all' });

  // Persist view mode
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('documents-view-mode') : null;
    if (saved === 'grid' || saved === 'list') setViewMode(saved);
  }, []);
  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('documents-view-mode', viewMode);
  }, [viewMode]);

  const stats = useMemo(() => getDashboardStats(documents), [documents]);

  const filteredSorted = useMemo(() => {
    const filtered = filterDocuments(documents, searchQuery, filters, activeTab);
    return sortDocuments(filtered, sortBy);
  }, [documents, searchQuery, filters, activeTab, sortBy]);

  const groupedDocuments = useMemo(() => {
    if (sortBy !== 'recent' || activeTab !== 'all') return null;
    return groupDocumentsByTime(filteredSorted);
  }, [filteredSorted, sortBy, activeTab]);

  // Actions
  const handleStar = (id: string) => {
    setDocuments((prev) => prev.map((d) => d.id === id ? { ...d, isStarred: !d.isStarred } : d));
  };
  const handleArchive = (id: string) => {
    setDocuments((prev) => prev.map((d) => d.id === id ? { ...d, status: 'archived' as const } : d));
  };
  const handleDuplicate = (id: string) => {
    const orig = documents.find((d) => d.id === id);
    if (!orig) return;
    const dupe: DashboardDocument = {
      ...orig,
      id: `${id}-copy-${Date.now()}`,
      workspaceId: `${orig.workspaceId}-copy`,
      title: `${orig.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setDocuments((prev) => [dupe, ...prev]);
  };

  const tabsForNav = TABS.map((t) => TAB_LABELS[t]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            Documents
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
            All your AI-powered documents in one place
          </p>
        </div>
        <NewDocumentDropdown />
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        {[
          { label: 'Total Documents', value: stats.total, icon: FileText, color: 'var(--color-primary)' },
          { label: 'Drafts', value: stats.drafts, icon: FileText, color: 'var(--color-amber)' },
          { label: 'Starred', value: stats.starred, icon: Star, color: 'var(--color-amber)' },
          { label: 'AI-Generated', value: stats.aiGenerated, icon: Sparkles, color: 'var(--color-cyan)' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            }}>
              <Icon size={18} style={{ color: stat.color, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Templates Row */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            Start from template
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-3)' }}>
          {MOCK_TEMPLATES.slice(0, 5).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => { window.location.href = `/documents/new-${Date.now()}?template=${tpl.id}`; }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-2)',
                padding: 'var(--space-4)',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-primary)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                width: '32px', height: '32px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: tpl.coverColor,
                borderRadius: 'var(--radius-md)',
                fontSize: '16px',
              }}>
                {tpl.icon}
              </div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {tpl.name}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', lineHeight: 1.4 }}>
                {tpl.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tabs + Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
        <NavigationTabs
          tabs={tabsForNav}
          activeTab={TAB_LABELS[activeTab]}
          onTabChange={(label) => {
            const tab = TABS.find((t) => TAB_LABELS[t] === label);
            if (tab) setActiveTab(tab);
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          {/* Search */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-primary)',
          }}>
            <Search size={14} style={{ color: 'var(--color-text-tertiary)' }} />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none', outline: 'none', background: 'transparent',
                fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', width: '200px',
              }}
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--color-text-tertiary)' }}>
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setSortOpen(!sortOpen)}
              onBlur={() => setTimeout(() => setSortOpen(false), 150)}
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-3)',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-primary)',
              }}
            >
              <ArrowDownUp size={14} />
              {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
            </button>
            {sortOpen && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 4px)',
                right: 0,
                minWidth: '180px',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                padding: 'var(--space-1)',
                zIndex: 20,
              }}>
                {SORT_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => { setSortBy(o.value); setSortOpen(false); }}
                    style={{
                      width: '100%',
                      padding: 'var(--space-2) var(--space-3)',
                      background: sortBy === o.value ? 'var(--color-bg-secondary)' : 'none',
                      border: 'none',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-primary)',
                      textAlign: 'left',
                    }}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View toggle */}
          <div style={{ display: 'flex', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              style={{
                padding: 'var(--space-2) var(--space-3)',
                background: viewMode === 'grid' ? 'var(--color-bg-secondary)' : 'var(--color-bg-primary)',
                color: viewMode === 'grid' ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
              }}
            >
              <Grid3x3 size={14} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              style={{
                padding: 'var(--space-2) var(--space-3)',
                background: viewMode === 'list' ? 'var(--color-bg-secondary)' : 'var(--color-bg-primary)',
                color: viewMode === 'list' ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                border: 'none',
                borderLeft: '1px solid var(--color-border)',
                cursor: 'pointer',
                display: 'flex',
              }}
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Active filters display */}
      {(filters.tags.length > 0 || filters.dateRange !== 'all' || filters.type !== 'all') && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Filters:</span>
          {filters.tags.map((tagId) => {
            const tag = MOCK_TAGS.find((t) => t.id === tagId);
            if (!tag) return null;
            return (
              <span key={tagId} style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '2px 8px',
                background: 'var(--color-primary-light)',
                color: 'var(--color-primary)',
                borderRadius: 'var(--radius-full)',
                fontSize: '11px',
                fontWeight: 'var(--font-weight-medium)',
              }}>
                {tag.name}
                <button type="button" onClick={() => setFilters({ ...filters, tags: filters.tags.filter((t) => t !== tagId) })} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'inherit' }}>
                  <X size={10} />
                </button>
              </span>
            );
          })}
          <button
            type="button"
            onClick={() => setFilters({ tags: [], dateRange: 'all', type: 'all' })}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '11px', color: 'var(--color-text-tertiary)',
              textDecoration: 'underline',
            }}
          >
            Clear all
          </button>
        </div>
      )}

      {/* Documents Display */}
      {filteredSorted.length === 0 ? (
        <div style={{
          padding: 'var(--space-10)',
          textAlign: 'center',
          background: 'var(--color-bg-primary)',
          border: '1px dashed var(--color-border)',
          borderRadius: 'var(--radius-xl)',
        }}>
          <FileText size={40} style={{ color: 'var(--color-text-tertiary)', margin: '0 auto var(--space-4)' }} />
          <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
            No documents found
          </h3>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
            {searchQuery ? 'Try adjusting your search or filters' : 'Create your first document to get started'}
          </p>
        </div>
      ) : viewMode === 'list' ? (
        /* LIST VIEW */
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
          {/* List header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '32px 1fr 200px 100px 140px 120px 32px',
            gap: 'var(--space-3)',
            padding: 'var(--space-3) var(--space-4)',
            background: 'var(--color-bg-secondary)',
            borderBottom: '1px solid var(--color-border)',
            fontSize: '11px',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            <div></div>
            <div>Name</div>
            <div>Tags</div>
            <div style={{ textAlign: 'center' }}>Sources</div>
            <div>Owner</div>
            <div>Updated</div>
            <div></div>
          </div>
          {filteredSorted.map((doc) => (
            <DocumentListRow key={doc.id} doc={doc} onStar={handleStar} />
          ))}
        </div>
      ) : groupedDocuments ? (
        /* GRID VIEW with groups */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {GROUP_ORDER.filter((g) => groupedDocuments[g] && groupedDocuments[g].length > 0).map((groupName) => (
            <div key={groupName}>
              <div style={{
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-3)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                {groupName} <span style={{ color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-regular)' }}>· {groupedDocuments[groupName].length}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
                {groupedDocuments[groupName].map((doc) => (
                  <DocumentCard key={doc.id} doc={doc} onStar={handleStar} onArchive={handleArchive} onDuplicate={handleDuplicate} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* GRID VIEW flat */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
          {filteredSorted.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} onStar={handleStar} onArchive={handleArchive} onDuplicate={handleDuplicate} />
          ))}
        </div>
      )}
    </div>
  );
}
