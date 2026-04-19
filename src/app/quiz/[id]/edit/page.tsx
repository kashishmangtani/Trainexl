'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { quizEditorData } from '@/lib/mock-data';
import QuestionListSidebar from '@/components/quiz-create/QuestionListSidebar';
import QuestionEditor from '@/components/quiz-create/QuestionEditor';
import Avatar from '@/components/shared/Avatar';
import Link from 'next/link';
import { ArrowLeft, Eye, Lock, Edit3, Sparkles } from 'lucide-react';

export default function QuizEditorPage() {
  const params = useParams();
  const quizId = params.id as string;
  const d = quizEditorData;

  const [activeQuestionId, setActiveQuestionId] = useState(d.questions[0].id);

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
        padding: '0 var(--space-4)', borderBottom: '1px solid var(--color-border)',
        flexShrink: 0, gap: 'var(--space-3)',
      }}>
        <Link href="/content" style={{ display: 'flex', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
          <ArrowLeft size={18} />
        </Link>
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-1) var(--space-3)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          <Edit3 size={12} /> Edit/add new
        </button>

        <div style={{ flex: 1 }} />

        {/* Quiz title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Lock size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            {d.quizTitle}
          </span>
          <Lock size={12} style={{ color: 'var(--color-text-tertiary)' }} />
        </div>

        {/* Collaborators */}
        <div style={{ display: 'flex', marginLeft: 'var(--space-2)' }}>
          {d.collaborators.map((c, i) => (
            <div key={c.initials} style={{ marginLeft: i > 0 ? '-6px' : 0, zIndex: d.collaborators.length - i }}>
              <Avatar size={28} initials={c.initials} color={c.color} />
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }} />

        {/* Actions */}
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          height: '32px', padding: '0 var(--space-3)',
          background: 'transparent', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          <Eye size={14} /> Preview
        </button>
        <button type="button" style={{
          height: '32px', padding: '0 var(--space-4)',
          background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}>
          Publish
        </button>
      </header>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Question list sidebar */}
        <QuestionListSidebar
          questions={d.questions}
          activeId={activeQuestionId}
          onSelect={setActiveQuestionId}
        />

        {/* Question editor */}
        <QuestionEditor
          question={d.currentQuestion}
          questionTypes={d.questionTypes}
        />
      </div>

      {/* Bottom bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-4)',
        height: '48px', borderTop: '1px solid var(--color-border)', flexShrink: 0,
        background: 'var(--color-bg-primary)',
      }}>
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-2) var(--space-4)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          <Edit3 size={14} /> Create from Scratch
        </button>
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-2) var(--space-4)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)', color: 'var(--color-primary)', cursor: 'pointer',
        }}>
          <Sparkles size={14} /> Create with AI
        </button>
      </div>
    </div>
  );
}
