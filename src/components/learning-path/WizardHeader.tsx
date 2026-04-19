import { X, Settings, ChevronLeft, ChevronsRight } from 'lucide-react';
import Link from 'next/link';

interface WizardHeaderProps {
  stepNumber: number;
  stepTitle: string;
  nextLabel: string | null;
  onContinue: () => void;
  onBack?: () => void;
  showBack?: boolean;
  continueLabel?: string;
}

export default function WizardHeader({ stepNumber, stepTitle, nextLabel, onContinue, onBack, showBack, continueLabel = 'Continue' }: WizardHeaderProps) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        height: '56px',
        padding: '0 var(--space-6)',
        background: 'var(--color-bg-primary)',
        borderBottom: '2px solid var(--color-primary)',
        flexShrink: 0,
      }}
    >
      {/* Close */}
      <Link
        href="/content"
        style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none', marginRight: 'var(--space-3)' }}
      >
        <X size={20} />
      </Link>

      {/* Back button */}
      {showBack && onBack && (
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            background: 'none',
            border: 'none',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 'var(--radius-md)',
            marginRight: 'var(--space-2)',
          }}
        >
          <ChevronLeft size={16} />
        </button>
      )}

      {/* Title */}
      <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
        Create Learning Path
      </span>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Step indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
          Step {stepNumber}:
        </span>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: 'var(--space-1) var(--space-3)',
            background: 'var(--color-primary-light)',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-primary)',
          }}
        >
          <Settings size={14} />
          {stepTitle}
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Chevrons + Next indicator */}
      {nextLabel && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginRight: 'var(--space-4)' }}>
          <ChevronsRight size={16} style={{ color: 'var(--color-text-tertiary)' }} />
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
            Next: {nextLabel}
          </span>
        </div>
      )}

      {/* Continue button */}
      <button
        type="button"
        onClick={onContinue}
        style={{
          height: '36px',
          padding: '0 var(--space-5)',
          background: 'var(--color-primary)',
          border: 'none',
          borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)',
          cursor: 'pointer',
        }}
      >
        {continueLabel}
      </button>
    </header>
  );
}
