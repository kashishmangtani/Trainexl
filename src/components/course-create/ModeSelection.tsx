'use client';

import { Sparkles, FileText, X } from 'lucide-react';
import Link from 'next/link';

interface ModeSelectionProps {
  onSelect: (mode: 'ai' | 'scratch') => void;
}

export default function ModeSelection({ onSelect }: ModeSelectionProps) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
        background: 'var(--color-bg-primary)', borderBottom: '2px solid var(--color-primary)', flexShrink: 0,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none', marginRight: 'var(--space-4)' }}>
          <X size={20} />
        </Link>
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Create Course
        </span>
      </header>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px' }}>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
            How would you like to create your course?
          </h1>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-8)' }}>
            Choose your preferred method to get started
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)', maxWidth: '480px', margin: '0 auto' }}>
            {/* Create with AI */}
            <button type="button" onClick={() => onSelect('ai')} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)',
              padding: 'var(--space-8) var(--space-6)',
              background: 'var(--color-bg-primary)', border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)', cursor: 'pointer', textAlign: 'center',
              transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: 'var(--radius-xl)',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Sparkles size={28} style={{ color: 'white' }} />
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
                  Create with AI
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
                  Upload your content and let AI structure your course
                </div>
              </div>
            </button>

            {/* Start from Scratch */}
            <button type="button" onClick={() => onSelect('scratch')} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)',
              padding: 'var(--space-8) var(--space-6)',
              background: 'var(--color-bg-primary)', border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)', cursor: 'pointer', textAlign: 'center',
              transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: 'var(--radius-xl)',
                background: 'var(--color-bg-tertiary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <FileText size={28} style={{ color: 'var(--color-text-secondary)' }} />
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
                  Start from Scratch
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
                  Build your course manually with full control
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
