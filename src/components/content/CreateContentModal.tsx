import Modal from '@/components/shared/Modal';
import Link from 'next/link';
import {
  BookOpen,
  FileText,
  HelpCircle,
  ClipboardCheck,
  Route,
  Globe,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  BookOpen,
  FileText,
  HelpCircle,
  ClipboardCheck,
  Route,
  Globe,
};

const ROUTE_MAP: Record<string, string> = {
  'Course': '/content/new-course/edit',
  'Page': '/content/new-page/edit',
  'Quiz': '/quiz/create',
  'Assignment': '#',
  'Learning Path': '/learning-path/create',
  'Wiki': '#',
};

interface ContentType {
  icon: string;
  label: string;
  description: string;
  color: string;
}

interface CreateContentModalProps {
  open: boolean;
  onClose: () => void;
  contentTypes: ContentType[];
}

export default function CreateContentModal({ open, onClose, contentTypes }: CreateContentModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Create new content" width="600px">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--space-4)',
        }}
      >
        {contentTypes.map((ct) => {
          const Icon = ICON_MAP[ct.icon];
          return (
            <Link
              key={ct.label}
              href={ROUTE_MAP[ct.label] || '#'}
              onClick={onClose}
              style={{
                display: 'flex',
                gap: 'var(--space-3)',
                padding: 'var(--space-4)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                textDecoration: 'none',
                color: 'inherit',
                transition: `border-color var(--transition-fast), box-shadow var(--transition-fast)`,
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--radius-lg)',
                  background: ct.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-on-primary)',
                  flexShrink: 0,
                }}
              >
                {Icon && <Icon size={20} />}
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  {ct.label}
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)', lineHeight: 'var(--line-height-relaxed)' }}>
                  {ct.description}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-5)' }}>
        <button
          type="button"
          onClick={onClose}
          style={{
            padding: '10px 20px',
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--color-text-primary)',
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}
