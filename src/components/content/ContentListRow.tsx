import Link from 'next/link';
import { MoreHorizontal } from 'lucide-react';
import TagPill from '@/components/shared/TagPill';
import ProgressRing from '@/components/shared/ProgressRing';

interface ContentListRowProps {
  id: string;
  title: string;
  thumbnailColor: string;
  tags: string[];
  editedAgo: string;
  progress: number;
  type: string;
}

export default function ContentListRow({ id, title, thumbnailColor, tags, editedAgo, progress, type }: ContentListRowProps) {
  return (
    <Link
      href={`/content/${id}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-4)',
        padding: 'var(--space-3) var(--space-4)',
        background: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border-subtle)',
        textDecoration: 'none',
        color: 'inherit',
        transition: `background var(--transition-fast)`,
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: 'var(--radius-lg)',
          background: thumbnailColor,
          flexShrink: 0,
        }}
      />

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {title}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-1)' }}>
          {tags.map((tag) => (
            <TagPill key={tag} label={tag} />
          ))}
        </div>
      </div>

      {/* Type */}
      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', minWidth: '80px' }}>
        {type}
      </span>

      {/* Edited */}
      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', minWidth: '100px' }}>
        {editedAgo}
      </span>

      {/* Progress */}
      <ProgressRing value={progress} />

      {/* More */}
      <button
        type="button"
        onClick={(e) => e.preventDefault()}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 'var(--space-1)', display: 'flex' }}
      >
        <MoreHorizontal size={16} />
      </button>
    </Link>
  );
}
