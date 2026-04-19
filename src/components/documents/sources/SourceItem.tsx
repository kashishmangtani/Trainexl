'use client';

import { X, Eye, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { SOURCE_TYPE_COLORS } from '@/lib/documents/constants';
import type { Source } from '@/lib/documents/types';

interface SourceItemProps {
  source: Source;
  onRemove: (id: string) => void;
}

export default function SourceItem({ source, onRemove }: SourceItemProps) {
  const statusIcon = {
    uploading: <Loader2 size={14} style={{ color: 'var(--color-amber)', animation: 'spin 1s linear infinite' }} />,
    processing: <Loader2 size={14} style={{ color: 'var(--color-primary)', animation: 'spin 1s linear infinite' }} />,
    ready: <CheckCircle2 size={14} style={{ color: 'var(--color-green)' }} />,
    error: <AlertCircle size={14} style={{ color: 'var(--color-red)' }} />,
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-3)',
        borderRadius: 'var(--radius-lg)',
        cursor: 'pointer',
        transition: 'background var(--transition-fast)',
        position: 'relative',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-bg-secondary)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      {/* Icon */}
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-tertiary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          flexShrink: 0,
        }}
      >
        {source.icon}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--color-text-primary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {source.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: '2px' }}>
          {statusIcon[source.status]}
          <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
            {source.status === 'processing' && source.progress
              ? `Processing ${source.progress}%`
              : source.status === 'ready'
              ? formatSize(source.fileSize)
              : source.status.charAt(0).toUpperCase() + source.status.slice(1)}
          </span>
        </div>
        {/* Progress bar for processing */}
        {source.status === 'processing' && source.progress !== undefined && (
          <div style={{ marginTop: '4px', height: '3px', borderRadius: '2px', background: 'var(--color-border)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${source.progress}%`, background: 'var(--color-primary)', borderRadius: '2px', transition: 'width 0.3s ease' }} />
          </div>
        )}
      </div>

      {/* Remove button */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onRemove(source.id); }}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--color-text-tertiary)',
          padding: '4px',
          display: 'flex',
          borderRadius: 'var(--radius-sm)',
          opacity: 0.5,
          transition: 'opacity var(--transition-fast)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.5')}
      >
        <X size={14} />
      </button>
    </div>
  );
}
