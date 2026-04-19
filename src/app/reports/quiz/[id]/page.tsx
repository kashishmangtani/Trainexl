'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { reportsData } from '@/lib/mock-data';
import ReportsSidebar from '@/components/reports/ReportsSidebar';
import QuizStatsHeader from '@/components/reports/QuizStatsHeader';
import QuestionBreakdown from '@/components/reports/QuestionBreakdown';
import LearnerDotMatrix from '@/components/reports/LearnerDotMatrix';
import BulkResponseChecker from '@/components/reports/BulkResponseChecker';
import ShareReportModal from '@/components/reports/ShareReportModal';
import NavigationTabs from '@/components/shared/NavigationTabs';
import { AlertTriangle, Share2, Sparkles } from 'lucide-react';

export default function QuizResultsPage() {
  const params = useParams();
  const quizId = params.id as string;
  const d = reportsData;

  const [activeTab, setActiveTab] = useState('Questions');
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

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
        {/* Stats header */}
        <QuizStatsHeader {...d.quizDetail} />

        {/* Tabs + actions */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 var(--space-6)', borderBottom: '1px solid var(--color-border)' }}>
          <NavigationTabs
            tabs={['Questions', 'Overview']}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button type="button" onClick={() => setAiPanelOpen(!aiPanelOpen)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', cursor: 'pointer',
            }}>
              <Sparkles size={14} /> AI Review
            </button>
            <button type="button" onClick={() => setShareModalOpen(true)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              <Share2 size={14} /> Share
            </button>
          </div>
        </div>

        {/* Alert banner */}
        {d.quizDetail.alert && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-3) var(--space-6)',
            background: 'var(--color-amber-light)', borderBottom: '1px solid var(--color-amber)',
            fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
          }}>
            <AlertTriangle size={14} style={{ color: 'var(--color-amber)' }} />
            {d.quizDetail.alert}
            <span style={{ color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 'var(--font-weight-medium)', marginLeft: 'var(--space-2)' }}>
              Review Questions
            </span>
          </div>
        )}

        {/* Content + optional AI panel */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-6)' }}>
            {activeTab === 'Questions' && (
              <QuestionBreakdown questions={d.questionBreakdown} />
            )}
            {activeTab === 'Overview' && (
              <LearnerDotMatrix learners={d.learnerMatrix} quizId={quizId} />
            )}
          </div>

          {aiPanelOpen && (
            <BulkResponseChecker
              title={d.aiReview.title}
              description={d.aiReview.description}
              suggestions={d.aiReview.suggestions}
              onClose={() => setAiPanelOpen(false)}
            />
          )}
        </div>
      </div>

      {/* Share Report Modal */}
      <ShareReportModal open={shareModalOpen} onClose={() => setShareModalOpen(false)} />
    </div>
  );
}
