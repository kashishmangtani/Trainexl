'use client';

import { useState } from 'react';
import { reportsData } from '@/lib/mock-data';
import ReportsSidebar from '@/components/reports/ReportsSidebar';
import QuizOverviewTable from '@/components/reports/QuizOverviewTable';
import NavigationTabs from '@/components/shared/NavigationTabs';
import { Filter, Download } from 'lucide-react';

export default function ReportsPage() {
  const d = reportsData;
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div
      style={{
        display: 'flex',
        height: 'calc(100vh - var(--space-10) * 2)',
        margin: 'calc(-1 * var(--space-10)) calc(-1 * var(--grid-margin))',
        background: 'var(--color-bg-primary)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
      }}
    >
      <ReportsSidebar items={d.sidebarNav} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: 'var(--space-5) var(--space-6) 0' }}>
          <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>
            Quiz
          </h1>
          <NavigationTabs tabs={['Overview', 'Active', 'Progress']} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4) var(--space-6)' }}>
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
          }}>
            All Status (11) ▾
          </button>
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-lg)',
            background: 'transparent', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', cursor: 'pointer',
          }}>
            <Filter size={12} /> Add Filter
          </button>
          <div style={{ flex: 1 }} />
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
          }}>
            <Download size={12} /> Export
          </button>
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-6) var(--space-6)' }}>
          <QuizOverviewTable quizzes={d.quizzes} />
        </div>
      </div>
    </div>
  );
}
