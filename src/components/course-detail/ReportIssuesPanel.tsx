import Avatar from '@/components/shared/Avatar';

interface Issue {
  id: string;
  author: string;
  authorInitials: string;
  authorColor: string;
  text: string;
  status: string;
}

interface ReportIssuesPanelProps {
  issues: Issue[];
}

export default function ReportIssuesPanel({ issues }: ReportIssuesPanelProps) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Report Issue
        </span>
        <span
          style={{
            padding: '2px 8px',
            background: 'var(--color-bg-tertiary)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-xs)',
            color: 'var(--color-text-secondary)',
          }}
        >
          {issues.length} Report
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {issues.map((issue) => (
          <div
            key={issue.id}
            style={{
              display: 'flex',
              gap: 'var(--space-3)',
              padding: 'var(--space-4)',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <Avatar size={32} initials={issue.authorInitials} color={issue.authorColor} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  {issue.author}
                </span>
                <span
                  style={{
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 'var(--font-size-xs)',
                    background: issue.status === 'Resolved' ? 'var(--color-green)' : 'var(--color-amber)',
                    color: 'var(--color-text-on-primary)',
                    fontWeight: 'var(--font-weight-medium)',
                  }}
                >
                  {issue.status}
                </span>
              </div>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 'var(--line-height-relaxed)' }}>
                {issue.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
