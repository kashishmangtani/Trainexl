'use client';

import { Info, Plus, Flag, Check } from 'lucide-react';
import { useState } from 'react';

interface TodoItem {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  priority: string;
  dueLabel: string | null;
  dueColor: string | null;
}

interface TodoListProps {
  title: string;
  items: TodoItem[];
}

export default function TodoList({ title, items: initialItems }: TodoListProps) {
  const [items, setItems] = useState(initialItems);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  return (
    <div
      style={{
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-5)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          {title}
        </span>
        <Info size={14} style={{ color: 'var(--color-text-tertiary)' }} />
      </div>

      {/* Add row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          padding: 'var(--space-3) 0',
          borderBottom: '1px solid var(--color-border-subtle)',
          marginBottom: 'var(--space-3)',
        }}
      >
        <Plus size={16} style={{ color: 'var(--color-text-tertiary)' }} />
        <span style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-tertiary)' }}>
          Add new task to do...
        </span>
      </div>

      {/* Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {items.map((item) => (
          <div key={item.id} style={{ display: 'flex', gap: 'var(--space-3)' }}>
            {/* Checkbox */}
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              style={{
                width: '20px',
                height: '20px',
                borderRadius: 'var(--radius-full)',
                border: item.completed ? 'none' : '2px solid var(--color-border)',
                background: item.completed ? 'var(--color-primary)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                marginTop: '2px',
                padding: 0,
              }}
            >
              {item.completed && <Check size={12} style={{ color: 'var(--color-text-on-primary)' }} />}
            </button>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: 'var(--font-size-base)',
                    fontWeight: 'var(--font-weight-medium)',
                    color: 'var(--color-text-primary)',
                    textDecoration: item.completed ? 'line-through' : 'none',
                  }}
                >
                  {item.title}
                </span>
                {item.priority === 'high' && (
                  <Flag size={12} style={{ color: 'var(--color-red)' }} />
                )}
              </div>
              {item.description && (
                <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
                  {item.description}
                </div>
              )}
              {item.dueLabel && item.dueColor && (
                <span
                  style={{
                    display: 'inline-block',
                    marginTop: 'var(--space-1)',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 'var(--font-weight-medium)',
                    color: 'var(--color-text-on-primary)',
                    background: item.dueColor,
                    borderRadius: 'var(--radius-sm)',
                    padding: '2px 8px',
                  }}
                >
                  {item.dueLabel}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
