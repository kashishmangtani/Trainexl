'use client';

import { useState, useEffect, useRef } from 'react';
import { Upload, Search, Image as ImageIcon } from 'lucide-react';

interface ThumbnailGalleryItem {
  id: string;
  color: string;
}

interface ThumbnailUploadPopoverProps {
  open: boolean;
  onClose: () => void;
  onSelectThumbnail: (bg: string) => void;
  gallery: ThumbnailGalleryItem[];
  anchorRect: DOMRect | null;
}

export default function ThumbnailUploadPopover({ open, onClose, onSelectThumbnail, gallery, anchorRect }: ThumbnailUploadPopoverProps) {
  const [activeTab, setActiveTab] = useState<'gallery' | 'upload' | 'unsplash'>('gallery');
  const [unsplashSearch, setUnsplashSearch] = useState('');
  const popoverRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, onClose]);

  if (!open || !anchorRect) return null;

  const tabs: { key: 'gallery' | 'upload' | 'unsplash'; label: string }[] = [
    { key: 'gallery', label: 'Gallery' },
    { key: 'upload', label: 'Upload' },
    { key: 'unsplash', label: 'Unsplash' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onSelectThumbnail(`url(${url})`);
      onClose();
    }
  };

  return (
    <div
      ref={popoverRef}
      style={{
        position: 'fixed',
        top: anchorRect.bottom + 8,
        left: Math.max(8, anchorRect.left - 100),
        width: '360px',
        background: 'var(--color-bg-primary)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-xl)',
        border: '1px solid var(--color-border)',
        padding: 'var(--space-4)',
        zIndex: 200,
      }}
    >
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', borderBottom: '1px solid var(--color-border)', marginBottom: 'var(--space-4)' }}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            style={{
              background: 'none',
              border: 'none',
              padding: 'var(--space-2) 0',
              fontSize: 'var(--font-size-sm)',
              fontWeight: 'var(--font-weight-medium)',
              color: activeTab === tab.key ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              borderBottom: activeTab === tab.key ? '2px solid var(--color-primary)' : '2px solid transparent',
              cursor: 'pointer',
              marginBottom: '-1px',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Gallery tab */}
      {activeTab === 'gallery' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)' }}>
          {gallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { onSelectThumbnail(item.color); onClose(); }}
              style={{
                width: '100%',
                height: '60px',
                borderRadius: 'var(--radius-lg)',
                background: item.color,
                border: '1px solid var(--color-border-subtle)',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
      )}

      {/* Upload tab */}
      {activeTab === 'upload' && (
        <div
          style={{
            border: '2px dashed var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-6)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--space-3)',
          }}
        >
          <Upload size={32} style={{ color: 'var(--color-text-tertiary)' }} />
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, textAlign: 'center' }}>
            Drag and drop image cover here
          </p>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 0 }}>
            Max 5MB, JPG/PNG
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-4)',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)',
              fontWeight: 'var(--font-weight-medium)',
              color: 'var(--color-text-primary)',
              cursor: 'pointer',
            }}
          >
            Upload Cover <ImageIcon size={14} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </div>
      )}

      {/* Unsplash tab */}
      {activeTab === 'unsplash' && (
        <div>
          <div style={{ position: 'relative', marginBottom: 'var(--space-3)' }}>
            <Search size={16} style={{ position: 'absolute', left: 'var(--space-3)', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-tertiary)' }} />
            <input
              type="text"
              placeholder="Search Unsplash..."
              value={unsplashSearch}
              onChange={(e) => setUnsplashSearch(e.target.value)}
              style={{
                width: '100%',
                height: '40px',
                paddingLeft: '36px',
                paddingRight: 'var(--space-3)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-primary)',
                background: 'var(--color-bg-primary)',
                outline: 'none',
              }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)' }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                style={{
                  width: '100%',
                  height: '70px',
                  borderRadius: 'var(--radius-lg)',
                  background: `hsl(${i * 50}, 40%, 80%)`,
                  border: '1px solid var(--color-border-subtle)',
                }}
              />
            ))}
          </div>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 'var(--space-2) 0 0', textAlign: 'center' }}>
            Search Unsplash for images
          </p>
        </div>
      )}
    </div>
  );
}
