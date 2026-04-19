'use client';

import { useParams } from 'next/navigation';
import { learnerCourseData } from '@/lib/mock-data';
import Breadcrumb from '@/components/shared/Breadcrumb';
import Avatar from '@/components/shared/Avatar';
import Link from 'next/link';
import { Heart, BookOpen, Clock, Users, ChevronDown, ChevronRight, FileText, Award } from 'lucide-react';
import { useState } from 'react';

export default function LearnerCourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const d = learnerCourseData.detail;
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({ 'lch-1': true });

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <Breadcrumb items={d.breadcrumb} />
      </div>

      {/* Hero */}
      <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
        {/* Main */}
        <div style={{ flex: 1 }}>
          {/* Category badge */}
          <span style={{ display: 'inline-block', padding: '4px 10px', background: d.categoryColor, borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', marginBottom: 'var(--space-3)' }}>
            {d.category}
          </span>

          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)', lineHeight: 'var(--line-height-snug)' }}>
            {d.title}
          </h1>

          {/* Author + date */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Avatar size={24} initials={d.authorInitials} color={d.authorColor} />
              <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)' }}>{d.author}</span>
            </div>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{d.date}</span>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
            <Link href={`/learner/course/${courseId}/learn`} style={{
              display: 'inline-flex', alignItems: 'center', height: '40px', padding: '0 var(--space-5)',
              background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', textDecoration: 'none',
            }}>
              Get Started
            </Link>
            <button type="button" style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', height: '40px', padding: '0 var(--space-4)',
              background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              <Heart size={16} /> Add to Favorite
            </button>
          </div>

          {/* Description */}
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)', margin: '0 0 var(--space-6)' }}>
            {d.description}
          </p>

          {/* Certificate CTA */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
            padding: 'var(--space-4)', background: 'var(--color-bg-secondary)',
            borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-6)',
          }}>
            <Award size={24} style={{ color: 'var(--color-primary)' }} />
            <div>
              <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                Obtain a Career Certificate
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                Complete this course to earn your certificate
              </div>
            </div>
          </div>

          {/* Course content tree */}
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
            Course content
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {d.chapters.map((chapter) => (
              <div key={chapter.id}>
                <button
                  type="button"
                  onClick={() => toggleSection(chapter.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
                    padding: 'var(--space-3) var(--space-4)', background: 'var(--color-bg-secondary)',
                    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  {expandedSections[chapter.id] ? <ChevronDown size={16} style={{ color: 'var(--color-text-secondary)' }} /> : <ChevronRight size={16} style={{ color: 'var(--color-text-secondary)' }} />}
                  <span style={{ flex: 1, fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{chapter.title}</span>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{chapter.sections} sections</span>
                </button>
                {expandedSections[chapter.id] && (
                  <div style={{ marginLeft: 'var(--space-8)', borderLeft: '2px solid var(--color-border-subtle)', marginTop: 'var(--space-1)' }}>
                    {chapter.items.map((item) => (
                      <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                        <FileText size={14} style={{ color: 'var(--color-text-tertiary)' }} />
                        <span style={{ flex: 1 }}>{item.title}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar: thumbnail + stats */}
        <div style={{ width: '320px', flexShrink: 0 }}>
          <div style={{ width: '100%', height: '200px', background: d.thumbnailColor, borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-xl)', background: 'rgba(255,255,255,0.3)' }} />
          </div>
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>Details content</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <Clock size={14} style={{ color: 'var(--color-amber)' }} /> {d.stats.duration}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <BookOpen size={14} style={{ color: 'var(--color-primary)' }} /> {d.stats.chapters} Chapters
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <Users size={14} style={{ color: 'var(--color-green)' }} /> {d.stats.learners} Learners
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
