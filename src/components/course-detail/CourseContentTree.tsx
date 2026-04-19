'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, FileText } from 'lucide-react';

interface TreeItem {
  id: string;
  title: string;
  chapters: number;
}

interface Section {
  id: string;
  title: string;
  sections: number;
  chapters: number;
  expanded: boolean;
  items: TreeItem[];
}

interface CourseContentTreeProps {
  sections: Section[];
}

export default function CourseContentTree({ sections: initialSections }: CourseContentTreeProps) {
  const [sections, setSections] = useState(initialSections);

  const toggleSection = (id: string) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, expanded: !s.expanded } : s))
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>
          Page content
        </h3>
        <button
          type="button"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px dashed var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
          }}
        >
          <Plus size={14} /> Add section
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {sections.map((section) => (
          <div key={section.id}>
            {/* Section header */}
            <button
              type="button"
              onClick={() => toggleSection(section.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                width: '100%',
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              {section.expanded ? <ChevronDown size={16} style={{ color: 'var(--color-text-secondary)' }} /> : <ChevronRight size={16} style={{ color: 'var(--color-text-secondary)' }} />}
              <span style={{ flex: 1, fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {section.title}
              </span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                {section.chapters} chapters
              </span>
            </button>

            {/* Items */}
            {section.expanded && section.items.length > 0 && (
              <div style={{ marginLeft: 'var(--space-8)', borderLeft: '2px solid var(--color-border-subtle)', marginTop: 'var(--space-1)' }}>
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      padding: 'var(--space-3) var(--space-4)',
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    <FileText size={14} style={{ color: 'var(--color-text-tertiary)' }} />
                    <span style={{ flex: 1 }}>{item.title}</span>
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                      {item.chapters} chapters
                    </span>
                  </div>
                ))}
                <button
                  type="button"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-1)',
                    padding: 'var(--space-2) var(--space-4)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <Plus size={14} /> Add new chapter
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
