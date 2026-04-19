'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Star, MoreHorizontal, Sparkles } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import type { DashboardDocument } from '@/lib/documents/types';
import { getRelativeTime } from '@/lib/documents/dashboard-utils';

const STATUS_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  draft: { label: 'Draft', color: 'var(--color-amber)', bg: '#FEF3C7' },
  in_review: { label: 'In Review', color: 'var(--color-primary)', bg: 'var(--color-primary-light)' },
  completed: { label: 'Completed', color: 'var(--color-green)', bg: '#D1FAE5' },
  archived: { label: 'Archived', color: 'var(--color-text-tertiary)', bg: 'var(--color-bg-tertiary)' },
};

export default function DocumentListRow({ doc, onStar }: { doc: DashboardDocument; onStar: (id: string) => void }) {
  const [hovered, setHovered] = useState(false);
  const status = STATUS_LABELS[doc.status];

  return (
    <Link
      href={`/documents/${doc.workspaceId}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '32px 1fr 200px 100px 140px 120px 32px',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-3) var(--space-4)',
        background: hovered ? 'var(--color-bg-secondary)' : 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border-subtle)',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'background var(--transition-fast)',
      }}
    >
      {/* Emoji */}
      <div style={{
        width: '32px', height: '32px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: doc.coverColor,
        borderRadius: 'var(--radius-md)',
        fontSize: '16px',
        flexShrink: 0,
      }}>
        {doc.coverEmoji}
      </div>

      {/* Title + Summary */}
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {doc.title}
          </span>
          {doc.isAiGenerated && (
            <Sparkles size={12} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
          )}
        </div>
        <div style={{
          fontSize: '11px',
          color: 'var(--color-text-tertiary)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          marginTop: '1px',
        }}>
          {doc.summary}
        </div>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', gap: '4px', flexWrap: 'nowrap', overflow: 'hidden' }}>
        {doc.tags.slice(0, 2).map((tag) => (
          <span key={tag.id} style={{
            padding: '2px 8px',
            background: 'var(--color-bg-tertiary)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '10px',
            fontWeight: 'var(--font-weight-medium)',
            color: tag.color,
            whiteSpace: 'nowrap',
          }}>
            {tag.name}
          </span>
        ))}
        {doc.tags.length > 2 && (
          <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)' }}>+{doc.tags.length - 2}</span>
        )}
      </div>

      {/* Source count */}
      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
        {doc.sourceCount} src
      </span>

      {/* Owner + collaborators */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <Avatar size={22} initials={doc.ownerInitials} color={doc.ownerColor} />
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {doc.ownerName}
        </span>
      </div>

      {/* Updated */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <span style={{
          padding: '2px 8px',
          borderRadius: 'var(--radius-full)',
          fontSize: '10px',
          fontWeight: 'var(--font-weight-semibold)',
          background: status.bg,
          color: status.color,
        }}>
          {status.label}
        </span>
        <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', whiteSpace: 'nowrap' }}>
          {getRelativeTime(doc.updatedAt)}
        </span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifySelf: 'end' }}>
        <button
          type="button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onStar(doc.id); }}
          aria-label="Star"
          style={{
            width: '24px', height: '24px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'none', border: 'none', cursor: 'pointer',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          <Star
            size={14}
            fill={doc.isStarred ? 'var(--color-amber)' : 'none'}
            stroke={doc.isStarred ? 'var(--color-amber)' : 'var(--color-text-tertiary)'}
          />
        </button>
      </div>
    </Link>
  );
}
