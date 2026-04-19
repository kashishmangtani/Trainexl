'use client';

import { X, Plus, RotateCcw } from 'lucide-react';

interface Chip {
  label: string;
  active: boolean;
}

interface FilterChipsProps {
  chips: Chip[];
  onRemove?: (label: string) => void;
  onReset?: () => void;
  onAddFilter?: () => void;
}

export default function FilterChips({ chips, onRemove, onReset, onAddFilter }: FilterChipsProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
      {chips.filter(c => c.active).map((chip) => (
        <span
          key={chip.label}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: '6px 12px',
            background: 'var(--color-primary-light)',
            border: '1px solid var(--color-primary)',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--color-primary)',
          }}
        >
          {chip.label}
          <button
            type="button"
            onClick={() => onRemove?.(chip.label)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-primary)',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <X size={12} />
          </button>
        </span>
      ))}
      {chips.some(c => c.active) && (
        <button
          type="button"
          onClick={onReset}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: '6px 12px',
            background: 'transparent',
            border: 'none',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={12} /> Reset
        </button>
      )}
      <button
        type="button"
        onClick={onAddFilter}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--space-1)',
          padding: '6px 12px',
          background: 'transparent',
          border: '1px dashed var(--color-border)',
          borderRadius: 'var(--radius-full)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)',
          color: 'var(--color-text-secondary)',
          cursor: 'pointer',
        }}
      >
        <Plus size={12} /> Add Filter
      </button>
    </div>
  );
}
