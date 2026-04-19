import TagPill from '@/components/shared/TagPill';
import { ImageIcon } from 'lucide-react';

interface QuizOverviewPanelProps {
  title: string;
  thumbnailColor: string;
  tags: string[];
  questionCount: string;
  description: string;
}

export default function QuizOverviewPanel({ title, thumbnailColor, tags, questionCount, description }: QuizOverviewPanelProps) {
  return (
    <div style={{ flex: 1, padding: 'var(--space-6)', overflowY: 'auto' }}>
      {/* Thumbnail */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '220px',
          background: thumbnailColor,
          borderRadius: 'var(--radius-xl)',
          marginBottom: 'var(--space-5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ width: '80px', height: '60px', borderRadius: 'var(--radius-lg)', background: 'rgba(255,255,255,0.3)' }} />
        <div style={{ position: 'absolute', bottom: 'var(--space-3)', right: 'var(--space-3)', display: 'flex', gap: 'var(--space-2)' }}>
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            background: 'rgba(255,255,255,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', cursor: 'pointer',
          }}>
            <ImageIcon size={12} /> Update Thumbnail
          </button>
          <button type="button" style={{
            padding: 'var(--space-2) var(--space-3)',
            background: 'rgba(255,255,255,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', cursor: 'pointer',
          }}>
            Reposition
          </button>
        </div>
      </div>

      {/* Title */}
      <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>
        {title}
      </h2>

      {/* Tags */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
        {tags.map((tag) => (
          <TagPill key={tag} label={tag} />
        ))}
      </div>

      {/* Question count */}
      <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
        {questionCount} · 10 quiz
      </div>

      {/* Description */}
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)', margin: 0 }}>
        {description}
      </p>
    </div>
  );
}
