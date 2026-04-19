'use client';

import { learnerCourseData } from '@/lib/mock-data';
import Link from 'next/link';
import { CheckCircle, Download } from 'lucide-react';

export default function CourseCompletionPage() {
  const d = learnerCourseData.completion;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 60,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      background: 'var(--color-bg-secondary)',
    }}>
      {/* Close */}
      <Link href="/learner" style={{
        position: 'absolute', top: 'var(--space-4)', right: 'var(--space-4)',
        fontSize: 'var(--font-size-xl)', color: 'var(--color-text-tertiary)', textDecoration: 'none',
      }}>
        ✕
      </Link>

      {/* Check icon */}
      <div style={{
        width: '64px', height: '64px', borderRadius: 'var(--radius-full)',
        background: 'var(--color-green)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 'var(--space-4)',
      }}>
        <CheckCircle size={32} style={{ color: 'var(--color-text-on-primary)' }} />
      </div>

      {/* Title */}
      <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)', textAlign: 'center' }}>
        Congratulations, Page Complete
      </h1>

      {/* Subtitle */}
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6)', textAlign: 'center', maxWidth: '400px' }}>
        You finished the &quot;<strong>{d.courseName}</strong>&quot; course!
        <br />Check out your certificate preview or download it if you&apos;ve earned it.
      </p>

      {/* Back button */}
      <Link href="/learner" style={{
        display: 'inline-flex', alignItems: 'center', height: '44px', padding: '0 var(--space-6)',
        background: 'var(--color-text-primary)', borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
        color: 'var(--color-text-on-primary)', textDecoration: 'none',
        marginBottom: 'var(--space-8)',
      }}>
        Back to my learning
      </Link>

      {/* Certificate info */}
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)', textAlign: 'center' }}>
        Up on completion, you&apos;ll receive a note of appreciation from us.
      </p>

      {/* Certificate download card */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
        padding: 'var(--space-4) var(--space-5)',
        background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)', minWidth: '340px',
      }}>
        {/* PDF icon */}
        <div style={{
          width: '48px', height: '48px', borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-red)" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            {d.certificateFile}
          </div>
          <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            {d.certificateSize}
          </div>
        </div>
        <button type="button" style={{
          background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex',
        }}>
          <Download size={18} />
        </button>
      </div>
    </div>
  );
}
