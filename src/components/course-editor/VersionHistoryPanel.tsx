'use client';

import { useState } from 'react';
import { X, Zap } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';

interface VersionEntry {
  author: string;
  initials: string;
  color: string;
  action: string;
  title: string;
  time: string;
  description: string | null;
}

interface VersionHistoryPanelProps {
  entries: VersionEntry[];
  historyVersions: number;
  onClose: () => void;
  onRestore: () => void;
}

export default function VersionHistoryPanel({ entries, historyVersions, onClose, onRestore }: VersionHistoryPanelProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'update'>('preview');

  return (
    <div
      style={{
        width: '320px',
        minWidth: '320px',
        height: '100%',
        borderLeft: '1px solid var(--color-border)',
        background: 'var(--color-bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header with tabs */}
      <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--color-border)', flexShrink: 0 }}>
        {(['preview', 'update'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              height: '42px',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
              fontSize: 'var(--font-size-sm)',
              fontWeight: 'var(--font-weight-medium)',
              color: activeTab === tab ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              cursor: 'pointer',
              textTransform: 'capitalize',
            }}
          >
            {tab === 'preview' ? 'Preview' : 'Update'}
          </button>
        ))}
        <button type="button" onClick={onClose} style={{ padding: 'var(--space-2)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)' }}>
          <X size={16} />
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-4)' }}>
        {activeTab === 'preview' && (
          <div>
            <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-3)' }}>
              Today
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {entries.map((entry, i) => (
                <div key={i} style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <Avatar size={32} initials={entry.initials} color={entry.color} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                        {entry.author}
                      </span>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                        {entry.action}
                      </span>
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                        {entry.title}
                      </span>
                    </div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-1)' }}>
                      {entry.time}
                    </div>
                    {entry.description && (
                      <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: 'var(--space-2) 0 0', lineHeight: 'var(--line-height-relaxed)' }}>
                        {entry.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'update' && (
          <div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
              History: {historyVersions} version
            </div>

            {entries.slice(0, historyVersions).map((entry, i) => (
              <div
                key={i}
                style={{
                  padding: 'var(--space-3)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  marginBottom: 'var(--space-3)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                  <Avatar size={24} initials={entry.initials} color={entry.color} />
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                    {entry.author}
                  </span>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginLeft: 'auto' }}>
                    {entry.time}
                  </span>
                </div>
                {entry.description && (
                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 'var(--line-height-relaxed)' }}>
                    {entry.description}
                  </p>
                )}
              </div>
            ))}

            {/* Restore button */}
            <button
              type="button"
              onClick={onRestore}
              style={{
                width: '100%',
                padding: 'var(--space-3)',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                marginBottom: 'var(--space-4)',
              }}
            >
              Restore selected version
            </button>

            {/* Upgrade CTA */}
            <div style={{
              padding: 'var(--space-4)',
              background: 'var(--color-amber-light)',
              border: '1px solid var(--color-amber)',
              borderRadius: 'var(--radius-xl)',
              textAlign: 'center',
            }}>
              <Zap size={16} style={{ color: 'var(--color-amber)', marginBottom: 'var(--space-2)' }} />
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
                Upgrade to Full History
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                Access complete version history
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
