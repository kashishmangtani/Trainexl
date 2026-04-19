'use client';

import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface SidebarSection {
  recents: string[];
  shared: string[];
  favorites: { name: string; color: string }[];
  projects: { name: string; initials: string; color: string; count: number }[];
}

interface ContentSidebarProps {
  sections: SidebarSection;
}

export default function ContentSidebar({ sections }: ContentSidebarProps) {
  const [favOpen, setFavOpen] = useState(true);
  const [projOpen, setProjOpen] = useState(true);

  return (
    <div
      style={{
        width: '220px',
        minWidth: '220px',
        height: '100%',
        borderRight: '1px solid var(--color-border)',
        background: 'var(--color-bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        fontSize: 'var(--font-size-base)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4) var(--space-4) var(--space-3)' }}>
        <span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>Learning Content</span>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', display: 'flex', padding: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>
        </button>
      </div>

      {/* Nav sections */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-2)' }}>
        {/* Static items */}
        {['Recents', 'Shared Content', 'Archived', 'Templates'].map((item) => (
          <div
            key={item}
            style={{
              padding: 'var(--space-2) var(--space-3)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              fontSize: 'var(--font-size-sm)',
            }}
          >
            {item}
          </div>
        ))}

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--color-border-subtle)', margin: 'var(--space-3) var(--space-2)' }} />

        {/* Favorites */}
        <button
          type="button"
          onClick={() => setFavOpen(!favOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            width: '100%',
            padding: 'var(--space-2) var(--space-3)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {favOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          Favorites
          <span style={{ background: 'var(--color-bg-tertiary)', borderRadius: '10px', padding: '1px 6px', fontSize: '10px', color: 'var(--color-text-secondary)', marginLeft: 'var(--space-1)', textTransform: 'none', letterSpacing: 'normal' }}>
            3
          </span>
        </button>
        {favOpen && sections.favorites.map((fav) => (
          <div
            key={fav.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-3) var(--space-2) var(--space-5)',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: 'var(--radius-full)', background: fav.color, flexShrink: 0 }} />
            {fav.name}
          </div>
        ))}

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--color-border-subtle)', margin: 'var(--space-3) var(--space-2)' }} />

        {/* Projects */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 'var(--space-3)' }}>
          <button
            type="button"
            onClick={() => setProjOpen(!projOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-tertiary)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {projOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            Projects
            <span style={{ background: 'var(--color-bg-tertiary)', borderRadius: '10px', padding: '1px 6px', fontSize: '10px', color: 'var(--color-text-secondary)', marginLeft: 'var(--space-1)', textTransform: 'none', letterSpacing: 'normal' }}>
              2
            </span>
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', display: 'flex', padding: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          </button>
        </div>
        {projOpen && sections.projects.map((proj) => {
          const isActive = proj.name === 'Fikri Studio' || proj.name === 'Fikri studio';
          return (
            <div
              key={proj.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-3) var(--space-2) var(--space-5)',
                margin: '0 var(--space-1) 0 0',
                borderRadius: isActive ? '0 var(--radius-md) var(--radius-md) 0' : '0',
                background: isActive ? 'var(--color-bg-tertiary)' : 'transparent',
                fontSize: 'var(--font-size-sm)',
                fontWeight: isActive ? 'var(--font-weight-medium)' : 'var(--font-weight-regular)',
                color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                cursor: 'pointer',
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: 'var(--radius-full)', background: proj.color, flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{proj.name}</span>
            </div>
          );
        })}
      </div>

      {/* AI Promo Card */}
      <div
        style={{
          margin: 'var(--space-3)',
          padding: 'var(--space-4)',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-xl)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
          <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            Get Trenning AI
          </span>
        </div>
        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3)', lineHeight: 'var(--line-height-relaxed)' }}>
          Use AI in every action on Trenning webapp.
        </p>
        <button
          type="button"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            fontSize: 'var(--font-size-xs)',
            color: 'var(--color-primary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            fontWeight: 'var(--font-weight-medium)',
          }}
        >
          Try it now <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
        </button>
      </div>
    </div>
  );
}
