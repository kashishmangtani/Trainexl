import { ImageIcon, Move } from 'lucide-react';

interface EditorThumbnailProps {
  color: string;
}

export default function EditorThumbnail({ color }: EditorThumbnailProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '200px',
        background: color,
        borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Decorative shapes */}
      <div style={{ position: 'absolute', top: '30px', left: '40%', width: '120px', height: '80px', borderRadius: 'var(--radius-xl)', background: 'rgba(255,255,255,0.3)' }} />
      <div style={{ position: 'absolute', top: '60px', left: '25%', width: '60px', height: '60px', borderRadius: 'var(--radius-full)', background: 'rgba(100,102,233,0.2)' }} />
      <div style={{ position: 'absolute', bottom: '20px', right: '30%', width: '80px', height: '50px', borderRadius: 'var(--radius-lg)', background: 'rgba(243,179,62,0.3)' }} />

      {/* Overlay buttons */}
      <div style={{ position: 'absolute', bottom: 'var(--space-3)', right: 'var(--space-3)', display: 'flex', gap: 'var(--space-2)' }}>
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-2) var(--space-3)',
          background: 'rgba(255,255,255,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          <ImageIcon size={12} /> Update Thumbnail
        </button>
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-2) var(--space-3)',
          background: 'rgba(255,255,255,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          <Move size={12} /> Reposition
        </button>
      </div>
    </div>
  );
}
