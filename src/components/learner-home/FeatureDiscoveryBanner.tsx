'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface FeatureDiscoveryBannerProps {
  badge: string;
  title: string;
  description: string;
  ctaText: string;
}

export default function FeatureDiscoveryBanner({ badge, title, description, ctaText }: FeatureDiscoveryBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-4)',
        padding: 'var(--space-4) var(--space-5)',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-green)',
        borderRadius: 'var(--radius-xl)',
        marginBottom: 'var(--space-6)',
      }}
    >
      {/* Badge */}
      <span style={{
        padding: '4px 10px',
        background: 'var(--color-green)',
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--font-size-xs)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-text-on-primary)',
        flexShrink: 0,
      }}>
        {badge}
      </span>

      {/* Title */}
      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', flexShrink: 0 }}>
        {title}
      </span>

      {/* Description */}
      <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', flex: 1 }}>
        {description}
      </span>

      {/* CTA */}
      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-primary)', cursor: 'pointer', flexShrink: 0 }}>
        {ctaText}
      </span>

      {/* Close */}
      <button
        type="button"
        onClick={() => setDismissed(true)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', display: 'flex', padding: 'var(--space-1)', flexShrink: 0 }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
