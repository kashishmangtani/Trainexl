'use client';

import { BookOpen, Files, Video, ChevronLeft, X } from 'lucide-react';
import Link from 'next/link';
import type { SourceType } from '@/app/course/create/page';

interface SourceTypeSelectionProps {
  onSelect: (type: SourceType) => void;
  onBack: () => void;
}

const OPTIONS: { type: SourceType; icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>; label: string; subtitle: string; description: string; formats: string }[] = [
  {
    type: 'structured-book',
    icon: BookOpen,
    label: 'Upload Structured Book',
    subtitle: 'Single PDF',
    description: 'Single PDF containing index and lesson-topics mapped',
    formats: 'PDF',
  },
  {
    type: 'multi-doc',
    icon: Files,
    label: 'Upload Docs',
    subtitle: 'Multiple Documents',
    description: 'Different PPTs/TXT/PDFs containing various information to be made as a part of a single course',
    formats: 'PDF, PPTX, TXT, DOCX',
  },
  {
    type: 'videos',
    icon: Video,
    label: 'Upload Videos',
    subtitle: 'Pre-Recorded Videos',
    description: 'Pre-recorded videos to be made as a part of a single course',
    formats: 'MP4, MOV, AVI, WebM',
  },
];

export default function SourceTypeSelection({ onSelect, onBack }: SourceTypeSelectionProps) {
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
        <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px 8px', marginRight: 'var(--space-2)' }}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Create Course with AI
        </span>
      </header>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px' }}>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
            What type of source material do you have?
          </h1>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-8)' }}>
            Select the type of content you want to upload for AI course generation
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
            {OPTIONS.map((option) => {
              const Icon = option.icon;
              return (
                <button key={option.type} type="button" onClick={() => onSelect(option.type)} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-3)',
                  padding: 'var(--space-6) var(--space-4)',
                  background: 'var(--color-bg-primary)', border: '2px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)', cursor: 'pointer', textAlign: 'center',
                  transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{
                    width: '48px', height: '48px', borderRadius: 'var(--radius-xl)',
                    background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={24} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', marginBottom: '2px' }}>
                      {option.label}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-primary)', marginBottom: 'var(--space-2)' }}>
                      {option.subtitle}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', lineHeight: 'var(--line-height-relaxed)' }}>
                      {option.description}
                    </div>
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', padding: '2px 8px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                    {option.formats}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
