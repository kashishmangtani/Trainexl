'use client';

import { GripVertical, HelpCircle, FileText, AlignLeft } from 'lucide-react';

const TYPE_ICONS: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  'Multiple choice': HelpCircle,
  'Fill in the blank': FileText,
  'Description': AlignLeft,
};

interface Question {
  id: string;
  number: number;
  type: string;
  text: string;
}

interface QuestionListSidebarProps {
  questions: Question[];
  activeId: string;
  onSelect: (id: string) => void;
}

export default function QuestionListSidebar({ questions, activeId, onSelect }: QuestionListSidebarProps) {
  return (
    <div
      style={{
        width: '220px',
        minWidth: '220px',
        borderRight: '1px solid var(--color-border)',
        background: 'var(--color-bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase' }}>
        Questions ({questions.length})
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {questions.map((q) => {
          const Icon = TYPE_ICONS[q.type] || HelpCircle;
          const active = q.id === activeId;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelect(q.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                width: '100%',
                padding: 'var(--space-3) var(--space-3)',
                background: active ? 'var(--color-primary-light)' : 'transparent',
                border: 'none',
                borderLeft: active ? '3px solid var(--color-primary)' : '3px solid transparent',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <GripVertical size={12} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0, cursor: 'grab' }} />
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', minWidth: '16px' }}>{q.number}</span>
              <Icon size={14} style={{ color: active ? 'var(--color-primary)' : 'var(--color-text-tertiary)', flexShrink: 0 }} />
              <span style={{
                fontSize: 'var(--font-size-sm)',
                color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontWeight: active ? 'var(--font-weight-medium)' : 'var(--font-weight-regular)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1,
              }}>
                {q.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
