'use client';

import { useState } from 'react';
import { Rocket, Calendar, Save, CheckCircle2, Share2, Users, BarChart3, Home, Sparkles } from 'lucide-react';
import { useCourseDraft, canPublish, validateDraft } from '@/lib/course-create/context';
import { CATEGORIES, ACCESS_TYPE_CONFIG } from '@/lib/course-create/types';
import { StageFooter } from './Stepper';

export default function PublishStage({ onBack, onExit }: { onBack: () => void; onExit: () => void }) {
  const { draft, publish, schedulePublish, saveDraft, markStageComplete } = useCourseDraft();
  const [mode, setMode] = useState<'now' | 'schedule'>('now');
  const [scheduledFor, setScheduledFor] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [published, setPublished] = useState(false);

  const ready = canPublish(draft);
  const issues = validateDraft(draft);
  const warnings = issues.filter((i) => i.level === 'warning');

  const categoryLabel = CATEGORIES.find((c) => c.value === draft.meta.category)?.label || 'Uncategorized';

  const handlePublish = () => {
    if (mode === 'now') {
      publish();
    } else if (mode === 'schedule' && scheduledFor) {
      schedulePublish(new Date(scheduledFor).toISOString());
    }
    markStageComplete('publish');
    setPublished(true);
  };

  const handleSaveDraft = () => {
    saveDraft();
  };

  // ─── Success state ───────────────────────────────────────────

  if (published) {
    const isScheduled = draft.status === 'scheduled';
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)' }}>
          <div style={{ maxWidth: '560px', width: '100%', textAlign: 'center' }}>
            <div style={{
              width: '96px', height: '96px',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto var(--space-5)',
              boxShadow: 'var(--shadow-lg)',
            }}>
              {isScheduled ? <Calendar size={42} style={{ color: 'white' }} /> : <CheckCircle2 size={48} style={{ color: 'white' }} />}
            </div>
            <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-3)' }}>
              {isScheduled ? 'Scheduled!' : '🎉 Your course is live!'}
            </h1>
            <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)', lineHeight: 1.5 }}>
              {isScheduled
                ? `"${draft.meta.title}" will go live on ${draft.scheduledFor ? new Date(draft.scheduledFor).toLocaleString() : 'the scheduled date'}.`
                : `"${draft.meta.title}" is now available to learners.`}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <SuccessAction icon={Share2} label="Copy share link" description="Send to learners" />
              <SuccessAction icon={Users} label="Assign learners" description="Who should take this?" />
              <SuccessAction icon={BarChart3} label="View analytics" description="Track engagement" />
              <SuccessAction icon={Home} label="Go to dashboard" description="See your courses" onClick={onExit} />
            </div>

            <button
              type="button"
              onClick={onExit}
              style={{
                padding: 'var(--space-3) var(--space-6)',
                background: 'transparent',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--color-text-secondary)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
                cursor: 'pointer',
              }}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── Pre-publish form ────────────────────────────────────────

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-8) var(--space-6)' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <div style={{
              width: '64px', height: '64px',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto var(--space-3)',
            }}>
              <Rocket size={32} style={{ color: 'white' }} />
            </div>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
              Ready to launch?
            </h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
              Review your course summary and choose how to publish.
            </p>
          </div>

          {/* Summary card */}
          <div style={{
            padding: 'var(--space-5)',
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            marginBottom: 'var(--space-5)',
            display: 'flex',
            gap: 'var(--space-4)',
          }}>
            <div style={{
              width: '100px', height: '100px',
              background: draft.meta.thumbnailUrl ? `url(${draft.meta.thumbnailUrl}) center/cover` : draft.meta.thumbnailGradient,
              borderRadius: 'var(--radius-lg)',
              flexShrink: 0,
            }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '10px', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {categoryLabel}
              </div>
              <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '2px 0 6px' }}>
                {draft.meta.title || 'Untitled course'}
              </h3>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-2)' }}>
                {draft.meta.shortDescription}
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-3)', fontSize: '11px', color: 'var(--color-text-tertiary)', flexWrap: 'wrap' }}>
                <span>{draft.modules.length} modules</span>
                <span>·</span>
                <span>{draft.lessons.length} lessons</span>
                <span>·</span>
                <span>{draft.pricing.accessType === 'paid' ? `${draft.pricing.currency} ${(draft.pricing.priceCents / 100).toFixed(2)}` : ACCESS_TYPE_CONFIG[draft.pricing.accessType].label}</span>
                {draft.pricing.certificateEnabled && (<><span>·</span><span>Certificate</span></>)}
              </div>
            </div>
          </div>

          {/* Warnings */}
          {warnings.length > 0 && (
            <div style={{
              padding: 'var(--space-3)',
              background: '#FEF3C7',
              border: '1px solid var(--color-amber)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 'var(--space-5)',
              fontSize: 'var(--font-size-xs)',
              color: 'var(--color-text-primary)',
            }}>
              <strong>{warnings.length} warning{warnings.length > 1 ? 's' : ''}:</strong> You can still publish, but consider fixing: {warnings.slice(0, 2).map((w) => w.message).join('; ')}
              {warnings.length > 2 && `, + ${warnings.length - 2} more`}
            </div>
          )}

          {/* Publish mode */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <button
              type="button"
              onClick={() => setMode('now')}
              style={{
                padding: 'var(--space-4)',
                background: mode === 'now' ? 'var(--color-primary)' : 'var(--color-bg-primary)',
                color: mode === 'now' ? 'white' : 'var(--color-text-primary)',
                border: `1px solid ${mode === 'now' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-xl)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Rocket size={20} style={{ marginBottom: 'var(--space-2)' }} />
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)' }}>Publish now</div>
              <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '2px' }}>Go live immediately</div>
            </button>
            <button
              type="button"
              onClick={() => setMode('schedule')}
              style={{
                padding: 'var(--space-4)',
                background: mode === 'schedule' ? 'var(--color-primary)' : 'var(--color-bg-primary)',
                color: mode === 'schedule' ? 'white' : 'var(--color-text-primary)',
                border: `1px solid ${mode === 'schedule' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-xl)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Calendar size={20} style={{ marginBottom: 'var(--space-2)' }} />
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)' }}>Schedule</div>
              <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '2px' }}>Pick a future date</div>
            </button>
          </div>

          {mode === 'schedule' && (
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                Publish at
              </label>
              <input
                type="datetime-local"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
                min={new Date().toISOString().slice(0, 16)}
                style={{
                  display: 'block',
                  width: '100%',
                  marginTop: '6px',
                  padding: 'var(--space-3)',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  outline: 'none',
                  fontSize: 'var(--font-size-sm)',
                }}
              />
            </div>
          )}

          {/* Confirmation */}
          <label style={{
            display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)',
            padding: 'var(--space-4)',
            background: 'var(--color-bg-tertiary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            marginBottom: 'var(--space-4)',
          }}>
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              style={{ marginTop: '2px' }}
            />
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                I'm ready to publish this course
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>
                Learners will be able to enroll (or admins will assign). You can still edit after publishing.
              </div>
            </div>
          </label>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              type="button"
              onClick={handleSaveDraft}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--color-bg-primary)',
                color: 'var(--color-text-secondary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
              }}
            >
              <Save size={14} /> Save as Draft
            </button>
            <button
              type="button"
              onClick={handlePublish}
              disabled={!ready || !confirmed || (mode === 'schedule' && !scheduledFor)}
              style={{
                flex: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                padding: 'var(--space-3) var(--space-4)',
                background: (!ready || !confirmed || (mode === 'schedule' && !scheduledFor)) ? 'var(--color-bg-tertiary)' : 'var(--color-primary)',
                color: (!ready || !confirmed || (mode === 'schedule' && !scheduledFor)) ? 'var(--color-text-tertiary)' : 'white',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: (!ready || !confirmed || (mode === 'schedule' && !scheduledFor)) ? 'not-allowed' : 'pointer',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
              }}
            >
              <Sparkles size={14} /> {mode === 'schedule' ? 'Schedule publish' : 'Publish now'}
            </button>
          </div>

          {!ready && (
            <p style={{ fontSize: '11px', color: 'var(--color-red)', marginTop: 'var(--space-2)', textAlign: 'center' }}>
              You have unresolved errors. Go back to Preview & QA to fix them.
            </p>
          )}
        </div>
      </div>

      <StageFooter onBack={onBack} />
    </div>
  );
}

function SuccessAction({ icon: Icon, label, description, onClick }: { icon: any; label: string; description: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)',
        padding: 'var(--space-3)',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        cursor: 'pointer',
        textAlign: 'left',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; }}
    >
      <div style={{
        width: '36px', height: '36px',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-bg-tertiary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={16} style={{ color: 'var(--color-primary)' }} />
      </div>
      <div>
        <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{label}</div>
        <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{description}</div>
      </div>
    </button>
  );
}
