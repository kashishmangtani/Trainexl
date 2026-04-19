import Avatar from '@/components/shared/Avatar';

interface CourseHeroSectionProps {
  title: string;
  status: string;
  statusColor: string;
  author: string;
  createdDate: string;
  editedDate: string;
  thumbnailColor: string;
  description: string;
}

export default function CourseHeroSection({
  title, status, statusColor, author, createdDate, editedDate, thumbnailColor, description,
}: CourseHeroSectionProps) {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
      {/* Thumbnail */}
      <div
        style={{
          width: '200px',
          height: '140px',
          borderRadius: 'var(--radius-xl)',
          background: thumbnailColor,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-lg)', background: 'rgba(255,255,255,0.4)' }} />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Status badge */}
        <span
          style={{
            display: 'inline-block',
            padding: '4px 10px',
            background: statusColor,
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-on-primary)',
            marginBottom: 'var(--space-2)',
          }}
        >
          {status}
        </span>

        {/* Title */}
        <h1 style={{
          fontSize: 'var(--font-size-xl)',
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-text-primary)',
          margin: '0 0 var(--space-2)',
          lineHeight: 'var(--line-height-snug)',
        }}>
          {title}
        </h1>

        {/* Author + dates */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Avatar size={24} initials={author.split(' ').map(n => n[0]).join('')} color="var(--color-primary)" />
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)' }}>
              {author}
            </span>
          </div>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            Created {createdDate}
          </span>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            Edited {editedDate}
          </span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: 'var(--font-size-sm)',
          color: 'var(--color-text-secondary)',
          lineHeight: 'var(--line-height-relaxed)',
          margin: 0,
        }}>
          {description}
        </p>
      </div>
    </div>
  );
}
