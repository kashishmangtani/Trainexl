import Link from 'next/link';
import { ArrowLeft, Star, Plus, Play, Eye } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';

interface Collaborator {
  initials: string;
  color: string;
}

interface EditorHeaderProps {
  courseId: string;
  editedDate: string;
  breadcrumb: string;
  docTitle: string;
  collaborators: Collaborator[];
  onToggleVersionPanel: () => void;
}

export default function EditorHeader({ courseId, editedDate, breadcrumb, docTitle, collaborators, onToggleVersionPanel }: EditorHeaderProps) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        height: '48px',
        padding: '0 var(--space-4)',
        background: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border)',
        gap: 'var(--space-3)',
        flexShrink: 0,
      }}
    >
      {/* Back */}
      <Link
        href={`/content/${courseId}`}
        style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none' }}
      >
        <ArrowLeft size={18} />
      </Link>

      {/* Edit date */}
      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', whiteSpace: 'nowrap' }}>
        {editedDate}
      </span>

      {/* Breadcrumb + doc title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', flex: 1, minWidth: 0, justifyContent: 'center' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', whiteSpace: 'nowrap' }}>
          {breadcrumb}
        </span>
        <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {docTitle}
        </span>
        <Star size={14} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
      </div>

      {/* Collaborators */}
      <div style={{ display: 'flex', flexShrink: 0 }}>
        {collaborators.map((c, i) => (
          <div key={c.initials} style={{ marginLeft: i > 0 ? '-6px' : 0, zIndex: collaborators.length - i }}>
            <Avatar size={28} initials={c.initials} color={c.color} />
          </div>
        ))}
        <button type="button" style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-full)', border: '1px dashed var(--color-border)', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginLeft: '-4px', color: 'var(--color-text-tertiary)' }}>
          <Plus size={12} />
        </button>
      </div>

      {/* Actions */}
      <button
        type="button"
        onClick={onToggleVersionPanel}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          height: '32px', padding: '0 var(--space-3)',
          background: 'transparent', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}
      >
        <Eye size={14} /> Preview
      </button>
      <button
        type="button"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          height: '32px', padding: '0 var(--space-4)',
          background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}
      >
        Publish
      </button>
    </header>
  );
}
