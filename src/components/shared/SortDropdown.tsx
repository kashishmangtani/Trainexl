'use client';

import { ArrowUpDown } from 'lucide-react';

interface SortDropdownProps {
  value: string;
}

export default function SortDropdown({ value }: SortDropdownProps) {
  return (
    <button
      type="button"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-1)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: 'var(--font-size-base)',
        fontWeight: 'var(--font-weight-medium)',
        color: 'var(--color-text-primary)',
        padding: 0,
      }}
    >
      {value}
      <ArrowUpDown size={14} style={{ color: 'var(--color-text-secondary)' }} />
    </button>
  );
}
