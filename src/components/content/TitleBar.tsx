import { Upload, Plus } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';

interface Member {
  initials: string;
  color: string;
}

interface TitleBarProps {
  workspaceName: string;
  members: Member[];
  onNewContent: () => void;
}

export default function TitleBar({ workspaceName, members, onNewContent }: TitleBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 'var(--titlebar-height)',
        padding: '0 var(--space-6)',
      }}
    >
      {/* Left: workspace name + avatars */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
          {workspaceName}
        </h1>
        {/* Avatar stack */}
        <div style={{ display: 'flex' }}>
          {members.map((m, i) => (
            <div key={m.initials} style={{ marginLeft: i > 0 ? '-8px' : 0, zIndex: members.length - i }}>
              <Avatar size={28} initials={m.initials} color={m.color} />
            </div>
          ))}
        </div>
      </div>

      {/* Right: actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <button
          type="button"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            height: '40px',
            padding: '0 var(--space-5)',
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--color-text-primary)',
            cursor: 'pointer',
          }}
        >
          <Upload size={16} />
          Upload
        </button>
        <button
          type="button"
          onClick={onNewContent}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            height: '40px',
            padding: '0 var(--space-5)',
            background: 'var(--color-primary)',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-on-primary)',
            cursor: 'pointer',
          }}
        >
          <Plus size={16} />
          New Content
        </button>
      </div>
    </div>
  );
}
