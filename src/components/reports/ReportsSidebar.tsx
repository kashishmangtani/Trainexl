interface NavItem {
  label: string;
  active: boolean;
}

interface ReportsSidebarProps {
  items: NavItem[];
}

export default function ReportsSidebar({ items }: ReportsSidebarProps) {
  return (
    <div
      style={{
        width: '200px',
        minWidth: '200px',
        borderRight: '1px solid var(--color-border)',
        background: 'var(--color-bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        padding: 'var(--space-4) 0',
      }}
    >
      <div style={{ padding: '0 var(--space-4) var(--space-3)', fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
        Reports
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: 'var(--space-2) var(--space-4)',
              fontSize: 'var(--font-size-sm)',
              color: item.active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: item.active ? 'var(--font-weight-medium)' : 'var(--font-weight-regular)',
              background: item.active ? 'var(--color-primary-light)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'left',
              width: '100%',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
