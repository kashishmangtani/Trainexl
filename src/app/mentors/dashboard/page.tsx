'use client';

import Link from 'next/link';
import { Users, Calendar, DollarSign, Star, Video, Clock, Check, X, ChevronRight, TrendingUp } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import { MOCK_SESSIONS, MOCK_MENTORS } from '@/lib/mentors/constants';

export default function MentorDashboardPage() {
  const mentor = MOCK_MENTORS[0]; // Acting as mentor m1
  const todaysSessions = MOCK_SESSIONS.filter((s) => s.status === 'confirmed').slice(0, 2);
  const pendingRequests = MOCK_SESSIONS.filter((s) => s.status === 'requested');

  const formatTime = (iso: string) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            Good morning, {mentor.name.split(' ')[0]} 👋
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
            You have {todaysSessions.length} sessions today and {pendingRequests.length} pending request{pendingRequests.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link href="/mentors" style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-3) var(--space-4)',
          background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
          textDecoration: 'none',
        }}>
          Switch to Mentee View
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        {[
          { label: 'Active Mentees', value: 12, icon: Users, color: 'var(--color-primary)' },
          { label: 'Sessions This Week', value: 8, icon: Calendar, color: 'var(--color-cyan)' },
          { label: 'Earnings This Month', value: '$1,250', icon: DollarSign, color: 'var(--color-green)' },
          { label: 'Average Rating', value: mentor.rating, icon: Star, color: 'var(--color-amber)' },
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

      {/* 2-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)', alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Today's Sessions */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>Today's Sessions</h3>
              <Link href="#" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', textDecoration: 'none' }}>View all →</Link>
            </div>
            {todaysSessions.length === 0 ? (
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', textAlign: 'center', padding: 'var(--space-4)' }}>
                No sessions scheduled for today
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {todaysSessions.map((session) => (
                  <div key={session.id} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                    padding: 'var(--space-3)',
                    background: 'var(--color-bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                  }}>
                    <Avatar size={44} initials={session.menteeInitials} color={session.menteeColor} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                        {session.menteeName}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                        {session.topic} · {session.durationMinutes} min
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                        {formatTime(session.scheduledStart)}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>Today</div>
                    </div>
                    <button type="button" style={{
                      display: 'flex', alignItems: 'center', gap: '4px',
                      padding: '6px 12px',
                      background: 'var(--color-primary)', color: 'white',
                      border: 'none', borderRadius: 'var(--radius-lg)',
                      fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
                      cursor: 'pointer',
                    }}>
                      <Video size={12} /> Join
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Requests */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)' }}>
              Pending Requests <span style={{ color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-regular)', fontSize: 'var(--font-size-sm)' }}>· {pendingRequests.length}</span>
            </h3>
            {pendingRequests.length === 0 ? (
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', textAlign: 'center', padding: 'var(--space-4)' }}>
                No pending requests
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {pendingRequests.map((session) => (
                  <div key={session.id} style={{
                    padding: 'var(--space-4)',
                    background: 'var(--color-bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                      <Avatar size={40} initials={session.menteeInitials} color={session.menteeColor} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                          {session.menteeName}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                          Wants {session.durationMinutes} min · {formatDate(session.scheduledStart)}
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                      <strong>Topic:</strong> {session.topic}
                    </div>
                    {session.menteeContext && (
                      <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3)', lineHeight: 1.5, fontStyle: 'italic' }}>
                        "{session.menteeContext}"
                      </p>
                    )}
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                      <button type="button" style={{
                        flex: 1, padding: 'var(--space-2) var(--space-3)',
                        background: 'var(--color-primary)', color: 'white',
                        border: 'none', borderRadius: 'var(--radius-lg)',
                        fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                      }}>
                        <Check size={12} /> Accept
                      </button>
                      <button type="button" style={{
                        flex: 1, padding: 'var(--space-2) var(--space-3)',
                        background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)',
                        border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                        fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                      }}>
                        <X size={12} /> Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {/* Quick Actions */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>Quick Actions</h3>
            {[
              { label: 'Set Availability', icon: Calendar },
              { label: 'Update Pricing', icon: DollarSign },
              { label: 'Edit Profile', icon: Users },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  type="button"
                  style={{
                    width: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'var(--space-3)',
                    background: 'none', border: 'none',
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer', textAlign: 'left',
                    transition: 'background var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-bg-secondary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                    <Icon size={14} /> {action.label}
                  </span>
                  <ChevronRight size={14} style={{ color: 'var(--color-text-tertiary)' }} />
                </button>
              );
            })}
          </div>

          {/* Recent Reviews */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>Recent Reviews</h3>
            {mentor.reviews.slice(0, 2).map((review) => (
              <div key={review.id} style={{ marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: '4px' }}>
                  <Avatar size={24} initials={review.reviewerInitials} color={review.reviewerColor} />
                  <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{review.reviewerName}</span>
                  <div style={{ display: 'flex', gap: '1px', marginLeft: 'auto' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={10} fill={s <= review.rating ? 'var(--color-amber)' : 'none'} stroke={s <= review.rating ? 'var(--color-amber)' : 'var(--color-border)'} />
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.4 }}>"{review.text}"</p>
              </div>
            ))}
          </div>

          {/* Earnings */}
          <div style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
              <TrendingUp size={16} />
              <span style={{ fontSize: 'var(--font-size-xs)', opacity: 0.9 }}>This Month</span>
            </div>
            <div style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', lineHeight: 1 }}>$1,250</div>
            <div style={{ fontSize: '11px', opacity: 0.9, marginTop: '4px' }}>+24% vs last month</div>
            <button type="button" style={{
              width: '100%', marginTop: 'var(--space-3)',
              padding: 'var(--space-2)',
              background: 'rgba(255,255,255,0.2)', color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
              cursor: 'pointer',
            }}>
              View Earnings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
