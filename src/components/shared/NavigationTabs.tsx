'use client';

interface NavigationTabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function NavigationTabs({ tabs, activeTab, onTabChange }: NavigationTabsProps) {
  return (
    <div
      style={{
        display: 'flex',
        height: 'var(--topnav-height)',
        borderBottom: '1px solid var(--color-border)',
        gap: 0,
      }}
    >
      {tabs.map((tab) => {
        const active = tab === activeTab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '0 var(--space-4)',
              fontSize: 'var(--font-size-base)',
              fontWeight: 'var(--font-weight-medium)',
              color: active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              background: 'transparent',
              border: 'none',
              borderBottom: active ? '2px solid var(--color-primary)' : '2px solid transparent',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: `color var(--transition-fast), border-color var(--transition-fast)`,
            }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
