'use client';

import { ChevronDown, Users } from 'lucide-react';
import Link from 'next/link';

interface AssigneeGroup {
  name: string;
  count: number;
}

interface AssigneeDropdownProps {
  groups: AssigneeGroup[];
  open: boolean;
  onToggle: () => void;
  courseId: string;
}

export default function AssigneeDropdown({ groups, open, onToggle, courseId }: AssigneeDropdownProps) {
  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={onToggle}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          height: '36px',
          padding: '0 var(--space-3)',
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)',
          color: 'var(--color-text-primary)',
          cursor: 'pointer',
        }}
      >
        <Users size={14} />
        Assignees
        <ChevronDown size={14} style={{ color: 'var(--color-text-tertiary)' }} />
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: 'var(--space-1)',
            width: '220px',
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-lg)',
            padding: 'var(--space-3)',
            zIndex: 30,
          }}
        >
          {groups.map((g) => (
            <div
              key={g.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 'var(--space-2) var(--space-3)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
              }}
            >
              <span>{g.name}</span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{g.count}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--color-border-subtle)', marginTop: 'var(--space-2)', paddingTop: 'var(--space-2)' }}>
            <Link
              href={`/content/${courseId}/assignees`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '36px',
                background: 'var(--color-primary)',
                borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-on-primary)',
                textDecoration: 'none',
              }}
            >
              Assign
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
