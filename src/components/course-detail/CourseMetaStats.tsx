import { BookOpen, Clock, CheckCircle, Calendar } from 'lucide-react';

interface CourseMetaStatsProps {
  sections: number;
  chapters: number;
  duration: string;
  completions: number;
  totalCompletions: number;
  noDueDate: boolean;
}

export default function CourseMetaStats({ sections, chapters, duration, completions, totalCompletions, noDueDate }: CourseMetaStatsProps) {
  const stats = [
    { icon: BookOpen, label: `${sections} section & ${chapters} Chapters`, color: 'var(--color-primary)' },
    { icon: Clock, label: duration, color: 'var(--color-amber)' },
    { icon: CheckCircle, label: `${completions} Completion`, color: 'var(--color-green)' },
    { icon: CheckCircle, label: `${totalCompletions} Completion`, color: 'var(--color-cyan)' },
  ];

  return (
    <div>
      <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>
        Details Content
      </h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-secondary)',
              }}
            >
              <Icon size={14} style={{ color: stat.color }} />
              {stat.label}
            </div>
          );
        })}
        {noDueDate && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
            <Calendar size={14} />
            No due date for this content
          </div>
        )}
      </div>
    </div>
  );
}
