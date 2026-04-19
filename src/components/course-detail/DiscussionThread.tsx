import Avatar from '@/components/shared/Avatar';
import { MessageSquare } from 'lucide-react';

interface Discussion {
  id: string;
  author: string;
  authorInitials: string;
  authorColor: string;
  text: string;
  timestamp: string;
  replies: number;
  tag: string | null;
}

interface DiscussionThreadProps {
  discussions: Discussion[];
}

export default function DiscussionThread({ discussions }: DiscussionThreadProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {discussions.map((d) => (
        <div
          key={d.id}
          style={{
            display: 'flex',
            gap: 'var(--space-3)',
            padding: 'var(--space-3) 0',
            borderBottom: '1px solid var(--color-border-subtle)',
          }}
        >
          <Avatar size={32} initials={d.authorInitials} color={d.authorColor} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {d.author}
              </span>
              {d.tag && (
                <span
                  style={{
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 'var(--font-size-xs)',
                    background: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    fontWeight: 'var(--font-weight-medium)',
                  }}
                >
                  {d.tag}
                </span>
              )}
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginLeft: 'auto' }}>
                {d.timestamp}
              </span>
            </div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-2)', lineHeight: 'var(--line-height-relaxed)' }}>
              {d.text}
            </p>
            {d.replies > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)' }}>
                <MessageSquare size={12} />
                {d.replies} {d.replies === 1 ? 'reply' : 'replies'}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
