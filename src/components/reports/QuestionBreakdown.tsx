interface Option {
  text: string;
  pct: number;
  correct?: boolean;
}

interface Question {
  id: string;
  number: number;
  total: number;
  text: string;
  options: Option[];
}

interface QuestionBreakdownProps {
  questions: Question[];
}

export default function QuestionBreakdown({ questions }: QuestionBreakdownProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {questions.map((q) => (
        <div key={q.id} style={{ padding: 'var(--space-4)', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-xl)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
              Question {q.number} of {q.total}
            </span>
          </div>
          <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
            {q.text}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {q.options.map((opt) => (
              <div key={opt.text} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', minWidth: '180px' }}>
                  {opt.text}
                </span>
                <div style={{ flex: 1, height: '8px', background: 'var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                  <div style={{
                    width: `${opt.pct}%`, height: '100%',
                    background: opt.correct ? 'var(--color-green)' : 'var(--color-primary)',
                    borderRadius: 'var(--radius-sm)',
                  }} />
                </div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', minWidth: '30px', textAlign: 'right' }}>
                  {opt.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
