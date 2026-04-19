'use client';

import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';

export default function NewDocumentDropdown() {
  const router = useRouter();

  const handleClick = () => {
    const newId = `new-${Date.now()}`;
    router.push(`/documents/${newId}?new=1`);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        padding: 'var(--space-3) var(--space-5)',
        background: 'var(--color-primary)',
        color: 'var(--color-text-on-primary)',
        border: 'none',
        borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-semibold)',
        cursor: 'pointer',
        transition: 'background var(--transition-fast)',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-primary-dark)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-primary)')}
    >
      <Plus size={16} /> New Document
    </button>
  );
}
