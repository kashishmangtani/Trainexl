import { Calendar, Bell, Trash2 } from 'lucide-react';

interface BulkActionBarProps {
  selectedCount: number;
  onEditDueDate: () => void;
  onBulkReminder: () => void;
  onRemove: () => void;
}

export default function BulkActionBar({ selectedCount, onEditDueDate, onBulkReminder, onRemove }: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 'var(--space-6)',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-3) var(--space-5)',
        background: 'var(--color-text-primary)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-xl)',
        zIndex: 80,
      }}
    >
      <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-on-primary)', fontWeight: 'var(--font-weight-medium)' }}>
        {selectedCount} selected
      </span>

      <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }} />

      <button type="button" onClick={onEditDueDate} style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
        padding: 'var(--space-2) var(--space-3)',
        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--font-size-sm)', color: 'var(--color-text-on-primary)', cursor: 'pointer',
      }}>
        <Calendar size={14} /> Edit Due Date
      </button>

      <button type="button" onClick={onBulkReminder} style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
        padding: 'var(--space-2) var(--space-3)',
        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--font-size-sm)', color: 'var(--color-text-on-primary)', cursor: 'pointer',
      }}>
        <Bell size={14} /> Bulk Reminder
      </button>

      <button type="button" onClick={onRemove} style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
        padding: 'var(--space-2) var(--space-3)',
        background: 'var(--color-red)', border: 'none', borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-on-primary)', cursor: 'pointer',
      }}>
        <Trash2 size={14} /> Remove
      </button>
    </div>
  );
}
