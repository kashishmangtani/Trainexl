'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CourseDraftProvider, useCourseDraft } from '@/lib/course-create/context';
import TopBar from './TopBar';
import Stepper from './Stepper';
import SetupStage from './SetupStage';
import CurriculumStage from './CurriculumStage';
import ContentStage from './ContentStage';
import PricingStage from './PricingStage';
import PreviewStage from './PreviewStage';
import PublishStage from './PublishStage';
import type { StageKey } from '@/lib/course-create/types';

export default function ScratchFlow({ onExit }: { onExit: () => void }) {
  return (
    <CourseDraftProvider>
      <ScratchFlowInner onExit={onExit} />
    </CourseDraftProvider>
  );
}

function ScratchFlowInner({ onExit }: { onExit: () => void }) {
  const { draft, setStage } = useCourseDraft();
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const goToStage = (stage: StageKey) => setStage(stage);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key === 's' && !e.shiftKey) {
        e.preventDefault();
        // Save is auto; trigger explicit
        try { window.dispatchEvent(new Event('tr:save-draft')); } catch {}
      }
      if (meta && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
        e.preventDefault();
        setStage('preview');
      }
      if (e.key === 'Escape' && showExitConfirm) {
        setShowExitConfirm(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setStage, showExitConfirm]);

  const handleExit = () => {
    if (draft.isDirty && draft.status === 'draft' && draft.meta.title) {
      setShowExitConfirm(true);
    } else {
      onExit();
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 60,
      display: 'flex', flexDirection: 'column',
      background: 'var(--color-bg-secondary)',
    }}>
      <TopBar
        onExit={handleExit}
        onPreview={() => setStage('preview')}
        onPublish={() => setStage('publish')}
      />

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <Stepper />

        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {draft.currentStage === 'setup' && (
            <SetupStage onNext={() => goToStage('curriculum')} />
          )}
          {draft.currentStage === 'curriculum' && (
            <CurriculumStage onBack={() => goToStage('setup')} onNext={() => goToStage('content')} />
          )}
          {draft.currentStage === 'content' && (
            <ContentStage
              onBack={() => goToStage('curriculum')}
              onNext={() => goToStage('pricing')}
              onPreviewLesson={() => goToStage('preview')}
            />
          )}
          {draft.currentStage === 'pricing' && (
            <PricingStage onBack={() => goToStage('content')} onNext={() => goToStage('preview')} />
          )}
          {draft.currentStage === 'preview' && (
            <PreviewStage onBack={() => goToStage('pricing')} onNext={() => goToStage('publish')} />
          )}
          {draft.currentStage === 'publish' && (
            <PublishStage onBack={() => goToStage('preview')} onExit={onExit} />
          )}
        </main>
      </div>

      {/* Exit confirmation */}
      {showExitConfirm && (
        <div
          onClick={() => setShowExitConfirm(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000,
            padding: 'var(--space-6)',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '420px', width: '100%',
              background: 'var(--color-bg-primary)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-6)',
            }}
          >
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-2)' }}>
              Leave without saving?
            </h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-5)' }}>
              Your progress is auto-saved locally. You can come back to this draft anytime.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                style={{
                  padding: 'var(--space-2) var(--space-4)',
                  background: 'var(--color-bg-primary)',
                  color: 'var(--color-text-secondary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  cursor: 'pointer',
                }}
              >
                Keep editing
              </button>
              <button
                type="button"
                onClick={onExit}
                style={{
                  padding: 'var(--space-2) var(--space-4)',
                  background: 'var(--color-red)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  cursor: 'pointer',
                }}
              >
                Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
