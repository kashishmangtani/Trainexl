'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { contentData, courseDetailData } from '@/lib/mock-data';
import ContentSidebar from '@/components/content/ContentSidebar';
import Breadcrumb from '@/components/shared/Breadcrumb';
import CourseHeroSection from '@/components/course-detail/CourseHeroSection';
import CourseMetaStats from '@/components/course-detail/CourseMetaStats';
import TrainerAvatarGroup from '@/components/course-detail/TrainerAvatarGroup';
import CourseContentTree from '@/components/course-detail/CourseContentTree';
import CourseChart from '@/components/course-detail/CourseChart';
import ReportIssuesPanel from '@/components/course-detail/ReportIssuesPanel';
import DiscussionThread from '@/components/course-detail/DiscussionThread';
import AssigneeDropdown from '@/components/course-detail/AssigneeDropdown';
import NavigationTabs from '@/components/shared/NavigationTabs';
import Link from 'next/link';
import { Eye, Edit3 } from 'lucide-react';

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const d = courseDetailData;

  const [activeTab, setActiveTab] = useState<'details' | 'issues' | 'discussions'>('details');
  const [assigneeOpen, setAssigneeOpen] = useState(false);

  const tabs = [
    { key: 'details', label: 'Details' },
    { key: 'issues', label: 'Report Issues' },
    { key: 'discussions', label: 'Discussion' },
  ] as const;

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
      {/* Content Sidebar — reused from Module 02 */}
      <ContentSidebar sections={contentData.sidebarSections} />

      {/* Main content area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar: breadcrumb + actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--space-4) var(--space-6)',
            borderBottom: '1px solid var(--color-border)',
            background: 'var(--color-bg-primary)',
          }}
        >
          <Breadcrumb items={d.breadcrumb} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <AssigneeDropdown
              groups={d.assignees}
              open={assigneeOpen}
              onToggle={() => setAssigneeOpen(!assigneeOpen)}
              courseId={courseId}
            />
            <Link
              href={`/content/${courseId}/edit`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                height: '36px',
                padding: '0 var(--space-3)',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--color-text-primary)',
                textDecoration: 'none',
              }}
            >
              <Eye size={14} /> Preview
            </Link>
            <Link
              href={`/content/${courseId}/edit`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                height: '36px',
                padding: '0 var(--space-3)',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--color-text-primary)',
                textDecoration: 'none',
              }}
            >
              <Edit3 size={14} /> Edit
            </Link>
          </div>
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex' }}>
          {/* Left main column */}
          <div style={{ flex: 1, padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            {/* Hero section */}
            <CourseHeroSection {...d.course} />

            {/* Tabs — reusing shared NavigationTabs */}
            <NavigationTabs
              tabs={tabs.map((t) => t.label)}
              activeTab={tabs.find((t) => t.key === activeTab)?.label || tabs[0].label}
              onTabChange={(label) => {
                const found = tabs.find((t) => t.label === label);
                if (found) setActiveTab(found.key);
              }}
            />

            {/* Tab content */}
            {activeTab === 'details' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                <CourseMetaStats {...d.metaStats} />
                <TrainerAvatarGroup trainers={d.trainers} />
                <CourseContentTree sections={d.pageContent} />
              </div>
            )}

            {activeTab === 'issues' && (
              <ReportIssuesPanel issues={d.reportIssues} />
            )}

            {activeTab === 'discussions' && (
              <DiscussionThread discussions={d.discussions} />
            )}
          </div>

          {/* Right sidebar: chart */}
          <div style={{ width: '320px', padding: 'var(--space-6)', flexShrink: 0 }}>
            <CourseChart data={d.chartData} />
          </div>
        </div>
      </div>
    </div>
  );
}
