'use client';

import { useState } from 'react';
import { X, ChevronLeft, BookOpen, Target, Paperclip, Clock, Layers, Users, Edit3 } from 'lucide-react';
import Link from 'next/link';
import type { Lesson } from '@/app/course/create/page';

interface CoursePreviewProps {
  courseName: string;
  courseDescription: string;
  lessons: Lesson[];
  onEdit: () => void;
  onPublish: () => void;
  onBack: () => void;
}

export default function CoursePreview({ courseName, courseDescription, lessons, onEdit, onPublish, onBack }: CoursePreviewProps) {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(lessons[0]?.id || null);

  const totalTopics = lessons.reduce((sum, l) => sum + l.topics.length, 0);
  const totalObjectives = lessons.reduce((sum, l) => sum + l.learningObjectives.length, 0);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
        background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border)', flexShrink: 0,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none', marginRight: 'var(--space-3)' }}>
          <X size={20} />
        </Link>
        <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px', marginRight: 'var(--space-3)' }}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {courseName || 'Untitled Course'}
        </span>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          {/* Collaborators */}
          <div style={{ display: 'flex' }}>
            {['RF', 'AB'].map((initials, i) => (
              <div key={i} style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-full)', background: i === 0 ? 'var(--color-yellow)' : 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '10px', fontWeight: 'var(--font-weight-bold)', marginLeft: i > 0 ? '-6px' : '0', border: '2px solid var(--color-bg-primary)' }}>
                {initials}
              </div>
            ))}
          </div>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', padding: '4px 10px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>Preview</span>
          <button type="button" onClick={onPublish} style={{
            height: '36px', padding: '0 var(--space-5)',
            background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-on-primary)', cursor: 'pointer',
          }}>
            Publish
          </button>
        </div>
      </header>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left sidebar */}
        <div style={{ width: '240px', minWidth: '240px', borderRight: '1px solid var(--color-border)', background: 'var(--color-bg-primary)', padding: 'var(--space-4)', overflowY: 'auto' }}>
          <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-3)', letterSpacing: '0.5px' }}>
            Lessons
          </div>
          {lessons.map((lesson, i) => (
            <button key={lesson.id} type="button" onClick={() => setActiveLessonId(lesson.id)} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
              padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)',
              background: activeLessonId === lesson.id ? 'var(--color-primary-light)' : 'transparent',
              border: 'none', cursor: 'pointer', textAlign: 'left', marginBottom: 'var(--space-1)',
            }}>
              <BookOpen size={12} style={{ color: activeLessonId === lesson.id ? 'var(--color-primary)' : 'var(--color-text-tertiary)', flexShrink: 0 }} />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: activeLessonId === lesson.id ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)', color: activeLessonId === lesson.id ? 'var(--color-primary)' : 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {lesson.title || `Lesson ${i + 1}`}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)' }}>
                  {lesson.topics.length} topics
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-8)', background: 'var(--color-bg-secondary)' }}>
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            {/* Course header */}
            <div style={{ background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', marginBottom: 'var(--space-6)', border: '1px solid var(--color-border)' }}>
              {/* Thumbnail placeholder */}
              <div style={{ width: '100%', height: '160px', borderRadius: 'var(--radius-xl)', background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))', marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen size={48} style={{ color: 'rgba(255,255,255,0.3)' }} />
              </div>
              <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>
                {courseName || 'Untitled Course'}
              </h1>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)', margin: '0 0 var(--space-4)' }}>
                {courseDescription || 'No description provided.'}
              </p>
              {/* Metadata */}
              <div style={{ display: 'flex', gap: 'var(--space-5)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><Layers size={12} /> {lessons.length} lessons</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><BookOpen size={12} /> {totalTopics} topics</span>
                {totalObjectives > 0 && <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><Target size={12} /> {totalObjectives} objectives</span>}
                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><Clock size={12} /> ~{lessons.length * 15} min</span>
              </div>
            </div>

            {/* Lessons */}
            {lessons.map((lesson, i) => (
              <div key={lesson.id} style={{
                background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-6)', marginBottom: 'var(--space-4)',
                border: '1px solid var(--color-border)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                  <div>
                    <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)', marginBottom: 'var(--space-1)' }}>
                      Lesson {i + 1}
                    </div>
                    <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
                      {lesson.title || `Untitled Lesson`}
                    </h3>
                  </div>
                  <button type="button" onClick={onEdit} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
                    padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
                    fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', cursor: 'pointer',
                  }}>
                    <Edit3 size={12} /> Edit Content
                  </button>
                </div>

                {lesson.description && (
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-3)', lineHeight: 'var(--line-height-relaxed)' }}>
                    {lesson.description}
                  </p>
                )}

                {/* Topics */}
                {lesson.topics.length > 0 && (
                  <div style={{ marginBottom: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                      {lesson.topics.map((topic) => (
                        <span key={topic.id} style={{
                          display: 'inline-flex', alignItems: 'center', gap: '4px',
                          padding: '4px 10px', background: 'var(--color-bg-tertiary)',
                          borderRadius: 'var(--radius-full)', fontSize: 'var(--font-size-xs)',
                          color: 'var(--color-text-secondary)',
                        }}>
                          <div style={{ width: '4px', height: '4px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)' }} />
                          {topic.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Learning Objectives */}
                {lesson.learningObjectives.length > 0 && (
                  <div style={{ marginBottom: 'var(--space-3)' }}>
                    {lesson.learningObjectives.map((obj) => (
                      <div key={obj.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                        <Target size={12} style={{ color: 'var(--color-amber)', flexShrink: 0, marginTop: '3px' }} />
                        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>{obj.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Source reference */}
                {lesson.sourceRef && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                    <Paperclip size={10} /> Source: {lesson.sourceRef}
                  </div>
                )}
              </div>
            ))}

            {/* Summary footer */}
            <div style={{
              background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-5)', border: '1px solid var(--color-border)',
              display: 'flex', justifyContent: 'space-around', textAlign: 'center',
            }}>
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{lessons.length}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Lessons</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{totalTopics}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Topics</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{totalObjectives}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Objectives</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>~{lessons.length * 15}m</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Est. Duration</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
