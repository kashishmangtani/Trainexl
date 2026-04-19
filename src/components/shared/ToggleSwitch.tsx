'use client';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function ToggleSwitch({ checked, onChange }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        width: '44px',
        height: '24px',
        borderRadius: 'var(--radius-full)',
        background: checked ? 'var(--color-primary)' : 'var(--color-border)',
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        transition: `background var(--transition-fast)`,
        flexShrink: 0,
        padding: 0,
      }}
    >
      <div
        style={{
          width: '18px',
          height: '18px',
          borderRadius: 'var(--radius-full)',
          background: 'var(--color-bg-primary)',
          position: 'absolute',
          top: '3px',
          left: checked ? '23px' : '3px',
          transition: `left var(--transition-fast)`,
          boxShadow: 'var(--shadow-sm)',
        }}
      />
    </button>
  );
}
