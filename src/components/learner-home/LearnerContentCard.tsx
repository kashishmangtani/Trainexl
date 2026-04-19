import Link from 'next/link';
import ProgressBar from '@/components/shared/ProgressBar';
import TagPill from '@/components/shared/TagPill';
import { Bookmark } from 'lucide-react';

interface LearnerContentCardProps {
  id: string;
  title: string;
  thumbnailColor: string;
  progress?: number;
  tag: string;
  editedAgo?: string;
  certification?: boolean;
  variant?: 'horizontal' | 'vertical';
}

export default function LearnerContentCard({
  id, title, thumbnailColor, progress, tag, editedAgo, certification, variant = 'vertical',
}: LearnerContentCardProps) {
  if (variant === 'horizontal') {
    return (
      <Link
        href={`/learner/course/${id}`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '260px',
          minWidth: '260px',
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          textDecoration: 'none',
          color: 'inherit',
          flexShrink: 0,
        }}
      >
        <div style={{ position: 'relative', height: '140px', background: thumbnailColor }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-xl)', background: 'rgba(255,255,255,0.3)' }} />
          </div>
          <button type="button" onClick={(e) => e.preventDefault()} style={{ position: 'absolute', top: 'var(--space-2)', right: 'var(--space-2)', background: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: 'var(--radius-full)', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--color-text-tertiary)' }}>
            <Bookmark size={14} />
          </button>
        </div>
        {progress !== undefined && (
          <div style={{ padding: '0 var(--space-3)' }}>
            <ProgressBar value={progress} max={100} height={4} />
          </div>
        )}
        <div style={{ padding: 'var(--space-3) var(--space-4) var(--space-4)' }}>
          <h3 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)', lineHeight: 'var(--line-height-normal)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {title}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <TagPill label={tag} />
            {editedAgo && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{editedAgo}</span>}
          </div>
        </div>
      </Link>
    );
  }

  // Vertical / grid variant
  return (
    <Link
      href={`/learner/course/${id}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
      }}
    >
      <div style={{ position: 'relative', height: '160px', background: thumbnailColor }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-xl)', background: 'rgba(255,255,255,0.3)' }} />
        </div>
        {certification && (
          <span style={{ position: 'absolute', top: 'var(--space-2)', left: 'var(--space-2)', padding: '4px 8px', background: 'var(--color-amber)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)' }}>
            Certification
          </span>
        )}
      </div>
      <div style={{ padding: 'var(--space-3) var(--space-4) var(--space-4)' }}>
        <h3 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)', lineHeight: 'var(--line-height-normal)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {title}
        </h3>
        <TagPill label={tag} />
      </div>
    </Link>
  );
}
