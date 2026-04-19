'use client';

import { Check, ClipboardCheck, Users, Home } from 'lucide-react';

interface PostPublishSuccessProps {
  courseName: string;
  onAssignLearners: () => void;
  onCreateAssessment: () => void;
  onGoToDashboard: () => void;
}

export default function PostPublishSuccess({ courseName, onAssignLearners, onCreateAssessment, onGoToDashboard }: PostPublishSuccessProps) {
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-secondary)' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px', padding: 'var(--space-6)' }}>
        {/* Success animation */}
        <div style={{
          width: '80px', height: '80px', borderRadius: 'var(--radius-full)',
          background: 'var(--color-green)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto var(--space-6)', boxShadow: '0 0 0 12px rgba(100, 217, 144, 0.15)',
        }}>
          <Check size={40} style={{ color: 'white' }} />
        </div>

        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
          Course Published!
        </h1>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-8)', lineHeight: 'var(--line-height-relaxed)' }}>
          <strong>{courseName}</strong> is now available. What would you like to do next?
        </p>

        {/* Assign Learners CTA — primary */}
        <button type="button" onClick={onAssignLearners} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
          width: '100%', height: '48px',
          background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
          marginBottom: 'var(--space-3)',
        }}>
          <Users size={18} /> Assign Learners
        </button>

        {/* Create Assessment — secondary */}
        <div style={{
          background: 'var(--color-primary-light)', border: '1px solid var(--color-primary)',
          borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', marginBottom: 'var(--space-3)',
        }}>
          <ClipboardCheck size={24} style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-2)' }} />
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1)' }}>
            Create an Assessment?
          </p>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3)' }}>
            AI can generate questions from your course content and learning objectives.
          </p>
          <button type="button" onClick={onCreateAssessment} style={{
            width: '100%', height: '40px',
            border: '2px solid var(--color-primary)', borderRadius: 'var(--radius-lg)',
            background: 'transparent', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-primary)', cursor: 'pointer',
          }}>
            Create Assessment Now
          </button>
        </div>

        {/* Go to Dashboard */}
        <button type="button" onClick={onGoToDashboard} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
          width: '100%', height: '40px', border: 'none', borderRadius: 'var(--radius-lg)',
          background: 'transparent', fontSize: 'var(--font-size-sm)',
          color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 'var(--font-weight-medium)',
        }}>
          <Home size={14} /> Go to Project Dashboard
        </button>
      </div>
    </div>
  );
}
