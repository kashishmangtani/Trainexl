import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href: string | null;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
      {items.map((item, i) => (
        <span key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          {i > 0 && <ChevronRight size={14} style={{ color: 'var(--color-text-tertiary)' }} />}
          {item.href ? (
            <Link
              href={item.href}
              style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-secondary)',
                textDecoration: 'none',
              }}
            >
              {item.label}
            </Link>
          ) : (
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)' }}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
