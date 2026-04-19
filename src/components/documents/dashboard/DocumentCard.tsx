'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Star, MoreHorizontal, Sparkles, FileText, Users, Clock, Share2 } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import type { DashboardDocument } from '@/lib/documents/types';
import { getRelativeTime } from '@/lib/documents/dashboard-utils';

interface DocumentCardProps {
  doc: DashboardDocument;
  onStar: (id: string) => void;
  onArchive: (id: string) => void;
  onDuplicate: (id: string) => void;
}

const STATUS_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  draft: { label: 'Draft', color: 'var(--color-amber)', bg: '#FEF3C7' },
  in_review: { label: 'In Review', color: 'var(--color-primary)', bg: 'var(--color-primary-light)' },
  completed: { label: 'Completed', color: 'var(--color-green)', bg: '#D1FAE5' },
  archived: { label: 'Archived', color: 'var(--color-text-tertiary)', bg: 'var(--color-bg-tertiary)' },
};

export default function DocumentCard({ doc, onStar, onArchive, onDuplicate }: DocumentCardProps) {
  const [hovered, setHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const status = STATUS_LABELS[doc.status];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setMenuOpen(false); }}
      style={{
        position: 'relative',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        transition: 'all var(--transition-fast)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Cover Area */}
      <Link
        href={`/documents/${doc.workspaceId}`}
        style={{
          display: 'block',
          height: '120px',
          background: doc.coverColor,
          position: 'relative',
          textDecoration: 'none',
        }}
      >
        {/* Cover Emoji */}
        <div style={{
          position: 'absolute',
          bottom: 'var(--space-3)',
          left: 'var(--space-4)',
          fontSize: '40px',
          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))',
        }}>
          {doc.coverEmoji}
        </div>

        {/* Top badges */}
        <div style={{
          position: 'absolute',
          top: 'var(--space-3)',
          left: 'var(--space-3)',
          right: 'var(--space-3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
            {doc.isAiGenerated && (
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                padding: '3px 8px',
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: 'var(--radius-full)',
                fontSize: '10px',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-primary)',
              }}>
                <Sparkles size={10} />
                AI
              </span>
            )}
            <span style={{
              padding: '3px 8px',
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: 'var(--radius-full)',
              fontSize: '10px',
              fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-primary)',
            }}>
              {doc.sourceCount} source{doc.sourceCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </Link>

      {/* Star button (top-right, outside link) */}
      <button
        type="button"
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); onStar(doc.id); }}
        aria-label={doc.isStarred ? 'Unstar' : 'Star'}
        style={{
          position: 'absolute',
          top: 'var(--space-3)',
          right: 'var(--space-3)',
          width: '28px',
          height: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255, 255, 255, 0.95)',
          border: 'none',
          borderRadius: 'var(--radius-full)',
          cursor: 'pointer',
          transition: 'all var(--transition-fast)',
          opacity: doc.isStarred || hovered ? 1 : 0,
          transform: hovered || doc.isStarred ? 'scale(1)' : 'scale(0.8)',
        }}
      >
        <Star
          size={14}
          fill={doc.isStarred ? 'var(--color-amber)' : 'none'}
          stroke={doc.isStarred ? 'var(--color-amber)' : 'var(--color-text-secondary)'}
        />
      </button>

      {/* Body */}
      <Link
        href={`/documents/${doc.workspaceId}`}
        style={{
          flex: 1,
          padding: 'var(--space-4)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-3)',
          textDecoration: 'none',
          color: 'inherit',
        }}
      >
        {/* Title + Status */}
        <div>
          <h3 style={{
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)',
            margin: 0,
            lineHeight: 'var(--line-height-snug)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {doc.title}
          </h3>
        </div>

        {/* Summary */}
        <p style={{
          fontSize: '12px',
          color: 'var(--color-text-secondary)',
          margin: 0,
          lineHeight: '1.5',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1,
        }}>
          {doc.summary}
        </p>

        {/* Tags */}
        {doc.tags.length > 0 && (
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {doc.tags.slice(0, 2).map((tag) => (
              <span key={tag.id} style={{
                padding: '2px 8px',
                background: 'var(--color-bg-tertiary)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '10px',
                fontWeight: 'var(--font-weight-medium)',
                color: tag.color,
              }}>
                {tag.name}
              </span>
            ))}
            {doc.tags.length > 2 && (
              <span style={{
                padding: '2px 6px',
                fontSize: '10px',
                color: 'var(--color-text-tertiary)',
              }}>
                +{doc.tags.length - 2}
              </span>
            )}
          </div>
        )}
      </Link>

      {/* Footer */}
      <div style={{
        padding: 'var(--space-3) var(--space-4)',
        borderTop: '1px solid var(--color-border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--space-2)',
      }}>
        {/* Collaborators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div style={{ display: 'flex' }}>
            <div style={{ zIndex: 3 }}>
              <Avatar size={22} initials={doc.ownerInitials} color={doc.ownerColor} />
            </div>
            {doc.collaborators.slice(0, 2).map((c, i) => (
              <div key={c.userId} style={{ marginLeft: '-6px', zIndex: 2 - i, border: '2px solid var(--color-bg-primary)', borderRadius: 'var(--radius-full)' }}>
                <Avatar size={22} initials={c.initials} color={c.color} />
              </div>
            ))}
            {doc.collaborators.length > 2 && (
              <div style={{
                marginLeft: '-6px',
                width: '22px', height: '22px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--color-bg-tertiary)',
                border: '2px solid var(--color-bg-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '9px', fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-secondary)',
              }}>
                +{doc.collaborators.length - 2}
              </div>
            )}
          </div>
          <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
            {getRelativeTime(doc.updatedAt)}
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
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
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setMenuOpen(!menuOpen); }}
            aria-label="More actions"
            style={{
              width: '24px', height: '24px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'none', border: 'none', cursor: 'pointer',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--color-text-tertiary)',
              transition: 'all var(--transition-fast)',
              opacity: hovered ? 1 : 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-bg-secondary)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
          >
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>

      {/* Context Menu */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            bottom: '44px',
            right: 'var(--space-3)',
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-xl)',
            padding: 'var(--space-1)',
            zIndex: 20,
            minWidth: '160px',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {[
            { label: doc.isStarred ? 'Unstar' : 'Star', icon: Star, action: () => onStar(doc.id) },
            { label: 'Duplicate', icon: FileText, action: () => onDuplicate(doc.id) },
            { label: 'Share', icon: Share2, action: () => {} },
            { label: 'Archive', icon: Users, action: () => onArchive(doc.id) },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                item.action();
                setMenuOpen(false);
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-3)',
                background: 'none',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-primary)',
                textAlign: 'left',
                transition: 'background var(--transition-fast)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-bg-secondary)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
            >
              <item.icon size={14} /> {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
