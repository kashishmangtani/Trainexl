'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { contentData } from '@/lib/mock-data';
import TitleBar from '@/components/content/TitleBar';
import FilterChips from '@/components/shared/FilterChips';
import SearchBar from '@/components/shared/SearchBar';
import ViewToggle from '@/components/shared/ViewToggle';
import SortDropdown from '@/components/shared/SortDropdown';
import ContentCard from '@/components/shared/ContentCard';
import ContentListRow from '@/components/content/ContentListRow';
import CreateContentModal from '@/components/content/CreateContentModal';

export default function ContentBrowsePage() {
  const router = useRouter();
  const d = contentData;
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [modalOpen, setModalOpen] = useState(false);
  const [chips, setChips] = useState(d.filterChips);
  const [search, setSearch] = useState('');

  const handleRemoveChip = (label: string) => {
    setChips((prev) => prev.map((c) => c.label === label ? { ...c, active: false } : c));
  };

  const handleReset = () => {
    setChips((prev) => prev.map((c) => ({ ...c, active: false })));
  };

  const filteredItems = d.contentItems;

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: 'calc(100vh - var(--space-10) * 2)',
          margin: 'calc(-1 * var(--space-10)) calc(-1 * var(--grid-margin))',
          background: 'var(--color-bg-primary)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          border: '1px solid var(--color-border)',
        }}
      >
        {/* Main content area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--color-bg-secondary)' }}>
          {/* Title Bar */}
          <div style={{ background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border)' }}>
            <TitleBar
              workspaceName={d.workspace.name}
              members={d.workspace.members}
              onNewContent={() => router.push('/course/create')}
            />
          </div>

          {/* Filter row */}
          <div style={{ padding: 'var(--space-4) var(--space-6)', background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border)' }}>
            <FilterChips chips={chips} onRemove={handleRemoveChip} onReset={handleReset} />
          </div>

          {/* Toolbar: count + search + sort + view */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'var(--space-4) var(--space-6)',
            }}
          >
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
              {filteredItems.length} content
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
              <div style={{ width: '200px' }}>
                <SearchBar placeholder="Search..." value={search} onChange={setSearch} />
              </div>
              <SortDropdown value="Date Created" />
              <ViewToggle view={viewMode} onToggle={setViewMode} />
            </div>
          </div>

          {/* Content grid / list */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-6) var(--space-6)' }}>
            {viewMode === 'grid' ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 'var(--space-6)',
                }}
              >
                {filteredItems.map((item) => (
                  <ContentCard
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    thumbnailColor={item.thumbnailColor}
                    badge={item.badge}
                    tags={item.tags}
                    editedAgo={item.editedAgo}
                    progress={item.progress}
                  />
                ))}
              </div>
            ) : (
              <div
                style={{
                  background: 'var(--color-bg-primary)',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--color-border)',
                  overflow: 'hidden',
                }}
              >
                {filteredItems.map((item) => (
                  <ContentListRow
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    thumbnailColor={item.thumbnailColor}
                    tags={item.tags}
                    editedAgo={item.editedAgo}
                    progress={item.progress}
                    type={item.type}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Content Modal */}
      <CreateContentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        contentTypes={d.contentTypes}
      />
    </>
  );
}
