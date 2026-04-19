import { Check, Zap } from 'lucide-react';

interface UpgradeCardProps {
  title: string;
  price: number;
  priceUnit: string;
  features: string[];
  description: string;
}

export default function UpgradeCard({ title, price, priceUnit, features, description }: UpgradeCardProps) {
  return (
    <div
      style={{
        background: 'linear-gradient(180deg, var(--color-amber-light) 0%, var(--color-bg-primary) 100%)',
        border: '1px solid var(--color-amber)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-6)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      <h3 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
        {title}
      </h3>
      <div style={{ marginTop: 'var(--space-2)' }}>
        <span style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>
          ${price}
        </span>
        <span style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)' }}>
          {' '}{priceUnit}
        </span>
      </div>

      {/* Features */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginTop: 'var(--space-4)' }}>
        {features.map((feature) => (
          <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Check size={16} style={{ color: 'var(--color-green)', flexShrink: 0 }} />
            <span style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)' }}>
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Description */}
      <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-4)', marginBottom: 'var(--space-4)', lineHeight: 'var(--line-height-relaxed)' }}>
        {description}
      </p>

      {/* CTA */}
      <button
        type="button"
        style={{
          width: '100%',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--space-2)',
          background: 'var(--color-amber)',
          color: 'var(--color-text-on-primary)',
          border: 'none',
          borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-base)',
          fontWeight: 'var(--font-weight-bold)',
          cursor: 'pointer',
          transition: `opacity var(--transition-fast)`,
        }}
      >
        <Zap size={16} />
        Upgrade
      </button>
    </div>
  );
}
