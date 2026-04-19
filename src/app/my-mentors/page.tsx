'use client';

import Link from 'next/link';
import { Plus, Calendar, MessageSquare, Star, Target, Clock, ChevronRight } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import ProgressBar from '@/components/shared/ProgressBar';
import { MOCK_RELATIONSHIPS } from '@/lib/mentors/constants';

export default function MyMentorsPage() {
  const relationships = MOCK_RELATIONSHIPS;

  const formatTime = (iso: string) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  const totalSessions = relationships.reduce((sum, r) => sum + r.totalSessions, 0);
  const totalGoals = relationships.reduce((sum, r) => sum + r.goalsTotal, 0);
  const completedGoals = relationships.reduce((sum, r) => sum + r.goalsCompleted, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            My Mentors
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
            Your active mentorship relationships and progress
          </p>
        </div>
        <Link href="/mentors" style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-3) var(--space-5)',
          background: 'var(--color-primary)', color: 'white',
          borderRadius: 'var(--radius-lg)', textDecoration: 'none',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
        }}>
          <Plus size={16} /> Find New Mentor
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        {[
          { label: 'Active Mentors', value: relationships.length, icon: MessageSquare, color: 'var(--color-primary)' },
          { label: 'Total Sessions', value: totalSessions, icon: Calendar, color: 'var(--color-cyan)' },
          { label: 'Goals Completed', value: `${completedGoals}/${totalGoals}`, icon: Target, color: 'var(--color-green)' },
          { label: 'Hours Mentored', value: `${totalSessions}h`, icon: Clock, color: 'var(--color-amber)' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            }}>
              <Icon size={18} style={{ color: stat.color, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Relationships */}
      <div>
        <h2 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>
          Active Relationships
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {relationships.map((rel) => (
            <div key={rel.id} style={{
              background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)',
              display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: 'var(--space-4)',
              alignItems: 'center',
            }}>
              {/* Avatar */}
              <Avatar size={64} initials={rel.mentor.initials} color={rel.mentor.avatarColor} />

              {/* Info */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>
                    {rel.mentor.name}
                  </h3>
                  <div style={{ display: 'flex', gap: '1px' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill={s <= Math.round(rel.mentor.rating) ? 'var(--color-amber)' : 'none'} stroke={s <= Math.round(rel.mentor.rating) ? 'var(--color-amber)' : 'var(--color-border)'} />
                    ))}
                  </div>
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                  {rel.mentor.title}
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-3)', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                    <strong>{rel.totalSessions}</strong> sessions
                  </span>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                    Goals: <strong>{rel.goalsCompleted}/{rel.goalsTotal}</strong>
                  </span>
                  {rel.upcomingSession && (
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)' }}>
                      Next: {formatDate(rel.upcomingSession.scheduledStart)} at {formatTime(rel.upcomingSession.scheduledStart)}
                    </span>
                  )}
                </div>

                {/* Progress bar */}
                <div style={{ marginTop: 'var(--space-3)', maxWidth: '300px' }}>
                  <ProgressBar value={rel.goalsCompleted} max={rel.goalsTotal} height={6} />
                </div>

                {rel.lastNote && (
                  <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-2) var(--space-3)', background: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-primary)' }}>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', display: 'block' }}>Last note:</span>
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)' }}>"{rel.lastNote}"</span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {rel.upcomingSession ? (
                  <button type="button" style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                    padding: 'var(--space-2) var(--space-4)',
                    background: 'var(--color-primary)', color: 'white',
                    border: 'none', borderRadius: 'var(--radius-lg)',
                    fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
                    cursor: 'pointer', whiteSpace: 'nowrap',
                  }}>
                    <Calendar size={14} /> View Session
                  </button>
                ) : (
                  <Link href={`/mentors/${rel.mentor.id}`} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                    padding: 'var(--space-2) var(--space-4)',
                    background: 'var(--color-primary)', color: 'white',
                    borderRadius: 'var(--radius-lg)', textDecoration: 'none',
                    fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
                    whiteSpace: 'nowrap',
                  }}>
                    <Plus size={14} /> Book Next
                  </Link>
                )}
                <button type="button" style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                  padding: 'var(--space-2) var(--space-4)',
                  background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)',
                  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
                  cursor: 'pointer', whiteSpace: 'nowrap',
                }}>
                  <MessageSquare size={14} /> Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Sessions */}
      <div>
        <h2 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>
          Recent Sessions
        </h2>
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
          {[
            { date: 'Apr 1, 2026', mentor: 'Sarah Chen', initials: 'SC', color: 'var(--color-primary)', topic: 'Portfolio Review', duration: 60 },
            { date: 'Mar 28, 2026', mentor: 'Marcus Lee', initials: 'ML', color: 'var(--color-cyan)', topic: 'System Design Practice', duration: 60 },
            { date: 'Mar 25, 2026', mentor: 'Sarah Chen', initials: 'SC', color: 'var(--color-primary)', topic: 'Interview Prep', duration: 30 },
          ].map((session, i, arr) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: i < arr.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
              cursor: 'pointer',
              transition: 'background var(--transition-fast)',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-bg-secondary)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{
                width: '32px', height: '32px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#D1FAE5', borderRadius: 'var(--radius-md)',
              }}>
                <Calendar size={16} style={{ color: 'var(--color-green)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  {session.topic}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: '2px' }}>
                  <Avatar size={16} initials={session.initials} color={session.color} />
                  <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{session.mentor} · {session.duration} min</span>
                </div>
              </div>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{session.date}</span>
              <span style={{
                padding: '2px 10px', background: '#D1FAE5', color: 'var(--color-green)',
                borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 'var(--font-weight-semibold)',
              }}>Completed</span>
              <ChevronRight size={14} style={{ color: 'var(--color-text-tertiary)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
