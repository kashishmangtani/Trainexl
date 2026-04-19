interface LearnerGreetingProps {
  name: string;
  emoji: string;
  subtitle: string;
}

export default function LearnerGreeting({ name, emoji, subtitle }: LearnerGreetingProps) {
  return (
    <div style={{ marginBottom: 'var(--space-4)' }}>
      <h1 style={{
        fontSize: 'var(--font-size-2xl)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-text-primary)',
        lineHeight: 'var(--line-height-tight)',
        margin: 0,
      }}>
        Good morning, {name} {emoji}
      </h1>
      <p style={{
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-secondary)',
        margin: 'var(--space-1) 0 0',
      }}>
        {subtitle}
      </p>
    </div>
  );
}
