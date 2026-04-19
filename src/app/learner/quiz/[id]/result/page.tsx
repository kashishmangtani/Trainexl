'use client';

import { useParams } from 'next/navigation';
import { learnerQuizData } from '@/lib/mock-data';
import Link from 'next/link';
import { CheckCircle, Clock, Target } from 'lucide-react';

export default function QuizResultPage() {
  const params = useParams();
  const quizId = params.id as string;
  const d = learnerQuizData.result;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 60,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      background: 'var(--color-bg-secondary)',
    }}>
      <Link href="/learner" style={{ position: 'absolute', top: 'var(--space-4)', right: 'var(--space-4)', fontSize: 'var(--font-size-xl)', color: 'var(--color-text-tertiary)', textDecoration: 'none' }}>
        ✕
      </Link>

      {/* Decorative confetti shapes */}
      <div style={{ position: 'absolute', top: '15%', left: '20%', width: '12px', height: '12px', background: 'var(--color-amber)', borderRadius: '2px', transform: 'rotate(45deg)' }} />
      <div style={{ position: 'absolute', top: '20%', right: '25%', width: '8px', height: '8px', background: 'var(--color-green)', borderRadius: 'var(--radius-full)' }} />
      <div style={{ position: 'absolute', top: '25%', left: '30%', width: '10px', height: '10px', background: 'var(--color-primary)', borderRadius: '2px' }} />

      {/* Check icon */}
      <div style={{
        width: '64px', height: '64px', borderRadius: 'var(--radius-full)',
        background: 'var(--color-green)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 'var(--space-4)',
      }}>
        <CheckCircle size={32} style={{ color: 'var(--color-text-on-primary)' }} />
      </div>

      {/* Title */}
      <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)', margin: '0 0 var(--space-2)', textAlign: 'center' }}>
        Congratulations! You passed this quiz!
      </h1>

      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6)', textAlign: 'center', maxWidth: '440px' }}>
        You finished and passed the &quot;<strong>{d.quizTitle}</strong>&quot; quiz!
        <br />Check out your results preview or just finish it if you&apos;ve finished.
      </p>

      {/* Score summary */}
      <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)', margin: '0 0 var(--space-4)', textAlign: 'center' }}>
        You successfully completed the quiz with {d.correctCount} correct questions out of {d.totalQuestions}.
      </p>

      {/* Stats row */}
      <div style={{
        display: 'flex', gap: 'var(--space-6)', padding: 'var(--space-5) var(--space-8)',
        background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--color-border)', marginBottom: 'var(--space-6)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-1)' }}>Total score</div>
          <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{d.totalScore}</div>
          <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{d.scoreUnit}</div>
        </div>
        <div style={{ width: '1px', background: 'var(--color-border)' }} />
        <div style={{ textAlign: 'center', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Clock size={16} style={{ color: 'var(--color-text-tertiary)' }} />
          <div>
            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{d.time}</div>
          </div>
        </div>
        <div style={{ width: '1px', background: 'var(--color-border)' }} />
        <div style={{ textAlign: 'center', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>Accuracy</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
            <Target size={16} style={{ color: 'var(--color-green)' }} />
            <span style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{d.accuracy}%</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
        <Link href={`/learner/quiz/${quizId}/review`} style={{
          display: 'inline-flex', alignItems: 'center', height: '44px', padding: '0 var(--space-5)',
          background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)',
          color: 'var(--color-text-primary)', textDecoration: 'none',
        }}>
          Show details
        </Link>
        <Link href="/learner" style={{
          display: 'inline-flex', alignItems: 'center', height: '44px', padding: '0 var(--space-5)',
          background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', textDecoration: 'none',
        }}>
          Finish
        </Link>
      </div>
    </div>
  );
}
