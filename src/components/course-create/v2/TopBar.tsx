'use client';

import { X, Eye, Save, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { useCourseDraft, validateDraft, canPublish } from '@/lib/course-create/context';

interface TopBarProps {
  onExit: () => void;
  onPreview: () => void;
  onPublish: () => void;
}

export default function TopBar({ onExit, onPreview, onPublish }: TopBarProps) {
  const { draft, updateMeta, saveDraft, savingLabel } = useCourseDraft();
  const issues = validateDraft(draft);
  const errors = issues.filter((i) => i.level === 'error').length;
  const canShip = canPublish(draft);

  return (
    <header style={{
      display: 'flex', alignItems: 'center',
      height: '64px',
      padding: '0 var(--space-5)',
      background: 'var(--color-bg-primary)',
      borderBottom: '1px solid var(--color-border)',
      flexShrink: 0,
      gap: 'var(--space-3)',
    }}>
      {/* Exit */}
      <button
        type="button"
        onClick={onExit}
        title="Exit"
        style={{
          width: '36px', height: '36px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          cursor: 'pointer',
          color: 'var(--color-text-secondary)',
          flexShrink: 0,
        }}
      >
        <X size={16} />
      </button>

      {/* Inline title */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <input
          type="text"
          value={draft.meta.title}
          onChange={(e) => updateMeta({ title: e.target.value })}
          placeholder="Untitled Course"
          style={{
            border: 'none', outline: 'none',
            background: 'transparent',
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-semibold)',
            color: draft.meta.title ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
            flex: 1,
            minWidth: 0,
            padding: 'var(--space-2) var(--space-3)',
            borderRadius: 'var(--radius-md)',
          }}
          onFocus={(e) => { e.currentTarget.style.background = 'var(--color-bg-tertiary)'; }}
          onBlur={(e) => { e.currentTarget.style.background = 'transparent'; }}
        />

        {/* Autosave indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--color-text-tertiary)', flexShrink: 0 }}>
          {draft.isDirty ? (
            <>
              <Loader2 size={11} style={{ animation: 'spin 1s linear infinite' }} />
              Saving…
            </>
          ) : (
            <>
              <CheckCircle2 size={11} style={{ color: 'var(--color-green)' }} />
              {savingLabel}
            </>
          )}
        </div>
      </div>

      {/* Status chip */}
      <div style={{
        padding: '4px 10px',
        background: draft.status === 'published' ? '#D1FAE5' : draft.status === 'scheduled' ? '#FEF3C7' : 'var(--color-bg-tertiary)',
        color: draft.status === 'published' ? 'var(--color-green)' : draft.status === 'scheduled' ? 'var(--color-amber)' : 'var(--color-text-secondary)',
        borderRadius: 'var(--radius-full)',
        fontSize: '11px',
        fontWeight: 'var(--font-weight-semibold)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        flexShrink: 0,
      }}>
        {draft.status}
      </div>

      {/* Validation errors badge */}
      {errors > 0 && (
        <div
          title={`${errors} error${errors > 1 ? 's' : ''} must be fixed before publishing`}
          style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            padding: '4px 10px',
            background: '#FEE2E2',
            color: 'var(--color-red)',
            borderRadius: 'var(--radius-full)',
            fontSize: '11px',
            fontWeight: 'var(--font-weight-semibold)',
            flexShrink: 0,
          }}
        >
          <AlertTriangle size={11} /> {errors}
        </div>
      )}

      {/* Actions */}
      <button
        type="button"
        onClick={onPreview}
        style={ghostBtn}
        title="Preview course (Cmd+Shift+P)"
      >
        <Eye size={14} /> Preview
      </button>
      <button
        type="button"
        onClick={saveDraft}
        style={ghostBtn}
        title="Save draft (Cmd+S)"
      >
        <Save size={14} /> Save Draft
      </button>
      <button
        type="button"
        onClick={onPublish}
        disabled={!canShip}
        style={{
          ...primaryBtn,
          opacity: canShip ? 1 : 0.5,
          cursor: canShip ? 'pointer' : 'not-allowed',
        }}
        title={canShip ? 'Publish' : 'Fix errors to enable publish'}
      >
        Publish
      </button>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
}

const ghostBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '6px',
  padding: '0 var(--space-3)',
  height: '36px',
  background: 'var(--color-bg-primary)',
  color: 'var(--color-text-secondary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  fontSize: 'var(--font-size-xs)',
  fontWeight: 'var(--font-weight-semibold)',
  cursor: 'pointer',
  flexShrink: 0,
};

const primaryBtn: React.CSSProperties = {
  padding: '0 var(--space-4)',
  height: '36px',
  background: 'var(--color-primary)',
  color: 'white',
  border: 'none',
  borderRadius: 'var(--radius-md)',
  fontSize: 'var(--font-size-xs)',
  fontWeight: 'var(--font-weight-semibold)',
  flexShrink: 0,
};
