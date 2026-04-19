interface QuizStatsHeaderProps {
  title: string;
  totalLearners: number;
  totalQuestions: number;
  stats: { score: number; completion: number; questions: number; avgTime: string };
}

export default function QuizStatsHeader({ title, totalLearners, totalQuestions, stats }: QuizStatsHeaderProps) {
  const statItems = [
    { value: `${stats.score}%`, label: 'Avg. Score', color: 'var(--color-amber)' },
    { value: `${stats.completion}%`, label: 'Avg. Completion Time', color: 'var(--color-green)' },
    { value: `${stats.questions}`, label: 'Questions', color: 'var(--color-primary)' },
    { value: stats.avgTime, label: 'Avg. Complete Time', color: 'var(--color-cyan)' },
  ];

  return (
    <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--color-border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
          {totalLearners} Learners
        </span>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
          {totalQuestions} Questions
        </span>
      </div>
      <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
        {title} ✏️
      </h1>
      <div style={{ display: 'flex', gap: 'var(--space-8)' }}>
        {statItems.map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: 'var(--radius-full)',
              border: `3px solid ${item.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>
                {item.value}
              </span>
            </div>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', maxWidth: '80px', lineHeight: 'var(--line-height-relaxed)' }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
