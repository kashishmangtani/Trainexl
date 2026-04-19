'use client';

import { CheckCircle2, Circle, AlertCircle, ChevronRight } from 'lucide-react';
import { useCourseDraft, stageProgress, validateDraft } from '@/lib/course-create/context';
import { STAGES } from '@/lib/course-create/types';
import type { StageKey } from '@/lib/course-create/types';

export default function Stepper() {
  const { draft, setStage } = useCourseDraft();
  const issues = validateDraft(draft);

  const currentIdx = STAGES.findIndex((s) => s.key === draft.currentStage);
  const overallProgress = Math.round(STAGES.reduce((sum, s) => sum + stageProgress(draft, s.key), 0) / STAGES.length);

  return (
    <aside style={{
      width: '260px',
      minWidth: '260px',
      background: 'var(--color-bg-primary)',
      borderRight: '1px solid var(--color-border)',
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      overflowY: 'auto',
    }}>
      {/* Overall progress */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-2)' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)' }}>
            Progress
          </span>
          <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>
            {overallProgress}%
          </span>
        </div>
        <div style={{ height: '6px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${overallProgress}%`,
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-magenta))',
            borderRadius: 'var(--radius-full)',
            transition: 'width 300ms',
          }} />
        </div>
      </div>

      {/* Stages list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {STAGES.map((stage, idx) => {
          const isCurrent = stage.key === draft.currentStage;
          const isPast = idx < currentIdx;
          const pct = stageProgress(draft, stage.key);
          const stageErrors = issues.filter((i) => i.stage === stage.key && i.level === 'error').length;
          const stageWarnings = issues.filter((i) => i.stage === stage.key && i.level === 'warning').length;

          return (
            <button
              key={stage.key}
              onClick={() => setStage(stage.key)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 'var(--space-3)',
                padding: 'var(--space-3)',
                background: isCurrent ? 'var(--color-primary)' : 'transparent',
                color: isCurrent ? 'white' : 'var(--color-text-primary)',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
                width: '100%',
              }}
              onMouseEnter={(e) => { if (!isCurrent) e.currentTarget.style.background = 'var(--color-bg-tertiary)'; }}
              onMouseLeave={(e) => { if (!isCurrent) e.currentTarget.style.background = 'transparent'; }}
            >
              {/* Status icon */}
              <div style={{
                width: '24px', height: '24px',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                background: isCurrent ? 'rgba(255,255,255,0.2)' : pct === 100 ? 'var(--color-green)' : 'var(--color-bg-tertiary)',
                color: isCurrent ? 'white' : pct === 100 ? 'white' : 'var(--color-text-tertiary)',
              }}>
                {pct === 100 ? <CheckCircle2 size={14} /> : <span style={{ fontSize: '10px', fontWeight: 'var(--font-weight-bold)' }}>{idx + 1}</span>}
              </div>

              {/* Text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  color: isCurrent ? 'white' : 'var(--color-text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-2)',
                }}>
                  {stage.label}
                  {stageErrors > 0 && (
                    <span title={`${stageErrors} error${stageErrors > 1 ? 's' : ''}`} style={{
                      width: '16px', height: '16px',
                      background: isCurrent ? 'white' : 'var(--color-red)',
                      color: isCurrent ? 'var(--color-red)' : 'white',
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '9px', fontWeight: 'var(--font-weight-bold)',
                    }}>
                      {stageErrors}
                    </span>
                  )}
                </div>
                <div style={{
                  fontSize: '10px',
                  color: isCurrent ? 'rgba(255,255,255,0.8)' : 'var(--color-text-tertiary)',
                  marginTop: '2px',
                }}>
                  {pct > 0 && pct < 100 ? `${pct}% complete` : stage.description}
                </div>
                {/* Mini progress bar */}
                {pct > 0 && pct < 100 && (
                  <div style={{
                    height: '3px',
                    background: isCurrent ? 'rgba(255,255,255,0.2)' : 'var(--color-bg-tertiary)',
                    borderRadius: 'var(--radius-full)',
                    marginTop: '6px',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: isCurrent ? 'white' : 'var(--color-primary)',
                      borderRadius: 'var(--radius-full)',
                    }} />
                  </div>
                )}
              </div>

              {isCurrent && <ChevronRight size={14} style={{ color: 'white', flexShrink: 0, marginTop: '4px' }} />}
            </button>
          );
        })}
      </div>

      {/* Help footer */}
      <div style={{
        marginTop: 'auto',
        padding: 'var(--space-3)',
        background: 'var(--color-bg-tertiary)',
        borderRadius: 'var(--radius-lg)',
        fontSize: '11px',
        color: 'var(--color-text-secondary)',
        lineHeight: 1.5,
      }}>
        <div style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: '4px' }}>
          Need inspiration?
        </div>
        Use the template picker in Curriculum to start from proven structures.
      </div>
    </aside>
  );
}

// Helper component for navigation between stages
export function StageFooter({ onBack, onNext, nextLabel = 'Save & Continue', disabled = false, disabledReason }: {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  disabled?: boolean;
  disabledReason?: string;
}) {
  return (
    <footer style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-4) var(--space-6)',
      background: 'var(--color-bg-primary)',
      borderTop: '1px solid var(--color-border)',
      flexShrink: 0,
    }}>
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          style={{
            padding: '0 var(--space-4)',
            height: '40px',
            background: 'var(--color-bg-primary)',
            color: 'var(--color-text-secondary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            cursor: 'pointer',
          }}
        >
          ← Back
        </button>
      ) : <div />}

      {onNext && (
        <button
          type="button"
          onClick={onNext}
          disabled={disabled}
          title={disabled ? disabledReason : undefined}
          style={{
            padding: '0 var(--space-5)',
            height: '40px',
            background: disabled ? 'var(--color-bg-tertiary)' : 'var(--color-primary)',
            color: disabled ? 'var(--color-text-tertiary)' : 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            cursor: disabled ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          }}
        >
          {nextLabel} →
        </button>
      )}
    </footer>
  );
}
