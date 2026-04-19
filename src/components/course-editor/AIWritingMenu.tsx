import { Sparkles } from 'lucide-react';

interface MenuGroup {
  group: string | null;
  items: string[];
}

interface AIWritingMenuProps {
  groups: MenuGroup[];
  onClose: () => void;
}

export default function AIWritingMenu({ groups, onClose }: AIWritingMenuProps) {
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 99 }} />
      <div
        style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          marginTop: 'var(--space-1)',
          width: '240px',
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)',
          padding: 'var(--space-2)',
          zIndex: 100,
        }}
      >
        {groups.map((group, gi) => (
          <div key={gi}>
            {group.group && (
              <div style={{
                padding: 'var(--space-2) var(--space-3)',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-tertiary)',
                textTransform: 'uppercase',
                letterSpacing: '0.3px',
              }}>
                {group.group}
              </div>
            )}
            {gi > 0 && (
              <div style={{ height: '1px', background: 'var(--color-border-subtle)', margin: 'var(--space-1) 0' }} />
            )}
            {group.items.map((item) => (
              <button
                key={item}
                type="button"
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  width: '100%',
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'transparent',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-primary)',
                  textAlign: 'left',
                }}
              >
                <Sparkles size={14} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
