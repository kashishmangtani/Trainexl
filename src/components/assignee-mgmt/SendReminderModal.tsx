import Modal from '@/components/shared/Modal';
import Avatar from '@/components/shared/Avatar';
import ToggleSwitch from '@/components/shared/ToggleSwitch';
import { useState } from 'react';

interface SendReminderModalProps {
  open: boolean;
  onClose: () => void;
  learnerName: string;
  learnerInitials: string;
  learnerColor: string;
  message: string;
}

export default function SendReminderModal({ open, onClose, learnerName, learnerInitials, learnerColor, message }: SendReminderModalProps) {
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [inAppEnabled, setInAppEnabled] = useState(true);

  return (
    <Modal open={open} onClose={onClose} title="Send Reminder" width="500px">
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
        Learner will be notified to complete their learning content assignment.{' '}
        <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>Learn more</span>
      </p>

      {/* Toggles */}
      <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <ToggleSwitch checked={emailEnabled} onChange={setEmailEnabled} />
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
            Send to: {learnerName.split(' ')[0]} and {learnerName.split(' ')[1] || 'Batch'}
          </span>
        </div>
      </div>

      {/* Message label */}
      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>
        Message
      </div>

      {/* Message preview */}
      <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-4)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
          <Avatar size={32} initials={learnerInitials} color={learnerColor} />
          <div>
            <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
              {learnerName}
            </div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 'var(--space-1) 0 0', lineHeight: 'var(--line-height-relaxed)' }}>
              {message}
            </p>
          </div>
        </div>
        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 0, fontStyle: 'italic' }}>
          Regularity, course overdue, complete planning, learning path completion and certification reminders.
        </p>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
        <button type="button" onClick={onClose} style={{
          padding: '10px 20px', background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)',
          color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          Cancel
        </button>
        <button type="button" onClick={onClose} style={{
          padding: '10px 20px', background: 'var(--color-primary)',
          border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}>
          Send Reminder
        </button>
      </div>
    </Modal>
  );
}
