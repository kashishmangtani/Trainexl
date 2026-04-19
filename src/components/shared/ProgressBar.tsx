interface ProgressBarProps {
  value: number;
  max: number;
  height?: number;
  gradient?: boolean;
}

export default function ProgressBar({ value, max, height = 8, gradient = true }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div
      style={{
        width: '100%',
        height: `${height}px`,
        background: 'var(--color-border)',
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: gradient
            ? 'linear-gradient(90deg, var(--color-primary), var(--color-green))'
            : 'var(--color-primary)',
          borderRadius: 'var(--radius-sm)',
          transition: 'width 500ms ease',
        }}
      />
    </div>
  );
}
