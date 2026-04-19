'use client';

import { useState, useRef } from 'react';
import { X, Search, Globe, Sparkles, ChevronDown, Upload, Link2, Cloud, ClipboardPaste, ArrowRight } from 'lucide-react';

interface NewDocumentPopupProps {
  open: boolean;
  onClose: () => void;
}

export default function NewDocumentPopup({ open, onClose }: NewDocumentPopupProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<'Web' | 'Academic' | 'News'>('Web');
  const [researchMode, setResearchMode] = useState<'Fast Research' | 'Deep Research'>('Fast Research');
  const [searchModeOpen, setSearchModeOpen] = useState(false);
  const [researchModeOpen, setResearchModeOpen] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return;
    onClose();
  };

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    onClose();
  };

  const handleSourceClick = () => {
    onClose();
  };

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-6)',
        animation: 'fadeIn 200ms ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '720px',
          maxWidth: '100%',
          maxHeight: '90vh',
          background: 'linear-gradient(180deg, #F8F9FF 0%, #F0FDF4 100%)',
          borderRadius: 'var(--radius-2xl)',
          padding: 'var(--space-8)',
          position: 'relative',
          boxShadow: 'var(--shadow-xl)',
          overflow: 'auto',
          animation: 'fadeInScale 250ms ease',
        }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 'var(--space-4)',
            right: 'var(--space-4)',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            borderRadius: 'var(--radius-full)',
            color: 'var(--color-text-secondary)',
            transition: 'background var(--transition-fast)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
        >
          <X size={20} />
        </button>

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <h2 style={{
            fontSize: '28px',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-text-primary)',
            margin: 0,
            lineHeight: 1.3,
          }}>
            Create Audio and Video Overviews from
          </h2>
          <h2 style={{
            fontSize: '28px',
            fontWeight: 'var(--font-weight-bold)',
            margin: 0,
            lineHeight: 1.3,
            background: 'linear-gradient(90deg, #6466E9 0%, #57A9DC 50%, #64D990 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            your documents
          </h2>
        </div>

        {/* Search Box */}
        <div style={{
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-primary)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-4)',
          marginBottom: 'var(--space-5)',
          boxShadow: '0 0 0 4px rgba(100, 102, 233, 0.08)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
            <Search size={20} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search the web for new sources"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
              autoFocus
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: 'var(--font-size-base)',
                color: 'var(--color-text-primary)',
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={() => setSearchModeOpen(!searchModeOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-full)',
                    cursor: 'pointer',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 'var(--font-weight-semibold)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <Globe size={14} /> {searchMode} <ChevronDown size={12} />
                </button>
                {searchModeOpen && (
                  <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                    padding: '4px',
                    zIndex: 10,
                    minWidth: '120px',
                  }}>
                    {(['Web', 'Academic', 'News'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => { setSearchMode(mode); setSearchModeOpen(false); }}
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          background: searchMode === mode ? 'var(--color-bg-secondary)' : 'none',
                          border: 'none',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontSize: 'var(--font-size-sm)',
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={() => setResearchModeOpen(!researchModeOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-full)',
                    cursor: 'pointer',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 'var(--font-weight-semibold)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <Sparkles size={14} style={{ color: 'var(--color-primary)' }} /> {researchMode} <ChevronDown size={12} />
                </button>
                {researchModeOpen && (
                  <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                    padding: '4px',
                    zIndex: 10,
                    minWidth: '160px',
                  }}>
                    {(['Fast Research', 'Deep Research'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => { setResearchMode(mode); setResearchModeOpen(false); }}
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          background: researchMode === mode ? 'var(--color-bg-secondary)' : 'none',
                          border: 'none',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontSize: 'var(--font-size-sm)',
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSearchSubmit}
              aria-label="Submit search"
              style={{
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: searchQuery.trim() ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                color: searchQuery.trim() ? 'white' : 'var(--color-text-tertiary)',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                cursor: searchQuery.trim() ? 'pointer' : 'default',
                transition: 'all var(--transition-fast)',
              }}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Drop Zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFileSelect(e.dataTransfer.files); }}
          onClick={() => fileInputRef.current?.click()}
          style={{
            background: dragOver ? 'var(--color-primary-light)' : 'var(--color-bg-secondary)',
            border: `2px dashed ${dragOver ? 'var(--color-primary)' : 'var(--color-border)'}`,
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-8) var(--space-6)',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all var(--transition-fast)',
            marginBottom: 'var(--space-4)',
          }}
        >
          <div style={{
            fontSize: '20px',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-2)',
          }}>
            or drop your files
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            pdf, images, docs, audio, <span style={{ textDecoration: 'underline' }}>and more</span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.txt,.md,.doc,.docx,.png,.jpg,.jpeg,.mp3,.wav,.mp4"
            style={{ display: 'none' }}
            onChange={(e) => handleFileSelect(e.target.files)}
          />
        </div>

        {/* Source Buttons */}
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { label: 'Upload files', icon: Upload, action: () => fileInputRef.current?.click() },
            { label: 'Websites', icon: Link2, action: handleSourceClick },
            { label: 'Drive', icon: Cloud, action: handleSourceClick },
            { label: 'Copied text', icon: ClipboardPaste, action: handleSourceClick },
          ].map((source) => {
            const Icon = source.icon;
            return (
              <button
                key={source.label}
                type="button"
                onClick={source.action}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: '10px 18px',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  color: 'var(--color-text-primary)',
                  transition: 'all var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                  e.currentTarget.style.background = 'var(--color-primary-light)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                  e.currentTarget.style.background = 'var(--color-bg-primary)';
                }}
              >
                <Icon size={14} /> {source.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
