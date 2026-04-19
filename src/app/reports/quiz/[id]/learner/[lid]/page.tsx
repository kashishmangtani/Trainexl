'use client';

import { useParams } from 'next/navigation';
import { reportsData } from '@/lib/mock-data';
import Avatar from '@/components/shared/Avatar';
import Breadcrumb from '@/components/shared/Breadcrumb';
import { Check, X } from 'lucide-react';

const DOT_COLORS: Record<string, string> = {
  green: 'var(--color-green)',
  red: 'var(--color-red)',
  amber: 'var(--color-amber)',
};

export default function IndividualResultPage() {
  const params = useParams();
  const quizId = params.id as string;
  const d = reportsData.individualResult;

  const breadcrumb = [
    { label: 'Reports', href: '/reports' },
    { label: 'Quiz Results', href: `/reports/quiz/${quizId}` },
    { label: d.learnerName, href: null },
  ];

  const correctCount = d.dots.filter((x) => x === 'green').length;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <Breadcrumb items={breadcrumb} />
      </div>

      {/* Learner header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
        <Avatar size={40} initials={d.learnerInitials} color={d.learnerColor} />
        <div>
          <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            {d.learnerName} · Result
          </div>
        </div>
      </div>

      {/* Quiz title */}
      <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
        {d.quizTitle}
      </h1>

      {/* Stats summary */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
          Score: {correctCount}/{d.totalQuestions}
        </span>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
          {d.totalQuestions} Questions
        </span>
      </div>

      {/* Dots bar */}
      <div style={{
        display: 'flex', gap: '4px', padding: 'var(--space-3) var(--space-4)',
        background: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-lg)',
        marginBottom: 'var(--space-6)', flexWrap: 'wrap',
      }}>
        {d.dots.map((dot, i) => (
          <div key={i} style={{
            width: '24px', height: '24px', borderRadius: 'var(--radius-full)',
            background: DOT_COLORS[dot] || 'var(--color-text-tertiary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 'var(--font-size-xs)', color: 'var(--color-text-on-primary)', fontWeight: 'var(--font-weight-semibold)',
          }}>
            {i + 1}
          </div>
        ))}
      </div>

      {/* Answers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {d.answers.map((answer) => (
          <div
            key={answer.number}
            style={{
              padding: 'var(--space-4)',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              borderLeft: `4px solid ${answer.correct ? 'var(--color-green)' : 'var(--color-red)'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
              <div style={{
                width: '24px', height: '24px', borderRadius: 'var(--radius-full)',
                background: answer.correct ? 'var(--color-green)' : 'var(--color-red)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {answer.correct ? <Check size={14} style={{ color: 'white' }} /> : <X size={14} style={{ color: 'white' }} />}
              </div>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                Question {answer.number}
              </span>
            </div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-2)' }}>
              {answer.text}
            </p>
            <div style={{ fontSize: 'var(--font-size-sm)', color: answer.correct ? 'var(--color-green)' : 'var(--color-red)', fontWeight: 'var(--font-weight-medium)' }}>
              Answer: {answer.learnerAnswer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
