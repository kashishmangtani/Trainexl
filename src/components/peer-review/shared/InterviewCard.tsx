'use client';

import Link from 'next/link';
import { Clock, Users, Star, ChevronRight, Calendar, Play } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import type { InterviewSession } from '@/lib/peer-review/types';

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  scheduled: { bg: 'var(--color-primary-light)', color: 'var(--color-primary)', label: 'Scheduled' },
  in_progress: { bg: '#FEF3C7', color: 'var(--color-amber)', label: 'In Progress' },
  completed: { bg: '#D1FAE5', color: 'var(--color-green)', label: 'Completed' },
  cancelled: { bg: '#FEE2E2', color: 'var(--color-red)', label: 'Cancelled' },
};

const TYPE_ICONS: Record<string, string> = {
  behavioral: '🧠', technical: '⚙️', hr: '🤝', sales: '📊', custom: '✏️',
};

export default function InterviewCard({ session }: { session: InterviewSession }) {
  const status = STATUS_STYLES[session.status];
  const href = session.status === 'completed'
    ? `/peer-review/${session.id}/report`
    : session.status === 'in_progress'
    ? `/peer-review/${session.id}`
    : `/peer-review/${session.id}`;

  return (
    <Link href={href} style={{ textDecoration: 'none' }}>
      <div
        style={{
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-5)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
          transition: 'all var(--transition-fast)',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-primary)';
          e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-border)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* Top row: type + status */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span style={{ fontSize: '20px' }}>{TYPE_ICONS[session.type]}</span>
            <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
              {session.type} Interview
            </span>
          </div>
          <span style={{
            padding: '3px 10px', borderRadius: 'var(--radius-full)',
            fontSize: '11px', fontWeight: 'var(--font-weight-semibold)',
            background: status.bg, color: status.color,
          }}>
            {status.label}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-snug)',
          margin: 0,
        }}>
          {session.title}
        </h3>

        {/* Candidate */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <Avatar size={32} initials={session.candidateInitials} color={session.candidateColor} />
          <div>
            <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>
              {session.candidateName}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>Candidate</div>
          </div>
        </div>

        {/* Meta row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            <Clock size={13} /> {session.durationMinutes} min
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
            {session.difficulty}
          </span>
          {session.questionCount && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
              {session.questionCount} questions
            </span>
          )}
        </div>

        {/* Score (if completed) */}
        {session.status === 'completed' && session.compositeScore !== undefined && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border-subtle)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{
                fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)',
                color: session.compositeScore >= 80 ? 'var(--color-green)' : session.compositeScore >= 60 ? 'var(--color-amber)' : 'var(--color-red)',
              }}>
                {session.compositeScore}
              </span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>/100</span>
              <div style={{ display: 'flex', gap: '2px', marginLeft: 'var(--space-2)' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} fill={s <= (session.starRating || 0) ? 'var(--color-amber)' : 'none'} stroke={s <= (session.starRating || 0) ? 'var(--color-amber)' : 'var(--color-border)'} />
                ))}
              </div>
            </div>
            <ChevronRight size={16} style={{ color: 'var(--color-text-tertiary)' }} />
          </div>
        )}

        {/* Action for scheduled/in_progress */}
        {session.status === 'scheduled' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border-subtle)' }}>
            <Calendar size={14} style={{ color: 'var(--color-text-tertiary)' }} />
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
              {new Date(session.scheduledAt!).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        )}
        {session.status === 'in_progress' && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-3)', background: 'var(--color-primary)', color: 'white',
            borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          }}>
            <Play size={14} /> Join Interview
          </div>
        )}
      </div>
    </Link>
  );
}
