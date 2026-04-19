'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { learnerQuizData } from '@/lib/mock-data';
import Modal from '@/components/shared/Modal';
import DonutChart from '@/components/shared/DonutChart';
import Link from 'next/link';
import { X, Grid3X3, Eye, ChevronLeft, ChevronRight, Flag, Check } from 'lucide-react';

const DOT_COLORS: Record<string, string> = {
  answered: 'var(--color-green)',
  current: 'var(--color-primary)',
  unanswered: 'var(--color-border)',
  notSure: 'var(--color-amber)',
};

export default function QuizTakingPage() {
  const params = useParams();
  const quizId = params.id as string;
  const d = learnerQuizData;

  const [currentIdx, setCurrentIdx] = useState(3); // start at q4 (image MCQ) per R62
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, Set<string>>>({});
  const [navModalOpen, setNavModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [notSure, setNotSure] = useState(false);

  const question = d.questions[currentIdx] || d.questions[0];

  const toggleOption = (optionId: string) => {
    setSelectedAnswers((prev) => {
      const current = new Set(prev[question.id] || []);
      if (current.has(optionId)) current.delete(optionId);
      else current.add(optionId);
      return { ...prev, [question.id]: current };
    });
  };

  const selected = selectedAnswers[question.id] || new Set();

  const handleNext = () => {
    if (currentIdx < d.questions.length - 1) setCurrentIdx(currentIdx + 1);
    else setSubmitModalOpen(true);
  };

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(currentIdx - 1);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column', background: 'var(--color-bg-secondary)' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '48px',
        padding: '0 var(--space-4)', background: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border)', flexShrink: 0, gap: 'var(--space-3)',
      }}>
        <Link href="/learner" style={{ display: 'flex', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
          <X size={18} />
        </Link>

        {/* Progress dots */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '4px' }}>
          {d.progressDots.map((status, i) => (
            <div key={i} style={{
              width: i === currentIdx ? '24px' : '10px', height: '10px',
              borderRadius: 'var(--radius-full)',
              background: i === currentIdx ? 'var(--color-primary)' : DOT_COLORS[status],
              transition: 'width 200ms ease',
            }} />
          ))}
        </div>

        {/* Actions */}
        <button type="button" onClick={() => setNavModalOpen(true)} style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-1) var(--space-3)', border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
          fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          <Grid3X3 size={14} /> Quiz Nav
        </button>
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-1) var(--space-3)', border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
          fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          <Eye size={14} /> Focus Mode
        </button>
      </header>

      {/* Question area */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', justifyContent: 'center', padding: 'var(--space-8)' }}>
        <div style={{ maxWidth: '700px', width: '100%' }}>
          <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>
            Question {question.number} of {d.totalQuestions}
          </div>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-6)', lineHeight: 'var(--line-height-snug)' }}>
            {question.text}
          </h2>

          {/* Options */}
          {question.type === 'mcq-image' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
              {question.options.map((opt) => {
                const isSelected = selected.has(opt.id);
                return (
                  <button key={opt.id} type="button" onClick={() => toggleOption(opt.id)} style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    padding: 'var(--space-4)', background: isSelected ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)', cursor: 'pointer', gap: 'var(--space-3)',
                  }}>
                    <div style={{
                      width: '100%', height: '80px', borderRadius: 'var(--radius-lg)',
                      background: (opt as { color?: string }).color || 'var(--color-text-primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)',
                      color: 'var(--color-text-on-primary)', fontFamily: 'serif',
                    }}>
                      Font
                    </div>
                    <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', textAlign: 'center' }}>
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {question.options.map((opt) => {
                const isSelected = selected.has(opt.id);
                return (
                  <button key={opt.id} type="button" onClick={() => toggleOption(opt.id)} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                    padding: 'var(--space-4)', background: isSelected ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)', cursor: 'pointer', textAlign: 'left', width: '100%',
                  }}>
                    <div style={{
                      width: '24px', height: '24px', borderRadius: 'var(--radius-full)',
                      border: isSelected ? 'none' : '2px solid var(--color-border)',
                      background: isSelected ? 'var(--color-primary)' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      {isSelected && <Check size={14} style={{ color: 'white' }} />}
                    </div>
                    <span style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'var(--space-3) var(--space-6)', background: 'var(--color-bg-primary)',
        borderTop: '1px solid var(--color-border)', flexShrink: 0,
      }}>
        <button type="button" onClick={handlePrev} disabled={currentIdx === 0} style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
          fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
          opacity: currentIdx === 0 ? 0.5 : 1,
        }}>
          <ChevronLeft size={14} /> Previous
        </button>

        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
          <input type="checkbox" checked={notSure} onChange={(e) => setNotSure(e.target.checked)} style={{ accentColor: 'var(--color-amber)' }} />
          Not sure about this answer
        </label>

        <button type="button" onClick={handleNext} style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-2) var(--space-5)', border: 'none',
          borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}>
          Continue <ChevronRight size={14} />
        </button>
      </div>

      {/* Report link */}
      <div style={{ padding: '0 var(--space-6) var(--space-3)', background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
        <Flag size={10} style={{ display: 'inline', marginRight: '4px' }} />
        Report An Issue
      </div>

      {/* Navigation Modal */}
      <Modal open={navModalOpen} onClose={() => setNavModalOpen(false)} title="Quiz Navigation" width="500px">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{d.totalQuestions} Questions</span>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
          {/* Filters */}
          <div style={{ width: '160px', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-1)' }}>Show question</div>
            {[
              { label: 'All Question', count: d.navigation.allQuestions, color: 'var(--color-primary)' },
              { label: 'Answered', count: d.navigation.answered, color: 'var(--color-green)' },
              { label: 'Not Answered', count: d.navigation.notAnswered, color: 'var(--color-border)' },
              { label: 'Not Sure', count: d.navigation.notSure, color: 'var(--color-amber)' },
            ].map((f) => (
              <div key={f.label} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
              }}>
                {f.label}
                <span style={{ padding: '2px 6px', borderRadius: 'var(--radius-md)', background: f.color, color: 'var(--color-text-on-primary)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)' }}>
                  {f.count}
                </span>
              </div>
            ))}
          </div>

          {/* Number grid */}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>
              List Number Question
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-2)' }}>
              {Array.from({ length: d.totalQuestions }, (_, i) => {
                const status = d.progressDots[i];
                const isCurrent = i === currentIdx;
                return (
                  <button key={i} type="button" onClick={() => { setCurrentIdx(i); setNavModalOpen(false); }} style={{
                    width: '36px', height: '36px', borderRadius: 'var(--radius-full)',
                    background: isCurrent ? 'var(--color-primary)' : status === 'answered' ? 'var(--color-green)' : 'var(--color-bg-primary)',
                    border: isCurrent || status === 'answered' ? 'none' : '1px solid var(--color-border)',
                    color: isCurrent || status === 'answered' ? 'var(--color-text-on-primary)' : 'var(--color-text-primary)',
                    fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Modal>

      {/* Submit Modal */}
      <Modal open={submitModalOpen} onClose={() => setSubmitModalOpen(false)} title="Submit Quiz" width="480px">
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{d.quizTitle}</div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{d.totalQuestions} questions</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
          <DonutChart
            segments={d.submitSummary.donutSegments}
            centerLabel="Total"
            centerValue={d.totalQuestions}
            size={120}
          />
        </div>

        {d.submitSummary.skipped > 0 && (
          <div style={{ padding: 'var(--space-3)', background: 'var(--color-amber-light)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-3)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
            ⚠️ {d.submitSummary.skipped} skipped questions
          </div>
        )}
        {d.submitSummary.notSure > 0 && (
          <div style={{ padding: 'var(--space-3)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            {d.submitSummary.notSure} answer are still not sure
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
          <button type="button" onClick={() => setSubmitModalOpen(false)} style={{
            padding: '10px 20px', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', cursor: 'pointer',
          }}>
            Back to Quiz
          </button>
          <Link href={`/learner/quiz/${quizId}/result`} style={{
            display: 'inline-flex', alignItems: 'center', padding: '10px 20px',
            background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-on-primary)', textDecoration: 'none',
          }}>
            Finish
          </Link>
        </div>
      </Modal>
    </div>
  );
}
