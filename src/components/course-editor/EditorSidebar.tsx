'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, Plus } from 'lucide-react';

interface PageChild {
  id: string;
  title: string;
  active: boolean;
}

interface PageSection {
  id: string;
  title: string;
  chapters: number;
  active: boolean;
  children: PageChild[];
}

interface EditorSidebarProps {
  pages: PageSection[];
  onPageClick?: (pageId: string) => void;
  activePageId?: string;
  onAddSection?: () => void;
}

export default function EditorSidebar({ pages: initialPages, onPageClick, activePageId, onAddSection }: EditorSidebarProps) {
  const [pages] = useState(initialPages);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(initialPages.map((p) => [p.id, true]))
  );

  const toggleSection = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleChildClick = (childId: string) => {
    if (onPageClick) {
      onPageClick(childId);
    } else {
      toggleSection(childId);
    }
  };

  const isChildActive = (child: PageChild) => {
    if (activePageId) return child.id === activePageId;
    return child.active;
  };

  return (
    <div
      style={{
        width: '200px',
        minWidth: '200px',
        height: '100%',
        borderRight: '1px solid var(--color-border)',
        background: 'var(--color-bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) var(--space-4)' }}>
        <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Pages
        </span>
        <button
          type="button"
          onClick={onAddSection}
          style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'var(--font-weight-medium)' }}
        >
          Add section
        </button>
      </div>

      {/* Page tree */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-2)' }}>
        {pages.map((page) => (
          <div key={page.id}>
            {/* Section title */}
            <div style={{ padding: 'var(--space-2) var(--space-2)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
              {page.title}
            </div>

            {/* Chapters count */}
            <div style={{ padding: '0 var(--space-2) var(--space-2)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase' }}>
              {page.chapters} Chapters
            </div>

            {/* Children */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
              {page.children.map((child) => {
                const active = isChildActive(child);
                return (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => handleChildClick(child.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-3)',
                      borderRadius: 'var(--radius-lg)',
                      background: active ? 'var(--color-primary-light)' : 'transparent',
                      border: active ? '1px solid var(--color-primary)' : '1px solid transparent',
                      cursor: 'pointer',
                      width: '100%',
                      textAlign: 'left',
                      fontSize: 'var(--font-size-sm)',
                      color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      fontWeight: active ? 'var(--font-weight-medium)' : 'var(--font-weight-regular)',
                    }}
                  >
                    <FileText size={14} />
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {child.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
