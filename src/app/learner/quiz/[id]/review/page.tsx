'use client';

import { useParams } from 'next/navigation';
import { learnerQuizData } from '@/lib/mock-data';
import Link from 'next/link';
import { ArrowLeft, Check, X, Award } from 'lucide-react';

export default function QuizReviewPage() {
  const params = useParams();
  const quizId = params.id as string;
  const d = learnerQuizData.review;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
        <Link href={`/learner/quiz/${quizId}/result`} style={{ display: 'flex', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            {d.quizTitle}
          </h1>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{d.totalQuestions} Questions</span>
        </div>
      </div>

      {/* Score banner */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
        padding: 'var(--space-4) var(--space-5)',
        background: 'linear-gradient(135deg, var(--color-text-primary) 0%, var(--color-primary) 100%)',
        borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-6)', color: 'var(--color-text-on-primary)',
      }}>
        <Award size={24} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--font-size-sm)' }}>
            Your score is <strong>Amazing!</strong> with <strong>{d.score} points</strong>, your performance is <strong>better than {d.betterThan}% of learners</strong> who did this quiz!
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--font-size-sm)' }}>My Result</span>
          <span style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)' }}>{d.score}</span>
          <span style={{ fontSize: 'var(--font-size-sm)' }}>{d.accuracy}% Accuracy</span>
        </div>
      </div>

      {/* Answer type breakdown */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          {d.answerTypes.map((at) => (
            <div key={at.type} style={{
              flex: 1, minWidth: '150px', padding: 'var(--space-4)',
              background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)', textAlign: 'center',
            }}>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                {at.type}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)' }}>
                <div>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-green)' }}>{at.correct}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>correct</div>
                </div>
                <div>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-red)' }}>{at.wrong}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>wrong</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Your answer section */}
      <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
        Your answer
      </h2>
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
        Review your answers, learn from these explanations of correct and incorrect response options.
      </p>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        {['All quiz type', 'All Answers'].map((tab, i) => (
          <button key={tab} type="button" style={{
            padding: 'var(--space-2) var(--space-3)',
            background: i === 0 ? 'var(--color-primary)' : 'var(--color-bg-primary)',
            border: i === 0 ? 'none' : '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)',
            color: i === 0 ? 'var(--color-text-on-primary)' : 'var(--color-text-primary)',
            cursor: 'pointer',
          }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Answers list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {d.answers.map((answer) => (
          <div key={answer.number} style={{
            padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            borderLeft: `4px solid ${answer.correct ? 'var(--color-green)' : 'var(--color-red)'}`,
          }}>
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
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginLeft: 'auto' }}>
                {answer.type}
              </span>
            </div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-2)' }}>
              {answer.text}
            </p>
            <div style={{ fontSize: 'var(--font-size-sm)', color: answer.correct ? 'var(--color-green)' : 'var(--color-red)', fontWeight: 'var(--font-weight-medium)' }}>
              Your answer: {answer.userAnswer}
            </div>
            {!answer.correct && answer.correctAnswer && (
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-green)', fontWeight: 'var(--font-weight-medium)', marginTop: 'var(--space-1)' }}>
                Correct answer: {answer.correctAnswer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
