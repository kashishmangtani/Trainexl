'use client';

import { HelpCircle } from 'lucide-react';

export default function HelpWidget() {
  return (
    <button
      title="Help & Support"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: '48px',
        height: '48px',
        borderRadius: 'var(--radius-full)',
        background: 'var(--color-text-primary)',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: 'var(--color-text-on-primary)',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 100,
        transition: `transform var(--transition-fast)`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
      }}
    >
      <HelpCircle size={22} />
    </button>
  );
}
