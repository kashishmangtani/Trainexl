'use client';

import { useState } from 'react';
import { ChevronLeft, X, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import CalendarPicker from '@/components/shared/CalendarPicker';
import type { Lesson } from '@/app/course/create/page';

interface LessonDateRange {
  start: Date | null;
  end: Date | null;
}

interface DrippedAssignmentTimeProps {
  lessons: Lesson[];
  lessonDates: Record<string, LessonDateRange>;
  onLessonDatesChange: (dates: Record<string, LessonDateRange>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function DrippedAssignmentTime({ lessons, lessonDates, onLessonDatesChange, onNext, onBack }: DrippedAssignmentTimeProps) {
  const [activeCalendar, setActiveCalendar] = useState<{ lessonId: string; field: 'start' | 'end' } | null>(null);

  const updateDate = (lessonId: string, field: 'start' | 'end', date: Date) => {
    const current = lessonDates[lessonId] || { start: null, end: null };
    onLessonDatesChange({
      ...lessonDates,
      [lessonId]: { ...current, [field]: date },
    });
    setActiveCalendar(null);
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Select date';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
        background: 'var(--color-bg-primary)', borderBottom: '2px solid var(--color-primary)', flexShrink: 0,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none', marginRight: 'var(--space-3)' }}>
          <X size={20} />
        </Link>
        <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px', marginRight: 'var(--space-2)' }}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Dripped Assignment Schedule
        </span>
        <div style={{ flex: 1 }} />
        <button type="button" onClick={onNext} style={{
          height: '36px', padding: '0 var(--space-5)',
          background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}>
          Continue
        </button>
      </header>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: 'var(--space-6)' }}>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
            Set schedule for each lesson
          </h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6)' }}>
            Each lesson will unlock on its start date. Learners can see the course structure but cannot access locked lessons.
          </p>

          {/* Lesson schedule table */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            {/* Table header */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 180px 180px',
              padding: 'var(--space-3) var(--space-5)', borderBottom: '1px solid var(--color-border)',
              background: 'var(--color-bg-tertiary)',
            }}>
              <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase' }}>Lesson</span>
              <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase' }}>Start Date</span>
              <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase' }}>End Date</span>
            </div>

            {/* Lesson rows */}
            {lessons.map((lesson, i) => {
              const dates = lessonDates[lesson.id] || { start: null, end: null };
              return (
                <div key={lesson.id} style={{
                  display: 'grid', gridTemplateColumns: '1fr 180px 180px', alignItems: 'center',
                  padding: 'var(--space-4) var(--space-5)',
                  borderBottom: i < lessons.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                  position: 'relative',
                }}>
                  {/* Lesson info */}
                  <div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)' }}>
                      Lesson {i + 1}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {lesson.title || `Untitled Lesson`}
                    </div>
                  </div>

                  {/* Start date */}
                  <div style={{ position: 'relative' }}>
                    <button type="button" onClick={() => setActiveCalendar(activeCalendar?.lessonId === lesson.id && activeCalendar?.field === 'start' ? null : { lessonId: lesson.id, field: 'start' })} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)', background: 'var(--color-bg-primary)',
                      fontSize: 'var(--font-size-xs)', color: dates.start ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                      cursor: 'pointer', width: '160px',
                    }}>
                      <Calendar size={12} /> {formatDate(dates.start)}
                    </button>
                    {activeCalendar?.lessonId === lesson.id && activeCalendar?.field === 'start' && (
                      <div style={{ position: 'absolute', top: '100%', left: 0, zIndex: 200, marginTop: 'var(--space-1)' }}>
                        <CalendarPicker selectedDate={dates.start} onSelect={(d) => updateDate(lesson.id, 'start', d)} />
                      </div>
                    )}
                  </div>

                  {/* End date */}
                  <div style={{ position: 'relative' }}>
                    <button type="button" onClick={() => setActiveCalendar(activeCalendar?.lessonId === lesson.id && activeCalendar?.field === 'end' ? null : { lessonId: lesson.id, field: 'end' })} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)', background: 'var(--color-bg-primary)',
                      fontSize: 'var(--font-size-xs)', color: dates.end ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                      cursor: 'pointer', width: '160px',
                    }}>
                      <Calendar size={12} /> {formatDate(dates.end)}
                    </button>
                    {activeCalendar?.lessonId === lesson.id && activeCalendar?.field === 'end' && (
                      <div style={{ position: 'absolute', top: '100%', left: 0, zIndex: 200, marginTop: 'var(--space-1)' }}>
                        <CalendarPicker selectedDate={dates.end} onSelect={(d) => updateDate(lesson.id, 'end', d)} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
