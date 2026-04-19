import Link from 'next/link';
import {
  BookOpen,
  FileText,
  ClipboardCheck,
  HelpCircle,
  Route,
  Plus,
  FolderKanban,
  Headphones,
  Video,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  BookOpen,
  FileText,
  ClipboardCheck,
  HelpCircle,
  Route,
  FolderKanban,
  Headphones,
  Video,
};

interface QuickAction {
  label: string;
  icon: string;
  color: string;
  href?: string;
}

interface QuickActionChipsProps {
  actions: QuickAction[];
}

export default function QuickActionChips({ actions }: QuickActionChipsProps) {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
      {actions.map((action) => {
        const Icon = ICON_MAP[action.icon];
        const content = (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              height: '42px',
              padding: '0 var(--space-4) 0 6px',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              cursor: 'pointer',
              transition: `all var(--transition-fast)`,
            }}
          >
            {Icon && (
              <span style={{
                background: action.color,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '30px',
                height: '30px',
                borderRadius: '6px',
              }}>
                <Icon size={16} strokeWidth={2.5} />
              </span>
            )}
            <span
              style={{
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-primary)',
                marginLeft: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {action.label}
              <span style={{ color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-regular)' }}>
                <Plus size={14} strokeWidth={3} />
              </span>
            </span>
          </div>
        );

        if (action.href && action.href !== '#') {
          return (
            <Link key={action.label} href={action.href} style={{ textDecoration: 'none' }}>
              {content}
            </Link>
          );
        }

        return <div key={action.label}>{content}</div>;
      })}
    </div>
  );
}
