import { dashboardData, projectsData } from '@/lib/mock-data';
import GreetingHeader from '@/components/dashboard/GreetingHeader';
import QuickActionChips from '@/components/dashboard/QuickActionChips';
import StatCard from '@/components/shared/StatCard';
import MiniSparkline from '@/components/dashboard/MiniSparkline';
import ProgressBar from '@/components/shared/ProgressBar';
import DonutChart from '@/components/shared/DonutChart';
import Leaderboard from '@/components/dashboard/Leaderboard';
import DataTable from '@/components/shared/DataTable';
import Avatar from '@/components/shared/Avatar';
import TodoList from '@/components/dashboard/TodoList';
import UpgradeCard from '@/components/shared/UpgradeCard';
import { Info, ChevronDown, BookOpen, ClipboardCheck, Video, Headphones, Gamepad2 } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const d = dashboardData;
  // Current project context (first active project)
  const currentProject = projectsData.projects.find((p) => p.status === 'Active') || projectsData.projects[0];
  const activity = projectsData.recentActivity;
  const moduleSummary = projectsData.moduleActivitySummary;

  const quizColumns = [
    { key: 'num', header: '#', width: '40px' },
    { key: 'title', header: 'Quiz title', width: '40%' },
    { key: 'questions', header: 'Questions' },
    { key: 'learner', header: 'Learner' },
    { key: 'action', header: '', align: 'right' as const },
  ];

  const quizData = d.ungradedQuiz.rows.map((row) => ({
    num: <span style={{ color: 'var(--color-text-tertiary)' }}>{row.id}</span>,
    title: row.title,
    questions: <span style={{ color: 'var(--color-text-secondary)' }}>{row.questions}</span>,
    learner: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <Avatar size={32} initials={row.learnerInitials} color={row.learnerColor} />
        <span>{row.learnerName}</span>
      </div>
    ),
    action: (
      <Link
        href={`/reports/quiz/${row.id}`}
        style={{
          display: 'inline-flex', alignItems: 'center', height: '36px', padding: '0 var(--space-4)',
          background: 'var(--color-bg-primary)', border: '1px solid var(--color-text-primary)',
          borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-primary)', textDecoration: 'none', whiteSpace: 'nowrap',
        }}
      >
        Grade Now
      </Link>
    ),
  }));

  // Quick actions — module-level only (Project is the parent, not a sibling)
  const quickActions = [
    { label: 'Course', icon: 'BookOpen', color: 'var(--color-primary-dark)', href: '/course/create' },
    { label: 'Learning Path', icon: 'Route', color: 'var(--color-magenta)', href: '/learning-path' },
    { label: 'Documents', icon: 'FileText', color: 'var(--color-cyan)', href: '/documents' },
    { label: 'Assessment', icon: 'ClipboardCheck', color: 'var(--color-green)', href: '/quiz/create' },
    { label: 'Mentors', icon: 'Headphones', color: 'var(--color-amber)', href: '/mentors' },
    { label: 'Peer Review', icon: 'Video', color: 'var(--color-red)', href: '/peer-review' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Greeting */}
      <GreetingHeader name={d.greeting.name} emoji={d.greeting.emoji} />

      {/* Quick Actions — module actions scoped to current project */}
      <QuickActionChips actions={quickActions} />

      {/* Module Activity Summary — scoped to current project */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-3)' }}>
        {[
          { label: 'Courses in Progress', count: moduleSummary.coursesInProgress, icon: BookOpen, color: 'var(--color-primary)' },
          { label: 'Assessments Pending', count: moduleSummary.assessmentsPending, icon: ClipboardCheck, color: 'var(--color-green)' },
          { label: 'Peer Reviews', count: moduleSummary.peerReviewsScheduled, icon: Video, color: 'var(--color-red)' },
          { label: 'Mentor Sessions', count: moduleSummary.mentorSessionsActive, icon: Headphones, color: 'var(--color-amber)' },
          { label: 'Simulations', count: moduleSummary.simulationsDeployed, icon: Gamepad2, color: 'var(--color-cyan)' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            }}>
              <Icon size={18} style={{ color: item.color, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{item.count}</div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', lineHeight: 1.2, marginTop: '2px' }}>{item.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two-column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 'var(--space-6)', alignItems: 'start' }}>
      {/* LEFT COLUMN */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* Recent Activity — scoped to current project */}
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)' }}>
            Recent Activity
          </div>
          {activity.map((item) => (
            <div key={item.id} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-3) 0',
              borderBottom: '1px solid var(--color-border-subtle)',
            }}>
              <div style={{ width: '8px', height: '8px', borderRadius: 'var(--radius-full)', background: item.color, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                  <strong>{item.user}</strong> {item.action} {item.type.toLowerCase()} <strong>{item.item}</strong>
                </div>
              </div>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', flexShrink: 0 }}>{item.time}</span>
            </div>
          ))}
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
          <StatCard title={d.statCards.mostIssued.title} timeFilter={d.statCards.mostIssued.timeFilter} footerText={d.statCards.mostIssued.footerText} footerLink={d.statCards.mostIssued.footerLink}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', height: '100%' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: d.statCards.mostIssued.contentTypeColor, background: 'var(--color-primary-light)', borderRadius: 'var(--radius-sm)', padding: '4px 8px', width: 'fit-content' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: 'var(--radius-full)', background: d.statCards.mostIssued.contentTypeColor }} />
                  {d.statCards.mostIssued.contentType}
                </span>
                <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-snug)', maxWidth: '140px' }}>{d.statCards.mostIssued.subtitle}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-1)', marginBottom: 'var(--space-3)' }}>
                  <span style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-tight)' }}>{d.statCards.mostIssued.statNumber}</span>
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{d.statCards.mostIssued.statLabel}</span>
                </div>
                <div style={{ width: '80px', height: '40px' }}><MiniSparkline data={d.statCards.mostIssued.sparklineData} /></div>
              </div>
            </div>
          </StatCard>
          <StatCard title={d.statCards.assignment.title} footerText={d.statCards.assignment.footerText} footerLink={d.statCards.assignment.footerLink}>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                <span style={{ fontSize: 'var(--font-size-stat)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-tight)' }}>{d.statCards.assignment.statNumber}</span>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{d.statCards.assignment.statLabel}</span>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', marginLeft: 'auto' }}>{d.statCards.assignment.remaining} {d.statCards.assignment.remainingLabel}</span>
              </div>
              <ProgressBar value={d.statCards.assignment.progressValue} max={d.statCards.assignment.progressMax} />
            </div>
          </StatCard>
        </div>

        {/* Donut + Leaderboard */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{d.donutChart.title}</span>
                <Info size={14} style={{ color: 'var(--color-text-tertiary)' }} />
              </div>
              <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>By status <ChevronDown size={14} /></span>
            </div>
            <DonutChart segments={d.donutChart.segments} centerLabel={d.donutChart.totalLabel} centerValue={d.donutChart.totalValue} />
          </div>
          <Leaderboard title={d.leaderboard.title} entries={d.leaderboard.entries} />
        </div>

        {/* Ungraded Quiz Table */}
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginBottom: 'var(--space-4)' }}>
            <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{d.ungradedQuiz.title}</span>
            <Info size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          </div>
          <DataTable columns={quizColumns} data={quizData} />
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <TodoList title={d.todoList.title} items={d.todoList.items} />
        <UpgradeCard title={d.upgradeCard.title} price={d.upgradeCard.price} priceUnit={d.upgradeCard.priceUnit} features={d.upgradeCard.features} description={d.upgradeCard.description} />
      </div>
      </div>
    </div>
  );
}
