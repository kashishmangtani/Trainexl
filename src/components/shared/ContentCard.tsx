import Link from 'next/link';
import { MoreHorizontal, UserPlus, CheckCircle } from 'lucide-react';
import TagPill from './TagPill';
import ProgressRing from './ProgressRing';

interface ContentCardProps {
  id: string;
  title: string;
  thumbnailColor: string;
  badge?: { text: string; color: string };
  tags: string[];
  editedAgo: string;
  progress: number;
}

export default function ContentCard({ id, title, thumbnailColor, badge, tags, editedAgo, progress }: ContentCardProps) {
  return (
    <Link
      href={`/content/${id}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        transition: `box-shadow var(--transition-fast), border-color var(--transition-fast)`,
      }}
    >
      {/* Image area */}
      <div
        style={{
          position: 'relative',
          height: '180px',
          background: thumbnailColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Decorative shapes */}
        <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-xl)', background: 'rgba(255,255,255,0.3)' }} />

        {/* Badge */}
        {badge && (
          <span
            style={{
              position: 'absolute',
              top: 'var(--space-3)',
              left: 'var(--space-3)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-1)',
              padding: '4px 8px',
              background: badge.color,
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)',
            }}
          >
            <CheckCircle size={12} />
            {badge.text}
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <h3
          style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)',
            margin: 0,
            lineHeight: 'var(--line-height-normal)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {title}
        </h3>

        {/* Tags */}
        <div style={{ display: 'flex', gap: 'var(--space-1)', flexWrap: 'wrap' }}>
          {tags.map((tag) => (
            <TagPill key={tag} label={tag} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--space-3) var(--space-4)',
          borderTop: '1px solid var(--color-border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            {editedAgo}
          </span>
          <span style={{ color: 'var(--color-text-tertiary)' }}>·</span>
          <ProgressRing value={progress} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <UserPlus size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          <MoreHorizontal size={14} style={{ color: 'var(--color-text-tertiary)' }} />
        </div>
      </div>
    </Link>
  );
}
