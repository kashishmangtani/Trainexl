'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import HelpWidget from './HelpWidget';

// Routes that don't show the admin sidebar
const STANDALONE_ROUTES = ['/onboarding'];
const LEARNER_ROUTES = ['/learner'];

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const isStandalone = STANDALONE_ROUTES.some((r) => pathname.startsWith(r));
  const isLearner = LEARNER_ROUTES.some((r) => pathname.startsWith(r));

  // Onboarding: no sidebar, no help widget
  if (isStandalone) {
    return <>{children}</>;
  }

  // Learner portal: top nav instead of sidebar
  if (isLearner) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--color-bg-secondary)' }}>
        <LearnerTopNav />
        <main
          style={{
            padding: `var(--space-6) var(--grid-margin)`,
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {children}
        </main>
        <HelpWidget />
      </div>
    );
  }

  // Admin portal: sidebar + main content
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((prev) => !prev)}
      />
      <main
        style={{
          flex: 1,
          marginLeft: sidebarCollapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
          background: 'var(--color-bg-secondary)',
          minHeight: '100vh',
          padding: `var(--space-10) var(--grid-margin)`,
          transition: `margin-left var(--transition-default)`,
        }}
      >
        {children}
      </main>
      <HelpWidget />
    </div>
  );
}

function LearnerTopNav() {
  return (
    <header
      style={{
        height: '60px',
        background: 'var(--color-bg-primary)',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 var(--grid-margin)',
        gap: 'var(--space-6)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      {/* Logo */}
      <a href="/learner" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', textDecoration: 'none' }}>
        <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-on-primary)', fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-lg)' }}>
          t
        </div>
        <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          trenning
        </span>
      </a>

      {/* Nav links */}
      <nav style={{ display: 'flex', gap: 'var(--space-6)', marginLeft: 'var(--space-8)' }}>
        <a href="/learner" style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
          Home
        </a>
        <a href="/learner" style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-regular)', color: 'var(--color-text-secondary)', textDecoration: 'none' }}>
          My Learning
        </a>
        <a href="/learner" style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-regular)', color: 'var(--color-text-secondary)', textDecoration: 'none' }}>
          Community
        </a>
      </nav>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Search + Notifications */}
      <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex', padding: 'var(--space-2)' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      </button>
      <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex', padding: 'var(--space-2)', position: 'relative' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        <div style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', borderRadius: 'var(--radius-full)', background: 'var(--color-red)', border: '2px solid var(--color-bg-primary)' }} />
      </button>

      {/* User avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-on-primary)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)' }}>
          AD
        </div>
      </div>
    </header>
  );
}
