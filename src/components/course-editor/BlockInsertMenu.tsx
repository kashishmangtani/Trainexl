import {
  Image, Video, File, Pen, HardDrive, FileText, Code,
  Heading1, Heading2, Heading3, Heading4, Heading5,
  List, ListOrdered, Quote,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Image, Video, File, Figma: Pen as React.ComponentType<{ size?: number }>, HardDrive, FileText, Code,
  Heading1, Heading2, Heading3, Heading4, Heading5,
  List, ListOrdered, Quote,
};

interface BlockType {
  icon: string;
  label: string;
}

interface BlockInsertMenuProps {
  media: BlockType[];
  text: BlockType[];
  onClose: () => void;
}

export default function BlockInsertMenu({ media, text, onClose }: BlockInsertMenuProps) {
  const renderList = (items: BlockType[]) => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {items.map((item) => {
        const Icon = ICON_MAP[item.icon];
        return (
          <button
            key={item.label}
            type="button"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-3)',
              background: 'transparent',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-primary)',
              textAlign: 'left',
              width: '100%',
            }}
          >
            {Icon && <Icon size={16} style={{ color: 'var(--color-text-tertiary)' }} />}
            {item.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 99 }} />
      <div
        style={{
          position: 'absolute',
          left: '-8px',
          top: '100%',
          marginTop: 'var(--space-1)',
          display: 'flex',
          gap: 'var(--space-2)',
          zIndex: 100,
        }}
      >
        {/* Media blocks */}
        <div style={{
          width: '200px',
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)',
          padding: 'var(--space-2)',
        }}>
          {renderList(media)}
        </div>

        {/* Text blocks */}
        <div style={{
          width: '180px',
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)',
          padding: 'var(--space-2)',
        }}>
          {renderList(text)}
        </div>
      </div>
    </>
  );
}
