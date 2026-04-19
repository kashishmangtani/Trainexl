'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { learnerCourseData } from '@/lib/mock-data';
import AIPromptsPanel from '@/components/learner-course/AIPromptsPanel';
import AIChatbotPanel from '@/components/learner-course/AIChatbotPanel';
import Modal from '@/components/shared/Modal';
import Link from 'next/link';
import { ArrowLeft, Sparkles, FileText, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LearnerCourseViewerPage() {
  const params = useParams();
  const courseId = params.id as string;
  const d = learnerCourseData;

  const [rightPanel, setRightPanel] = useState<'prompts' | 'notes' | 'chat' | null>('prompts');
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const panelTabs = [
    { key: 'prompts' as const, icon: Sparkles, label: 'AI Prompts' },
    { key: 'notes' as const, icon: FileText, label: 'Notes' },
    { key: 'chat' as const, icon: MessageSquare, label: 'AI Chat' },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column', background: 'var(--color-bg-primary)' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '48px',
        padding: '0 var(--space-4)', borderBottom: '1px solid var(--color-border)',
        flexShrink: 0, gap: 'var(--space-3)',
      }}>
        <Link href={`/learner/course/${courseId}`} style={{ display: 'flex', color: 'var(--color-text-primary)', textDecoration: 'none' }}>
          <ArrowLeft size={18} />
        </Link>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-semibold)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {d.viewer.courseTitle}
        </span>

        {/* Panel toggles */}
        <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
          {panelTabs.map((tab) => {
            const Icon = tab.icon;
            const active = rightPanel === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setRightPanel(active ? null : tab.key)}
                title={tab.label}
                style={{
                  width: '32px', height: '32px', borderRadius: 'var(--radius-lg)',
                  background: active ? 'var(--color-primary-light)' : 'transparent',
                  border: active ? '1px solid var(--color-primary)' : '1px solid transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: active ? 'var(--color-primary)' : 'var(--color-text-tertiary)',
                }}
              >
                <Icon size={16} />
              </button>
            );
          })}
        </div>
      </header>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left: lesson content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-6) var(--space-8)' }}>
          {/* Section/chapter label */}
          <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-1)' }}>
            {d.viewer.currentSection} · {d.viewer.currentChapter}
          </div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-6)', lineHeight: 'var(--line-height-snug)' }}>
            {d.viewer.lessonTitle}
          </h1>

          {/* Lesson image placeholder */}
          <div style={{
            width: '100%', height: '280px', background: 'var(--color-primary-light)',
            borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-xl)', background: 'rgba(255,255,255,0.4)' }} />
          </div>

          {/* Content paragraphs */}
          {d.viewer.lessonContent.map((p, i) => {
            if (p.startsWith('What is')) {
              return <h2 key={i} style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 'var(--space-6) 0 var(--space-3)' }}>{p}</h2>;
            }
            return <p key={i} style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-relaxed)', margin: '0 0 var(--space-4)' }}>{p}</p>;
          })}

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-8)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
            <button type="button" style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              <ChevronLeft size={14} /> Back
            </button>
            <Link href={`/learner/course/${courseId}/complete`} style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-4)', border: 'none',
              borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)', textDecoration: 'none',
            }}>
              Next <ChevronRight size={14} />
            </Link>
          </div>

          {/* Report an issue */}
          <div style={{ marginTop: 'var(--space-4)' }}>
            <button type="button" onClick={() => setReportModalOpen(true)} style={{
              fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)',
              background: 'none', border: 'none', cursor: 'pointer',
            }}>
              🚩 Report an Issue
            </button>
          </div>
        </div>

        {/* Right panel */}
        {rightPanel && (
          <div style={{ width: '320px', minWidth: '320px', borderLeft: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {rightPanel === 'prompts' && <AIPromptsPanel prompts={d.aiPrompts} />}
            {rightPanel === 'notes' && (
              <div style={{ padding: 'var(--space-4)' }}>
                <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>Files & Notes</h3>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>No notes yet. Start taking notes as you learn.</p>
                <textarea placeholder="Write a note..." style={{
                  width: '100%', height: '120px', padding: 'var(--space-3)', marginTop: 'var(--space-3)',
                  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-sm)', fontFamily: 'inherit', resize: 'vertical', outline: 'none',
                }} />
              </div>
            )}
            {rightPanel === 'chat' && <AIChatbotPanel messages={d.chatMessages} />}
          </div>
        )}
      </div>

      {/* Report Issue Modal */}
      <Modal open={reportModalOpen} onClose={() => setReportModalOpen(false)} title="Report An Issue" width="480px">
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
          Select the problem option you are experiencing, and describe it in the report below.
        </p>
        <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>
          Where is the problem or flow ?
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
          {learnerCourseData.reportIssueTypes.map((type, i) => (
            <label key={type} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
              <input type="radio" name="issueType" defaultChecked={i === 0} style={{ accentColor: 'var(--color-primary)' }} />
              {type}
            </label>
          ))}
        </div>
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
            Explain the problem
          </label>
          <textarea placeholder="Write to report..." style={{
            width: '100%', height: '80px', padding: 'var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', fontFamily: 'inherit', resize: 'none', outline: 'none',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" onClick={() => setReportModalOpen(false)} style={{
            padding: '10px 20px', background: 'var(--color-primary)', border: 'none',
            borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer',
          }}>
            Send Report
          </button>
        </div>
      </Modal>
    </div>
  );
}
