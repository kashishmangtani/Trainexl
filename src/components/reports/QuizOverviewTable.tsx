import Link from 'next/link';

interface Quiz {
  id: string;
  title: string;
  icon: string;
  learners: number;
  dots: string[];
}

interface QuizOverviewTableProps {
  quizzes: Quiz[];
}

const DOT_COLORS: Record<string, string> = {
  green: 'var(--color-green)',
  red: 'var(--color-red)',
  amber: 'var(--color-amber)',
};

export default function QuizOverviewTable({ quizzes }: QuizOverviewTableProps) {
  return (
    <div style={{ width: '100%', overflow: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-base)' }}>
        <thead>
          <tr>
            <th style={{ padding: 'var(--space-3) var(--space-4)', background: 'var(--color-bg-secondary)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-secondary)', textAlign: 'left', borderBottom: '1px solid var(--color-border-subtle)', whiteSpace: 'nowrap' }}>
              Quiz Name ↕
            </th>
            <th style={{ padding: 'var(--space-3) var(--space-4)', background: 'var(--color-bg-secondary)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-secondary)', textAlign: 'left', borderBottom: '1px solid var(--color-border-subtle)', whiteSpace: 'nowrap' }}>
              Learners
            </th>
            <th style={{ padding: 'var(--space-3) var(--space-4)', background: 'var(--color-bg-secondary)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-secondary)', textAlign: 'left', borderBottom: '1px solid var(--color-border-subtle)', whiteSpace: 'nowrap' }}>
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {quizzes.map((quiz) => (
            <tr key={quiz.id} style={{ height: '56px' }}>
              <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)' }}>
                <Link href={`/reports/quiz/${quiz.id}`} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-lg)', background: quiz.icon, flexShrink: 0 }} />
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {quiz.title}
                  </span>
                </Link>
              </td>
              <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                {quiz.learners}
              </td>
              <td style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)' }}>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {quiz.dots.map((dot, i) => (
                    <div key={i} style={{ width: '10px', height: '10px', borderRadius: 'var(--radius-full)', background: DOT_COLORS[dot] || 'var(--color-text-tertiary)' }} />
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
