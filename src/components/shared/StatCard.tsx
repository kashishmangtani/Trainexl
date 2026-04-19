import { ReactNode } from 'react';
import { Info, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface StatCardProps {
  title: string;
  timeFilter?: string;
  children: ReactNode;
  footerText?: string;
  footerLink?: string;
}

export default function StatCard({ title, timeFilter, children, footerText, footerLink }: StatCardProps) {
  return (
    <div
      style={{
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-5)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '160px',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            {title}
          </span>
          <Info size={14} style={{ color: 'var(--color-text-tertiary)' }} />
        </div>
        {timeFilter && (
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            {timeFilter}
          </span>
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>{children}</div>

      {/* Footer */}
      {footerText && footerLink && (
        <Link
          href={footerLink}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--color-text-primary)',
            marginTop: 'var(--space-5)',
            textDecoration: 'none',
          }}
        >
          {footerText}
          <ChevronRight size={16} style={{ color: 'var(--color-text-tertiary)' }} />
        </Link>
      )}
    </div>
  );
}
