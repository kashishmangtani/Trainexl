'use client';

import { useState } from 'react';
import { quizCreateData } from '@/lib/mock-data';
import QuizOverviewPanel from '@/components/quiz-create/QuizOverviewPanel';
import QuestionSettingsPanel from '@/components/quiz-create/QuestionSettingsPanel';
import CreateWithAIModal from '@/components/quiz-create/CreateWithAIModal';
import Link from 'next/link';
import { X, Sparkles } from 'lucide-react';

export default function QuizCreatePage() {
  const d = quizCreateData;
  const [aiModalOpen, setAiModalOpen] = useState(false);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-primary)',
      }}
    >
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '48px',
        padding: '0 var(--space-4)', borderBottom: '2px solid var(--color-primary)',
        flexShrink: 0, gap: 'var(--space-3)',
      }}>
        <Link href="/content" style={{ display: 'flex', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
          <X size={20} />
        </Link>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Create new Quiz
        </span>
        <div style={{ flex: 1 }} />
        <button
          type="button"
          onClick={() => setAiModalOpen(true)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            height: '32px', padding: '0 var(--space-3)',
            background: 'transparent', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', cursor: 'pointer',
          }}
        >
          <Sparkles size={14} /> Create with AI
        </button>
        <Link
          href="/quiz/new-quiz/edit"
          style={{
            display: 'inline-flex', alignItems: 'center',
            height: '32px', padding: '0 var(--space-5)',
            background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-on-primary)', textDecoration: 'none',
          }}
        >
          Continue
        </Link>
      </header>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <QuizOverviewPanel {...d.overview} />
        <QuestionSettingsPanel settings={d.settings} />
      </div>

      {/* AI Modal */}
      <CreateWithAIModal
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        methods={d.aiMethods}
        difficultyLevels={d.difficultyLevels}
      />
    </div>
  );
}
