'use client';

import { LayoutGrid, List } from 'lucide-react';

interface ViewToggleProps {
  view: 'grid' | 'list';
  onToggle: (view: 'grid' | 'list') => void;
}

export default function ViewToggle({ view, onToggle }: ViewToggleProps) {
  const btnStyle = (active: boolean): React.CSSProperties => ({
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: active ? 'var(--color-bg-tertiary)' : 'var(--color-bg-primary)',
    border: '1px solid var(--color-border)',
    cursor: 'pointer',
    color: active ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
    padding: 0,
  });

  return (
    <div style={{ display: 'flex' }}>
      <button
        type="button"
        onClick={() => onToggle('grid')}
        style={{ ...btnStyle(view === 'grid'), borderRadius: 'var(--radius-lg) 0 0 var(--radius-lg)', borderRight: 'none' }}
      >
        <LayoutGrid size={16} />
      </button>
      <button
        type="button"
        onClick={() => onToggle('list')}
        style={{ ...btnStyle(view === 'list'), borderRadius: '0 var(--radius-lg) var(--radius-lg) 0' }}
      >
        <List size={16} />
      </button>
    </div>
  );
}
