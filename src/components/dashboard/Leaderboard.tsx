import { ExternalLink, Gem } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import Link from 'next/link';

interface LeaderboardEntry {
  rank: number;
  name: string;
  subtitle: string;
  points: number;
  initials: string;
  color: string;
}

interface LeaderboardProps {
  title: string;
  entries: LeaderboardEntry[];
}

export default function Leaderboard({ title, entries }: LeaderboardProps) {
  return (
    <div
      style={{
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-5)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          {title}
        </span>
        <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 'var(--space-1)', display: 'flex' }}>
          <ExternalLink size={16} />
        </button>
      </div>

      {/* Entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {entries.map((entry) => (
          <div
            key={entry.rank}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
            }}
          >
            <span
              style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-text-secondary)',
                minWidth: '24px',
              }}
            >
              #{entry.rank}
            </span>
            <Avatar size={40} initials={entry.initials} color={entry.color} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {entry.name}
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                {entry.subtitle}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', flexShrink: 0 }}>
              <Gem size={14} style={{ color: 'var(--color-red)' }} fill="var(--color-red)" fillOpacity={0.15} />
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {entry.points}<span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', fontWeight: 'var(--font-weight-regular)' }}>pts</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <Link
        href="#"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-1)',
          fontSize: 'var(--font-size-sm)',
          color: 'var(--color-primary)',
          marginTop: 'var(--space-4)',
          textDecoration: 'none',
        }}
      >
        View all <ExternalLink size={12} />
      </Link>
    </div>
  );
}
