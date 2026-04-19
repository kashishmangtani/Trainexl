'use client';

import Avatar from '@/components/shared/Avatar';
import { Check } from 'lucide-react';

interface Assignee {
  id: string;
  name: string;
  initials: string;
  color: string;
  startDate: string;
  dueDate: string;
  status: string;
  statusColor: string;
}

interface AssigneeTableProps {
  assignees: Assignee[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleAll: () => void;
  onSendReminder: (id: string) => void;
}

export default function AssigneeTable({ assignees, selectedIds, onToggleSelect, onToggleAll, onSendReminder }: AssigneeTableProps) {
  const allSelected = assignees.length > 0 && assignees.every((a) => selectedIds.has(a.id));

  return (
    <div style={{ width: '100%', overflow: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-base)' }}>
        <thead>
          <tr>
            <th style={{ width: '40px', padding: 'var(--space-3) var(--space-3)', background: 'var(--color-bg-secondary)', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <Checkbox checked={allSelected} onChange={onToggleAll} />
            </th>
            {['Full name', 'Start Date', 'Due Date', 'Status', ''].map((h, i) => (
              <th
                key={h || i}
                style={{
                  padding: 'var(--space-3) var(--space-4)',
                  background: 'var(--color-bg-secondary)',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  color: 'var(--color-text-secondary)',
                  textAlign: 'left',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  whiteSpace: 'nowrap',
                }}
              >
                {h} {h && i < 4 && <span style={{ color: 'var(--color-text-tertiary)' }}>↕</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {assignees.map((a) => {
            const isSelected = selectedIds.has(a.id);
            return (
              <tr
                key={a.id}
                style={{ height: '56px', background: isSelected ? 'var(--color-primary-light)' : undefined }}
              >
                <td style={{ padding: 'var(--space-3)', borderBottom: '1px solid var(--color-border-subtle)' }}>
                  <Checkbox checked={isSelected} onChange={() => onToggleSelect(a.id)} />
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Avatar size={32} initials={a.initials} color={a.color} />
                    <span style={{ fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>{a.name}</span>
                  </div>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                  {a.startDate}
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                  {a.dueDate}
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: 'var(--radius-full)', background: a.statusColor }} />
                    <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{a.status}</span>
                  </div>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', textAlign: 'right' }}>
                  <button
                    type="button"
                    onClick={() => onSendReminder(a.id)}
                    style={{
                      padding: 'var(--space-2) var(--space-3)',
                      background: 'var(--color-bg-primary)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: 'var(--font-size-xs)',
                      fontWeight: 'var(--font-weight-medium)',
                      color: 'var(--color-text-primary)',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Send Reminder
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Checkbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      onClick={onChange}
      style={{
        width: '18px',
        height: '18px',
        borderRadius: 'var(--radius-sm)',
        border: checked ? 'none' : '2px solid var(--color-border)',
        background: checked ? 'var(--color-primary)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        padding: 0,
      }}
    >
      {checked && <Check size={12} style={{ color: 'var(--color-text-on-primary)' }} />}
    </button>
  );
}
