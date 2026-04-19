interface AvatarProps {
  size?: number;
  src?: string;
  initials: string;
  color?: string;
}

export default function Avatar({ size = 40, src, initials, color = 'var(--color-primary)' }: AvatarProps) {
  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: 'var(--radius-full)',
        background: src ? 'transparent' : color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-text-on-primary)',
        fontSize: size <= 28 ? 'var(--font-size-xs)' : 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-semibold)',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      {src ? (
        <img src={src} alt={initials} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initials
      )}
    </div>
  );
}
