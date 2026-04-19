'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronDown, ChevronRight, Plus, X, Trash2, GripVertical, Sparkles, Target, BookOpen } from 'lucide-react';
import Link from 'next/link';
import type { SourceType, Lesson, Topic, LearningObjective } from '@/app/course/create/page';

interface OutlineEditorProps {
  courseName: string;
  onCourseNameChange: (name: string) => void;
  lessons: Lesson[];
  onLessonsChange: (lessons: Lesson[]) => void;
  sourceType: SourceType;
  onNext: () => void;
  onBack: () => void;
}

export default function OutlineEditor({ courseName, onCourseNameChange, lessons, onLessonsChange, sourceType, onNext, onBack }: OutlineEditorProps) {
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set(lessons.map((l) => l.id)));
  const [expandedObjectives, setExpandedObjectives] = useState<Set<string>>(new Set());
  const [activeLessonId, setActiveLessonId] = useState<string | null>(lessons[0]?.id || null);

  const toggleSet = (set: Set<string>, id: string, setter: (s: Set<string>) => void) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setter(next);
  };

  const updateLesson = (id: string, updates: Partial<Lesson>) => {
    onLessonsChange(lessons.map((l) => l.id === id ? { ...l, ...updates } : l));
  };

  const addLesson = () => {
    const newId = 'l' + Date.now();
    const newLesson: Lesson = { id: newId, title: '', description: '', topics: [], learningObjectives: [], sourceRef: '', content: [] };
    onLessonsChange([...lessons, newLesson]);
    setExpandedTopics((prev) => new Set(prev).add(newId));
    setActiveLessonId(newId);
  };

  const removeLesson = (id: string) => {
    onLessonsChange(lessons.filter((l) => l.id !== id));
  };

  const addTopic = (lessonId: string) => {
    updateLesson(lessonId, {
      topics: [...(lessons.find((l) => l.id === lessonId)?.topics || []), { id: 't' + Date.now(), title: '' }],
    });
  };

  const updateTopic = (lessonId: string, topicId: string, title: string) => {
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) return;
    updateLesson(lessonId, { topics: lesson.topics.map((t) => t.id === topicId ? { ...t, title } : t) });
  };

  const removeTopic = (lessonId: string, topicId: string) => {
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) return;
    updateLesson(lessonId, { topics: lesson.topics.filter((t) => t.id !== topicId) });
  };

  const addObjective = (lessonId: string) => {
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) return;
    updateLesson(lessonId, {
      learningObjectives: [...lesson.learningObjectives, { id: 'o' + Date.now(), text: '' }],
    });
    setExpandedObjectives((prev) => new Set(prev).add(lessonId));
  };

  const updateObjective = (lessonId: string, objId: string, text: string) => {
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) return;
    updateLesson(lessonId, { learningObjectives: lesson.learningObjectives.map((o) => o.id === objId ? { ...o, text } : o) });
  };

  const removeObjective = (lessonId: string, objId: string) => {
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) return;
    updateLesson(lessonId, { learningObjectives: lesson.learningObjectives.filter((o) => o.id !== objId) });
  };

  const breadcrumbs = ['Source material', 'Course details', 'Course outline', 'Lesson drafts'];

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
          Create course with AI
        </span>
        <div style={{ flex: 1 }} />
        <button type="button" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-primary)', borderRadius: 'var(--radius-lg)', background: 'var(--color-primary-light)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-primary)', cursor: 'pointer' }}>
          <Sparkles size={12} /> Edit with AI
        </button>
      </header>

      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-3)', padding: 'var(--space-4)', background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        {breadcrumbs.map((label, i) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            {i > 0 && <span style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-xs)' }}>•</span>}
            <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: i === 2 ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)', color: i === 2 ? 'var(--color-primary)' : i < 2 ? 'var(--color-green)' : 'var(--color-text-tertiary)' }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Body: sidebar + main */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left sidebar: lesson tree */}
        <div style={{ width: '240px', minWidth: '240px', borderRight: '1px solid var(--color-border)', background: 'var(--color-bg-primary)', padding: 'var(--space-4)', overflowY: 'auto' }}>
          <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-3)', letterSpacing: '0.5px' }}>
            Lesson sequence
          </div>
          {lessons.map((lesson, i) => (
            <button key={lesson.id} type="button" onClick={() => setActiveLessonId(lesson.id)} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
              padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)',
              background: activeLessonId === lesson.id ? 'var(--color-primary-light)' : 'transparent',
              border: 'none', cursor: 'pointer', textAlign: 'left', marginBottom: 'var(--space-1)',
            }}>
              <BookOpen size={12} style={{ color: activeLessonId === lesson.id ? 'var(--color-primary)' : 'var(--color-text-tertiary)', flexShrink: 0 }} />
              <span style={{
                fontSize: 'var(--font-size-xs)', color: activeLessonId === lesson.id ? 'var(--color-primary)' : 'var(--color-text-primary)',
                fontWeight: activeLessonId === lesson.id ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {lesson.title || `Lesson ${i + 1}`}
              </span>
            </button>
          ))}
          <button type="button" onClick={addLesson} style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
            padding: 'var(--space-2) var(--space-3)', border: 'none', background: 'none',
            cursor: 'pointer', fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)',
            fontWeight: 'var(--font-weight-medium)', marginTop: 'var(--space-2)',
          }}>
            <Plus size={12} /> New lesson
          </button>
          <button type="button" style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
            padding: 'var(--space-2) var(--space-3)', border: 'none', background: 'none',
            cursor: 'pointer', fontSize: 'var(--font-size-xs)', color: 'var(--color-magenta)',
            fontWeight: 'var(--font-weight-medium)',
          }}>
            <Sparkles size={12} /> Add with AI
          </button>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-6)' }}>
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            {/* Course overview */}
            <div style={{ marginBottom: 'var(--space-6)', textAlign: 'center' }}>
              <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
                Your course is coming together!
              </h1>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                We&apos;ve organized your content into a course outline. Once you&apos;re happy with it, we can move on to generate lessons in flow.
              </p>
            </div>

            {/* Course title */}
            <div style={{ marginBottom: 'var(--space-6)', padding: 'var(--space-5)', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase' }}>Overview</span>
                <button type="button" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'var(--font-weight-medium)' }}>Edit with AI</button>
              </div>
              <input type="text" value={courseName} onChange={(e) => onCourseNameChange(e.target.value)} placeholder="Course title" style={{
                width: '100%', fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-text-primary)', border: 'none', outline: 'none', background: 'transparent', padding: 0,
              }} />
            </div>

            {/* Lessons */}
            {lessons.map((lesson, i) => {
              const topicsExpanded = expandedTopics.has(lesson.id);
              const objectivesExpanded = expandedObjectives.has(lesson.id);

              return (
                <div key={lesson.id} style={{
                  marginBottom: 'var(--space-4)', padding: 'var(--space-5)',
                  background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                }}>
                  {/* Lesson header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                    <GripVertical size={16} style={{ color: 'var(--color-text-tertiary)', cursor: 'grab', marginTop: '4px', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)', marginBottom: 'var(--space-1)' }}>
                        Lesson #{i + 1}
                      </div>
                      <input type="text" value={lesson.title} onChange={(e) => updateLesson(lesson.id, { title: e.target.value })} placeholder="Lesson title" style={{
                        width: '100%', fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
                        color: 'var(--color-text-primary)', border: 'none', outline: 'none', background: 'transparent', padding: 0,
                      }} />
                    </div>
                    <button type="button" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'var(--font-weight-medium)', whiteSpace: 'nowrap' }}>Edit with AI</button>
                    {lessons.length > 1 && (
                      <button type="button" onClick={() => removeLesson(lesson.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '2px', display: 'flex' }}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>

                  {/* Description */}
                  <div style={{ marginBottom: 'var(--space-3)', paddingLeft: 'var(--space-6)' }}>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-1)' }}>Description</div>
                    <textarea value={lesson.description} onChange={(e) => updateLesson(lesson.id, { description: e.target.value })} placeholder="Optional lesson description..." style={{
                      width: '100%', height: '50px', padding: 'var(--space-2) var(--space-3)',
                      border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-md)',
                      fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'transparent',
                      outline: 'none', resize: 'vertical', fontFamily: 'inherit',
                    }} />
                  </div>

                  {/* Source reference */}
                  {lesson.sourceRef && (
                    <div style={{ paddingLeft: 'var(--space-6)', marginBottom: 'var(--space-3)' }}>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', background: 'var(--color-bg-tertiary)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                        Ref: {lesson.sourceRef}
                      </span>
                    </div>
                  )}

                  {/* Topics accordion */}
                  <div style={{ paddingLeft: 'var(--space-6)', marginBottom: 'var(--space-2)' }}>
                    <button type="button" onClick={() => toggleSet(expandedTopics, lesson.id, setExpandedTopics)} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)', background: 'none', border: 'none',
                      cursor: 'pointer', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                      color: 'var(--color-text-primary)', padding: 'var(--space-1) 0',
                    }}>
                      {topicsExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      Topics ({lesson.topics.length})
                    </button>

                    {topicsExpanded && (
                      <div style={{ paddingLeft: 'var(--space-4)', marginTop: 'var(--space-2)' }}>
                        {lesson.topics.map((topic) => (
                          <div key={topic.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                            <GripVertical size={12} style={{ color: 'var(--color-text-tertiary)', cursor: 'grab', flexShrink: 0 }} />
                            <div style={{ width: '6px', height: '6px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', flexShrink: 0 }} />
                            <input type="text" value={topic.title} onChange={(e) => updateTopic(lesson.id, topic.id, e.target.value)} placeholder="Topic title" style={{
                              flex: 1, padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border-subtle)',
                              borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
                              background: 'transparent', outline: 'none',
                            }} />
                            <button type="button" onClick={() => removeTopic(lesson.id, topic.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '2px', display: 'flex' }}>
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                        <button type="button" onClick={() => addTopic(lesson.id)} style={{
                          display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-medium)',
                          padding: 'var(--space-1) 0',
                        }}>
                          <Plus size={12} /> Add Topic
                        </button>
                        {(sourceType === 'multi-doc' || sourceType === 'videos') && (
                          <button type="button" style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
                            background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: 'var(--font-size-xs)', color: 'var(--color-magenta)', fontWeight: 'var(--font-weight-medium)',
                            padding: 'var(--space-1) 0',
                          }}>
                            <Sparkles size={12} /> Auto-generate topics from {sourceType === 'videos' ? 'video' : 'document'}
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Learning Objectives accordion */}
                  <div style={{ paddingLeft: 'var(--space-6)' }}>
                    <button type="button" onClick={() => toggleSet(expandedObjectives, lesson.id, setExpandedObjectives)} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)', background: 'none', border: 'none',
                      cursor: 'pointer', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                      color: 'var(--color-text-secondary)', padding: 'var(--space-1) 0',
                    }}>
                      {objectivesExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      <Target size={12} /> Learning Objectives ({lesson.learningObjectives.length})
                      <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-regular)', fontStyle: 'italic' }} title="Learning objectives are used to generate assessments later">
                        optional
                      </span>
                    </button>

                    {objectivesExpanded && (
                      <div style={{ paddingLeft: 'var(--space-4)', marginTop: 'var(--space-2)' }}>
                        {lesson.learningObjectives.map((obj) => (
                          <div key={obj.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                            <Target size={12} style={{ color: 'var(--color-amber)', flexShrink: 0 }} />
                            <input type="text" value={obj.text} onChange={(e) => updateObjective(lesson.id, obj.id, e.target.value)} placeholder="Learning objective..." style={{
                              flex: 1, padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border-subtle)',
                              borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
                              background: 'transparent', outline: 'none', fontStyle: 'italic',
                            }} />
                            <button type="button" onClick={() => removeObjective(lesson.id, obj.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '2px', display: 'flex' }}>
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                        <button type="button" onClick={() => addObjective(lesson.id)} style={{
                          display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontSize: 'var(--font-size-xs)', color: 'var(--color-amber)', fontWeight: 'var(--font-weight-medium)',
                          padding: 'var(--space-1) 0',
                        }}>
                          <Plus size={12} /> Add Learning Objective
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Add lesson button */}
            <button type="button" onClick={addLesson} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)', width: '100%',
              padding: 'var(--space-4)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-xl)',
              background: 'transparent', fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)',
              cursor: 'pointer', fontWeight: 'var(--font-weight-medium)', marginBottom: 'var(--space-6)',
            }}>
              <Plus size={14} /> Add Lesson
            </button>

            {/* Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-3) var(--space-5)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
                <ChevronLeft size={14} /> Back
              </button>
              <button type="button" onClick={onNext} style={{ padding: 'var(--space-3) var(--space-6)', background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer' }}>
                Next: Preview →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
