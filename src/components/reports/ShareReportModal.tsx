'use client';

import { useState } from 'react';
import Modal from '@/components/shared/Modal';
import ToggleSwitch from '@/components/shared/ToggleSwitch';
import { Copy } from 'lucide-react';

interface ShareReportModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ShareReportModal({ open, onClose }: ShareReportModalProps) {
  const [keepQuestions, setKeepQuestions] = useState(true);

  return (
    <Modal open={open} onClose={onClose} title="Share Report" width="480px">
      {/* Link */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
          Share report Link
        </label>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <input
            type="text"
            readOnly
            value="https://trenning.com/students/reports/dt..."
            style={{
              flex: 1, height: '40px', padding: '0 var(--space-3)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)',
              background: 'var(--color-bg-secondary)', outline: 'none',
            }}
          />
          <button type="button" style={{
            width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-primary)', cursor: 'pointer', color: 'var(--color-text-secondary)',
          }}>
            <Copy size={16} />
          </button>
        </div>
      </div>

      {/* Keep Questions toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>
          Keep Questions
        </span>
        <ToggleSwitch checked={keepQuestions} onChange={setKeepQuestions} />
      </div>

      {/* Message */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
          Add Messages
        </label>
        <textarea
          placeholder="This is skill sapper quiz result, please kindly check!"
          style={{
            width: '100%', height: '80px', padding: 'var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
            resize: 'none', fontFamily: 'inherit', outline: 'none',
          }}
        />
      </div>

      {/* Footer */}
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
          Send Report
        </button>
      </div>
    </Modal>
  );
}
