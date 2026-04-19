import { X, Sparkles } from 'lucide-react';

interface BulkResponseCheckerProps {
  title: string;
  description: string;
  suggestions: string[];
  onClose: () => void;
}

export default function BulkResponseChecker({ title, description, suggestions, onClose }: BulkResponseCheckerProps) {
  return (
    <div
      style={{
        width: '300px',
        minWidth: '300px',
        borderLeft: '1px solid var(--color-border)',
        background: 'var(--color-bg-primary)',
        padding: 'var(--space-5)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            {title}
          </span>
        </div>
        <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', display: 'flex' }}>
          <X size={16} />
        </button>
      </div>

      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)', lineHeight: 'var(--line-height-relaxed)' }}>
        {description}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {suggestions.map((s, i) => (
          <div key={i} style={{
            padding: 'var(--space-3)',
            background: 'var(--color-bg-secondary)',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-primary)',
            lineHeight: 'var(--line-height-relaxed)',
          }}>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
