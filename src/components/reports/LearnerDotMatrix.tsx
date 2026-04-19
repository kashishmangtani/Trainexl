import Avatar from '@/components/shared/Avatar';
import Link from 'next/link';

interface LearnerRow {
  id: string;
  name: string;
  initials: string;
  color: string;
  score: string;
  dots: string[];
}

interface LearnerDotMatrixProps {
  learners: LearnerRow[];
  quizId: string;
}

const DOT_COLORS: Record<string, string> = {
  green: 'var(--color-green)',
  red: 'var(--color-red)',
  amber: 'var(--color-amber)',
};

export default function LearnerDotMatrix({ learners, quizId }: LearnerDotMatrixProps) {
  return (
    <div style={{ overflow: 'auto' }}>
      {/* Column headers (question numbers) */}
      <div style={{ display: 'flex', marginBottom: 'var(--space-2)', paddingLeft: '200px' }}>
        {learners[0]?.dots.map((_, i) => (
          <div key={i} style={{ width: '28px', textAlign: 'center', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', flexShrink: 0 }}>
            {i + 1}
          </div>
        ))}
      </div>

      {/* Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {learners.map((learner) => (
          <div key={learner.id} style={{ display: 'flex', alignItems: 'center' }}>
            {/* Learner info */}
            <Link
              href={`/reports/quiz/${quizId}/learner/${learner.id}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                width: '200px', minWidth: '200px', padding: 'var(--space-2) 0',
                textDecoration: 'none', color: 'inherit',
              }}
            >
              <Avatar size={32} initials={learner.initials} color={learner.color} />
              <div>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>
                  {learner.name}
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  {learner.score}
                </div>
              </div>
            </Link>

            {/* Dots */}
            <div style={{ display: 'flex' }}>
              {learner.dots.map((dot, i) => (
                <div key={i} style={{ width: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: 'var(--radius-full)', background: DOT_COLORS[dot] || 'var(--color-text-tertiary)' }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
