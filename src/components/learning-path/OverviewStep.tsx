'use client';

import { useState, useRef } from 'react';
import { ImageIcon, Layers, Clock, User, Globe } from 'lucide-react';
import { learningPathData } from '@/lib/mock-data';
import ThumbnailUploadPopover from './ThumbnailUploadPopover';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Layers, Clock, User, Globe,
};

interface Field {
  icon: string;
  label: string;
  value: string;
}

interface OverviewStepProps {
  thumbnailColor: string;
  fields: Field[];
}

export default function OverviewStep({ thumbnailColor, fields }: OverviewStepProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [thumbnailBg, setThumbnailBg] = useState(thumbnailColor);
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>(
    Object.fromEntries(fields.map((f) => [f.label, f.value]))
  );
  const thumbnailBtnRef = useRef<HTMLButtonElement>(null);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const handleThumbnailClick = () => {
    if (thumbnailBtnRef.current) {
      setAnchorRect(thumbnailBtnRef.current.getBoundingClientRect());
    }
    setPopoverOpen(!popoverOpen);
  };

  const handleFieldChange = (label: string, value: string) => {
    setFieldValues((prev) => ({ ...prev, [label]: value }));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: 'var(--space-8) var(--space-6)' }}>
      {/* Thumbnail */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '180px',
          background: thumbnailBg,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 'var(--radius-xl)',
          marginBottom: 'var(--space-6)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-end',
          padding: 'var(--space-3)',
        }}
      >
        {/* Learning path icon */}
        <div style={{ position: 'absolute', bottom: '-20px', left: 'var(--space-4)' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: 'var(--radius-xl)',
            background: 'var(--color-magenta)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--color-text-on-primary)', boxShadow: 'var(--shadow-md)',
          }}>
            <Layers size={24} />
          </div>
        </div>
        <button
          ref={thumbnailBtnRef}
          type="button"
          onClick={handleThumbnailClick}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            background: 'rgba(255,255,255,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', cursor: 'pointer',
          }}
        >
          <ImageIcon size={12} /> Update thumbnail
        </button>

        <ThumbnailUploadPopover
          open={popoverOpen}
          onClose={() => setPopoverOpen(false)}
          onSelectThumbnail={(bg) => setThumbnailBg(bg)}
          gallery={learningPathData.thumbnailGallery}
          anchorRect={anchorRect}
        />
      </div>

      {/* Title */}
      <h2 style={{
        fontSize: 'var(--font-size-xl)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-text-primary)',
        margin: 'var(--space-8) 0 var(--space-6)',
      }}>
        What is this learning path?
      </h2>

      {/* Metadata fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {fields.map((field) => {
          const Icon = ICON_MAP[field.icon];
          return (
            <div
              key={field.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-3) 0',
                borderBottom: '1px solid var(--color-border-subtle)',
              }}
            >
              {Icon && <Icon size={16} style={{ color: 'var(--color-text-tertiary)' }} />}
              <span style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)', minWidth: '140px' }}>
                {field.label}
              </span>
              <input
                type="text"
                value={fieldValues[field.label] === 'Empty' ? '' : fieldValues[field.label]}
                onChange={(e) => handleFieldChange(field.label, e.target.value)}
                placeholder="Empty"
                style={{
                  flex: 1,
                  fontSize: 'var(--font-size-base)',
                  color: 'var(--color-text-primary)',
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  padding: 0,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Description */}
      <div style={{ marginTop: 'var(--space-6)' }}>
        <div style={{ position: 'relative' }}>
          <textarea
            placeholder="Type description here ..."
            value={description}
            onChange={(e) => {
              if (e.target.value.length <= 400) setDescription(e.target.value);
            }}
            style={{
              width: '100%',
              height: '80px',
              padding: 'var(--space-3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-base)',
              color: 'var(--color-text-primary)',
              resize: 'vertical',
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
          <span style={{ position: 'absolute', bottom: 'var(--space-2)', right: 'var(--space-3)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            {description.length}/400
          </span>
        </div>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-2)' }}>
          Let your learner know a little about the learning path
        </p>
      </div>
    </div>
  );
}
