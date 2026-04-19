'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { assigneeData } from '@/lib/mock-data';
import AssigneeTable from '@/components/assignee-mgmt/AssigneeTable';
import BulkActionBar from '@/components/assignee-mgmt/BulkActionBar';
import SendReminderModal from '@/components/assignee-mgmt/SendReminderModal';
import SearchBar from '@/components/shared/SearchBar';
import CalendarPicker from '@/components/shared/CalendarPicker';
import Link from 'next/link';
import { X, Filter, Plus, Upload } from 'lucide-react';

export default function AssigneeManagementPage() {
  const params = useParams();
  const courseId = params.id as string;
  const d = assigneeData;

  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [reminderTarget, setReminderTarget] = useState<string | null>(null);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedIds.size === d.assignees.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(d.assignees.map((a) => a.id)));
    }
  };

  const reminderAssignee = d.assignees.find((a) => a.id === reminderTarget);

  const filtered = d.assignees.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-primary)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ padding: 'var(--space-6) var(--space-8) 0', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
              All Assignees
            </h1>
            <span style={{ padding: '2px 8px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
              {d.assignees.length}
            </span>
          </div>
          <Link
            href={`/content/${courseId}`}
            style={{ color: 'var(--color-text-tertiary)', display: 'flex', textDecoration: 'none' }}
          >
            <X size={20} />
          </Link>
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
          <div style={{ width: '240px' }}>
            <SearchBar placeholder="Search learners..." value={search} onChange={setSearch} />
          </div>
          <div style={{ flex: 1 }} />
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-primary)', cursor: 'pointer',
          }}>
            <Filter size={14} /> Add Filter
          </button>
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-primary)', cursor: 'pointer',
          }}>
            <Upload size={14} /> Import CSV
          </button>
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-4)',
            border: 'none', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-primary)', fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer',
          }}>
            <Plus size={14} /> Invite Learner
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-8) var(--space-8)' }}>
        <AssigneeTable
          assignees={filtered}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onToggleAll={toggleAll}
          onSendReminder={(id) => setReminderTarget(id)}
        />
      </div>

      {/* Bulk Action Bar */}
      <BulkActionBar
        selectedCount={selectedIds.size}
        onEditDueDate={() => setDatePickerOpen(true)}
        onBulkReminder={() => setReminderTarget('bulk')}
        onRemove={() => setSelectedIds(new Set())}
      />

      {/* Date Picker Popover */}
      {datePickerOpen && (
        <>
          <div onClick={() => setDatePickerOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 90 }} />
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 100 }}>
            <div style={{ marginBottom: 'var(--space-2)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
              Edit Due Date
            </div>
            <CalendarPicker
              selectedDate={selectedDate}
              onSelect={(date) => {
                setSelectedDate(date);
                setDatePickerOpen(false);
              }}
            />
          </div>
        </>
      )}

      {/* Send Reminder Modal */}
      {reminderTarget && (
        <SendReminderModal
          open={true}
          onClose={() => setReminderTarget(null)}
          learnerName={reminderAssignee?.name || 'Selected Learners'}
          learnerInitials={reminderAssignee?.initials || 'SL'}
          learnerColor={reminderAssignee?.color || 'var(--color-primary)'}
          message={d.reminderMessage}
        />
      )}
    </div>
  );
}
