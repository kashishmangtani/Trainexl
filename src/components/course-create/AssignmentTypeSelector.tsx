'use client';

import { Calendar, Layers, ChevronLeft, X } from 'lucide-react';
import Link from 'next/link';

interface AssignmentTypeSelectorProps {
  onSelect: (type: 'full' | 'dripped') => void;
  onBack: () => void;
}

export default function AssignmentTypeSelector({ onSelect, onBack }: AssignmentTypeSelectorProps) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
        background: 'var(--color-bg-primary)', borderBottom: '2px solid var(--color-primary)', flexShrink: 0,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none', marginRight: 'var(--space-3)' }}>
          <X size={20} />
        </Link>
        <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px', marginRight: 'var(--space-2)' }}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Assignment Type
        </span>
      </header>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px' }}>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
            How should this course be assigned?
          </h1>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-8)' }}>
            Choose how learners will access the course content
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)', maxWidth: '520px', margin: '0 auto' }}>
            {/* Fully Assigned */}
            <button type="button" onClick={() => onSelect('full')} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)',
              padding: 'var(--space-8) var(--space-5)',
              background: 'var(--color-bg-primary)', border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)', cursor: 'pointer', textAlign: 'center',
              transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: 'var(--radius-xl)',
                background: 'var(--color-green)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Calendar size={28} style={{ color: 'white' }} />
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                  Fully Assigned
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
                  Assign the entire course at once with a single start and end date. All lessons available immediately.
                </div>
              </div>
            </button>

            {/* Dripped Assignment */}
            <button type="button" onClick={() => onSelect('dripped')} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)',
              padding: 'var(--space-8) var(--space-5)',
              background: 'var(--color-bg-primary)', border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)', cursor: 'pointer', textAlign: 'center',
              transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: 'var(--radius-xl)',
                background: 'var(--color-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Layers size={28} style={{ color: 'white' }} />
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                  Dripped Assignment
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
                  Schedule each lesson with its own start and end date. Course is visible but lessons unlock per schedule.
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
