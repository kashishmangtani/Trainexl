'use client';

import { Sparkles, Bold, Italic, Underline, Strikethrough, Link2, Code, Brackets, MoreHorizontal, ChevronDown } from 'lucide-react';

interface EditorToolbarProps {
  onAskAI: () => void;
}

export default function EditorToolbar({ onAskAI }: EditorToolbarProps) {
  const formatButtons = [
    { icon: Bold, label: 'Bold' },
    { icon: Italic, label: 'Italic' },
    { icon: Underline, label: 'Underline' },
    { icon: Strikethrough, label: 'Strikethrough' },
    { icon: Link2, label: 'Link' },
    { icon: Code, label: 'Code' },
    { icon: Brackets, label: 'Formula' },
    { icon: MoreHorizontal, label: 'More' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        padding: 'var(--space-2) var(--space-4)',
        borderBottom: '1px solid var(--color-border-subtle)',
        background: 'var(--color-bg-primary)',
        flexWrap: 'wrap',
      }}
    >
      {/* Ask AI */}
      <button
        type="button"
        onClick={onAskAI}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-1) var(--space-3)',
          background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-primary)', cursor: 'pointer',
        }}
      >
        <Sparkles size={14} /> Ask AI
      </button>

      {/* Separator */}
      <div style={{ width: '1px', height: '20px', background: 'var(--color-border)' }} />

      {/* Text type dropdown */}
      <button type="button" style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
        padding: 'var(--space-1) var(--space-2)',
        background: 'transparent', border: 'none', cursor: 'pointer',
        fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
      }}>
        Text <ChevronDown size={12} />
      </button>

      {/* Heading dropdown */}
      <button type="button" style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
        padding: 'var(--space-1) var(--space-2)',
        background: 'transparent', border: 'none', cursor: 'pointer',
        fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)',
      }}>
        H2 <ChevronDown size={12} />
      </button>

      {/* Separator */}
      <div style={{ width: '1px', height: '20px', background: 'var(--color-border)' }} />

      {/* Color */}
      <button type="button" style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
        padding: 'var(--space-1) var(--space-2)',
        background: 'transparent', border: 'none', cursor: 'pointer',
        fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
      }}>
        Color <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-red)' }}>A</span> <ChevronDown size={12} />
      </button>

      {/* Separator */}
      <div style={{ width: '1px', height: '20px', background: 'var(--color-border)' }} />

      {/* Format buttons */}
      {formatButtons.map((btn) => {
        const Icon = btn.icon;
        return (
          <button
            key={btn.label}
            type="button"
            title={btn.label}
            style={{
              width: '28px', height: '28px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'var(--color-text-secondary)', borderRadius: 'var(--radius-sm)',
            }}
          >
            <Icon size={16} />
          </button>
        );
      })}
    </div>
  );
}
