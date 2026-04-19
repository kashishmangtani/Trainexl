'use client';

import { useState, useRef } from 'react';
import { Plus, Upload, Link as LinkIcon, Mic, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useDocuments } from '@/lib/documents/context';
import { SOURCE_TYPE_ICONS, ACCEPTED_FILE_TYPES } from '@/lib/documents/constants';
import SourceItem from '../sources/SourceItem';
import type { Source, SourceType } from '@/lib/documents/types';

export default function SourcesPanel() {
  const { state, dispatch } = useDocuments();
  const [showUpload, setShowUpload] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [activeUploadTab, setActiveUploadTab] = useState<'file' | 'url'>('file');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      let type: SourceType = 'text';
      if (ext === 'pdf') type = 'pdf';
      else if (['mp3', 'wav', 'm4a', 'ogg', 'webm'].includes(ext)) type = 'audio';
      else if (['mp4', 'mov', 'avi'].includes(ext)) type = 'video';
      else if (['png', 'jpg', 'jpeg', 'gif', 'svg'].includes(ext)) type = 'image';

      const newSource: Source = {
        id: `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        workspaceId: 'w1',
        name: file.name,
        type,
        status: 'processing',
        fileUrl: URL.createObjectURL(file),
        fileSize: file.size,
        chunkCount: 0,
        createdAt: new Date().toISOString(),
        icon: SOURCE_TYPE_ICONS[type] || '📄',
        progress: 0,
      };
      dispatch({ type: 'ADD_SOURCE', payload: newSource });

      // Simulate processing
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 25 + 10;
        if (progress >= 100) {
          clearInterval(interval);
          dispatch({ type: 'UPDATE_SOURCE_STATUS', payload: { id: newSource.id, status: 'ready', progress: 100 } });
        } else {
          dispatch({ type: 'UPDATE_SOURCE_STATUS', payload: { id: newSource.id, status: 'processing', progress: Math.round(progress) } });
        }
      }, 800);
    });
    setShowUpload(false);
  };

  const handleURLAdd = () => {
    if (!urlInput.trim()) return;
    const newSource: Source = {
      id: `s-${Date.now()}`,
      workspaceId: 'w1',
      name: urlInput.length > 40 ? urlInput.slice(0, 40) + '...' : urlInput,
      type: 'url',
      status: 'processing',
      fileUrl: urlInput,
      fileSize: 0,
      chunkCount: 0,
      createdAt: new Date().toISOString(),
      icon: '🔗',
      progress: 0,
    };
    dispatch({ type: 'ADD_SOURCE', payload: newSource });
    setUrlInput('');
    setShowUpload(false);

    // Simulate
    setTimeout(() => {
      dispatch({ type: 'UPDATE_SOURCE_STATUS', payload: { id: newSource.id, status: 'ready', progress: 100 } });
    }, 2000);
  };

  if (state.leftPanelCollapsed) {
    return (
      <div style={{ width: '48px', borderRight: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'var(--space-4)', background: 'var(--color-bg-primary)' }}>
        <button
          type="button"
          onClick={() => dispatch({ type: 'TOGGLE_PANEL', payload: 'left' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 'var(--space-2)', display: 'flex' }}
          title="Expand Sources"
        >
          <PanelLeftOpen size={18} />
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '280px',
        minWidth: '280px',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-primary)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            Sources
          </span>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', padding: '2px 8px' }}>
            {state.sources.length}
          </span>
        </div>
        <button
          type="button"
          onClick={() => dispatch({ type: 'TOGGLE_PANEL', payload: 'left' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '4px', display: 'flex' }}
        >
          <PanelLeftClose size={16} />
        </button>
      </div>

      {/* Add Sources Button */}
      <div style={{ padding: 'var(--space-3) var(--space-4)' }}>
        <button
          type="button"
          onClick={() => setShowUpload(!showUpload)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-2)',
            padding: 'var(--space-3)',
            background: 'var(--color-primary)',
            color: 'var(--color-text-on-primary)',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            cursor: 'pointer',
            transition: 'background var(--transition-fast)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-primary-dark)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-primary)')}
        >
          <Plus size={16} />
          Add Sources
        </button>
      </div>

      {/* Upload Area (expandable) */}
      {showUpload && (
        <div style={{ padding: '0 var(--space-4) var(--space-3)', animation: 'fadeInDown 200ms ease' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 'var(--space-1)', marginBottom: 'var(--space-3)' }}>
            {[
              { key: 'file' as const, label: 'Upload File', icon: Upload },
              { key: 'url' as const, label: 'Paste URL', icon: LinkIcon },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveUploadTab(tab.key)}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  padding: 'var(--space-2)',
                  fontSize: '12px',
                  fontWeight: activeUploadTab === tab.key ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
                  color: activeUploadTab === tab.key ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  background: activeUploadTab === tab.key ? 'var(--color-primary-light)' : 'transparent',
                  border: '1px solid',
                  borderColor: activeUploadTab === tab.key ? 'var(--color-primary)' : 'var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                }}
              >
                <tab.icon size={13} />
                {tab.label}
              </button>
            ))}
          </div>

          {activeUploadTab === 'file' ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFileSelect(e.dataTransfer.files); }}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: `2px dashed ${dragOver ? 'var(--color-primary)' : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-5) var(--space-3)',
                textAlign: 'center',
                cursor: 'pointer',
                background: dragOver ? 'var(--color-primary-light)' : 'var(--color-bg-secondary)',
                transition: 'all var(--transition-fast)',
              }}
            >
              <Upload size={24} style={{ color: 'var(--color-text-tertiary)', margin: '0 auto var(--space-2)' }} />
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                Drop files here or <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-medium)' }}>browse</span>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>
                PDF, Text, Audio, Video, Images
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={Object.values(ACCEPTED_FILE_TYPES).join(',')}
                style={{ display: 'none' }}
                onChange={(e) => handleFileSelect(e.target.files)}
              />
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <input
                type="url"
                placeholder="Paste URL..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleURLAdd()}
                style={{
                  flex: 1,
                  padding: 'var(--space-2) var(--space-3)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-primary)',
                  outline: 'none',
                  background: 'var(--color-bg-primary)',
                }}
              />
              <button
                type="button"
                onClick={handleURLAdd}
                style={{
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'var(--color-primary)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-sm)',
                  cursor: 'pointer',
                }}
              >
                Add
              </button>
            </div>
          )}
        </div>
      )}

      {/* Source List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-2)' }}>
        {state.sources.map((source) => (
          <SourceItem
            key={source.id}
            source={source}
            onRemove={(id) => dispatch({ type: 'REMOVE_SOURCE', payload: id })}
          />
        ))}
        {state.sources.length === 0 && (
          <div style={{ padding: 'var(--space-8) var(--space-4)', textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
            No sources yet. Add PDFs, URLs, or files to get started.
          </div>
        )}
      </div>
    </div>
  );
}
