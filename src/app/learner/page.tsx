'use client';

import { learnerHomeData } from '@/lib/mock-data';
import LearnerGreeting from '@/components/learner-home/LearnerGreeting';
import FeatureDiscoveryBanner from '@/components/learner-home/FeatureDiscoveryBanner';
import LearnerContentCard from '@/components/learner-home/LearnerContentCard';
import { ChevronRight } from 'lucide-react';

export default function LearnerHomePage() {
  const d = learnerHomeData;

  return (
    <div>
      {/* Greeting */}
      <LearnerGreeting {...d.greeting} />

      {/* Feature Discovery Banner */}
      <FeatureDiscoveryBanner {...d.featureBanner} />

      {/* In Progress Section */}
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>
            In progress learning content
          </h2>
          <span style={{ padding: '2px 8px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            {d.inProgress.length}
          </span>
          <ChevronRight size={16} style={{ color: 'var(--color-text-tertiary)', marginLeft: 'auto', cursor: 'pointer' }} />
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-4)', overflowX: 'auto', paddingBottom: 'var(--space-2)' }}>
          {d.inProgress.map((item) => (
            <LearnerContentCard
              key={item.id}
              id={item.id}
              title={item.title}
              thumbnailColor={item.thumbnailColor}
              progress={item.progress}
              tag={item.tag}
              editedAgo={item.editedAgo}
              variant="horizontal"
            />
          ))}
        </div>
      </div>

      {/* New Enrollment Section */}
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>
            New enrollment
          </h2>
          <span style={{ padding: '2px 8px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            {d.newEnrollment.length}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
          {d.newEnrollment.map((item) => (
            <LearnerContentCard
              key={item.id}
              id={item.id}
              title={item.title}
              thumbnailColor={item.thumbnailColor}
              tag={item.tag}
              certification={item.certification}
              variant="vertical"
            />
          ))}
        </div>
      </div>

      {/* AI Bot FAB */}
      <div style={{
        position: 'fixed',
        bottom: 'var(--space-6)',
        right: 'var(--space-6)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        padding: 'var(--space-3) var(--space-4)',
        background: 'var(--color-primary)',
        borderRadius: 'var(--radius-full)',
        boxShadow: 'var(--shadow-lg)',
        cursor: 'pointer',
        zIndex: 90,
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="m2 14 6-6 6 6" />
        </svg>
        <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)' }}>
          AI Bot
        </span>
      </div>
    </div>
  );
}
