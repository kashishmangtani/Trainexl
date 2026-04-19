'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Search, Filter, Video, CheckCircle2, Clock, Calendar } from 'lucide-react';
import { MOCK_SESSIONS } from '@/lib/peer-review/constants';
import InterviewCard from '@/components/peer-review/shared/InterviewCard';
import NavigationTabs from '@/components/shared/NavigationTabs';

const STATUS_TABS = ['All', 'Scheduled', 'In Progress', 'Completed'];

export default function PeerReviewHub() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSessions = MOCK_SESSIONS.filter((s) => {
    if (activeTab !== 'All') {
      const statusMap: Record<string, string> = { 'Scheduled': 'scheduled', 'In Progress': 'in_progress', 'Completed': 'completed' };
      if (s.status !== statusMap[activeTab]) return false;
    }
    if (searchQuery && !s.title.toLowerCase().includes(searchQuery.toLowerCase()) && !s.candidateName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: MOCK_SESSIONS.length,
    completed: MOCK_SESSIONS.filter((s) => s.status === 'completed').length,
    scheduled: MOCK_SESSIONS.filter((s) => s.status === 'scheduled').length,
    inProgress: MOCK_SESSIONS.filter((s) => s.status === 'in_progress').length,
    avgScore: Math.round(MOCK_SESSIONS.filter((s) => s.compositeScore).reduce((sum, s) => sum + (s.compositeScore || 0), 0) / MOCK_SESSIONS.filter((s) => s.compositeScore).length),
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            Peer Review
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
            AI-powered mock interviews and performance evaluations
          </p>
        </div>
        <Link
          href="/peer-review/create"
          style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-3) var(--space-5)',
            background: 'var(--color-primary)', color: 'var(--color-text-on-primary)',
            borderRadius: 'var(--radius-lg)', textDecoration: 'none',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
            transition: 'background var(--transition-fast)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-primary-dark)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-primary)')}
        >
          <Plus size={16} /> New Interview
        </Link>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        {[
          { label: 'Total Interviews', value: stats.total, icon: Video, color: 'var(--color-primary)' },
          { label: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'var(--color-green)' },
          { label: 'Scheduled', value: stats.scheduled, icon: Calendar, color: 'var(--color-amber)' },
          { label: 'Avg. Score', value: stats.avgScore || '—', icon: Clock, color: 'var(--color-cyan)' },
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

      {/* Tabs + Search */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <NavigationTabs tabs={STATUS_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-2) var(--space-3)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-primary)',
        }}>
          <Search size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          <input
            type="text"
            placeholder="Search interviews..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none', outline: 'none', background: 'transparent',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', width: '180px',
            }}
          />
        </div>
      </div>

      {/* Interview Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
        {filteredSessions.map((session) => (
          <InterviewCard key={session.id} session={session} />
        ))}
        {filteredSessions.length === 0 && (
          <div style={{
            gridColumn: '1 / -1', padding: 'var(--space-10)', textAlign: 'center',
            color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-base)',
          }}>
            No interviews found. Create your first AI interview session.
          </div>
        )}
      </div>
    </div>
  );
}
