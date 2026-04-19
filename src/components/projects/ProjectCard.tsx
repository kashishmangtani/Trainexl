'use client';

import Link from 'next/link';
import { Users, BookOpen, FileText, ClipboardCheck, Headphones, Video, Gamepad2 } from 'lucide-react';

interface ProjectCardProps {
  id: string;
  name: string;
  description: string;
  thumbnailColor: string;
  status: 'Active' | 'Draft' | 'Archived';
  memberCount: number;
  lastUpdated: string;
  progress: number;
  moduleCounts: {
    courses: number;
    docs: number;
    assessments: number;
    mentors: number;
    peerReviews: number;
    simulations: number;
  };
  view?: 'grid' | 'list';
}

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  Active: { bg: 'var(--color-green)', text: 'var(--color-text-on-primary)' },
  Draft: { bg: 'var(--color-amber)', text: 'var(--color-text-on-primary)' },
  Archived: { bg: 'var(--color-text-tertiary)', text: 'var(--color-text-on-primary)' },
};

export default function ProjectCard({ id, name, description, thumbnailColor, status, memberCount, lastUpdated, progress, moduleCounts, view = 'grid' }: ProjectCardProps) {
  const statusStyle = STATUS_COLORS[status];

  if (view === 'list') {
    return (
      <Link href={`/projects/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
          padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
          cursor: 'pointer', transition: 'box-shadow var(--transition-fast)',
        }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-lg)', background: thumbnailColor, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{name}</div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{description}</div>
          </div>
          <span style={{ padding: '2px 8px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', background: statusStyle.bg, color: statusStyle.text }}>{status}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            <Users size={12} /> {memberCount}
          </div>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', minWidth: '80px' }}>{lastUpdated}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/projects/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'box-shadow var(--transition-fast)',
      }}>
        {/* Thumbnail */}
        <div style={{ height: '100px', background: thumbnailColor, position: 'relative' }}>
          <span style={{ position: 'absolute', top: 'var(--space-2)', right: 'var(--space-2)', padding: '2px 8px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', background: statusStyle.bg, color: statusStyle.text }}>
            {status}
          </span>
        </div>

        {/* Content */}
        <div style={{ padding: 'var(--space-4)' }}>
          <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {name}
          </h3>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {description}
          </p>

          {/* Progress bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
            <div style={{ flex: 1, height: '4px', borderRadius: 'var(--radius-full)', background: 'var(--color-bg-tertiary)' }}>
              <div style={{ width: `${progress}%`, height: '100%', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)' }} />
            </div>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', minWidth: '28px' }}>{progress}%</span>
          </div>

          {/* Module counts */}
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
            {moduleCounts.courses > 0 && <ModuleCount icon={BookOpen} count={moduleCounts.courses} label="Courses" />}
            {moduleCounts.docs > 0 && <ModuleCount icon={FileText} count={moduleCounts.docs} label="Docs" />}
            {moduleCounts.assessments > 0 && <ModuleCount icon={ClipboardCheck} count={moduleCounts.assessments} label="Assessments" />}
            {moduleCounts.mentors > 0 && <ModuleCount icon={Headphones} count={moduleCounts.mentors} label="Mentors" />}
            {moduleCounts.peerReviews > 0 && <ModuleCount icon={Video} count={moduleCounts.peerReviews} label="Reviews" />}
            {moduleCounts.simulations > 0 && <ModuleCount icon={Gamepad2} count={moduleCounts.simulations} label="Sims" />}
          </div>

          {/* Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
              <Users size={12} /> {memberCount} members
            </div>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{lastUpdated}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function ModuleCount({ icon: Icon, count, label }: { icon: React.ComponentType<{ size?: number }>; count: number; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }} title={label}>
      <Icon size={11} /> {count}
    </div>
  );
}
