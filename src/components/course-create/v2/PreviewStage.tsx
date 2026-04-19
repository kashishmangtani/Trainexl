'use client';

import { useState } from 'react';
import {
  Monitor, Tablet, Smartphone, CheckCircle2, AlertTriangle, Info,
  Eye, BookOpen, PlayCircle, Star, Users, Clock, Award, Lock,
  ChevronRight, GraduationCap, Sparkles,
} from 'lucide-react';
import { useCourseDraft, validateDraft } from '@/lib/course-create/context';
import { LESSON_TYPE_CONFIG, CATEGORIES } from '@/lib/course-create/types';
import type { Lesson } from '@/lib/course-create/types';
import { StageFooter } from './Stepper';

type Device = 'desktop' | 'tablet' | 'mobile';
type ViewMode = 'student' | 'instructor';

export default function PreviewStage({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const { draft, getSortedModules, getLessonsForModule, setPreviewAck, setStage, markStageComplete } = useCourseDraft();
  const [device, setDevice] = useState<Device>('desktop');
  const [viewMode, setViewMode] = useState<ViewMode>('student');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const issues = validateDraft(draft);
  const errors = issues.filter((i) => i.level === 'error');
  const warnings = issues.filter((i) => i.level === 'warning');
  const canContinue = errors.length === 0;

  const modules = getSortedModules();
  const activeLesson = activeLessonId ? draft.lessons.find((l) => l.id === activeLessonId) : null;

  const deviceWidth = device === 'desktop' ? '100%' : device === 'tablet' ? '768px' : '375px';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '320px 1fr', overflow: 'hidden' }}>
        {/* Left — Validation checklist */}
        <aside style={{
          background: 'var(--color-bg-primary)',
          borderRight: '1px solid var(--color-border)',
          overflowY: 'auto',
          padding: 'var(--space-5)',
        }}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-2)' }}>
            Pre-publish checklist
          </h2>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-5)' }}>
            Fix all errors before publishing. Warnings are optional but recommended.
          </p>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
            <StatPill label="Errors" value={errors.length} color="var(--color-red)" bg="#FEE2E2" />
            <StatPill label="Warnings" value={warnings.length} color="var(--color-amber)" bg="#FEF3C7" />
            <StatPill label="Passing" value={issues.length === 0 ? 'All' : '—'} color="var(--color-green)" bg="#D1FAE5" />
          </div>

          {/* Grouped checklist */}
          {errors.length === 0 && warnings.length === 0 ? (
            <div style={{
              padding: 'var(--space-5)',
              background: '#D1FAE5',
              border: '1px solid var(--color-green)',
              borderRadius: 'var(--radius-xl)',
              textAlign: 'center',
            }}>
              <CheckCircle2 size={32} style={{ color: 'var(--color-green)', margin: '0 auto var(--space-2)' }} />
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                Everything checks out!
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
                Your course is ready to publish.
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {[...errors, ...warnings].map((issue) => (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setStage(issue.stage)}
                  style={{
                    display: 'flex',
                    gap: 'var(--space-2)',
                    alignItems: 'flex-start',
                    padding: 'var(--space-3)',
                    background: issue.level === 'error' ? '#FEE2E2' : '#FEF3C7',
                    border: `1px solid ${issue.level === 'error' ? 'var(--color-red)' : 'var(--color-amber)'}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                  }}
                >
                  {issue.level === 'error' ? (
                    <AlertTriangle size={14} style={{ color: 'var(--color-red)', flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <Info size={14} style={{ color: 'var(--color-amber)', flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)' }}>
                      {issue.message}
                    </div>
                    <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', marginTop: '2px', textTransform: 'capitalize' }}>
                      Fix in {issue.stage} →
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Acknowledgement */}
          <div style={{
            marginTop: 'var(--space-5)',
            padding: 'var(--space-4)',
            background: 'var(--color-bg-tertiary)',
            borderRadius: 'var(--radius-xl)',
          }}>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={draft.previewAcknowledged}
                onChange={(e) => setPreviewAck(e.target.checked)}
                style={{ marginTop: '2px' }}
              />
              <div>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  I've previewed this course
                </div>
                <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>
                  I've reviewed the learner experience below and confirmed it's ready to ship.
                </div>
              </div>
            </label>
          </div>
        </aside>

        {/* Right — Preview panel */}
        <main style={{ background: 'var(--color-bg-secondary)', overflowY: 'auto', padding: 'var(--space-5)', display: 'flex', flexDirection: 'column' }}>
          {/* Preview controls */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 'var(--space-4)',
            flexWrap: 'wrap',
            gap: 'var(--space-3)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)' }}>
                View as
              </span>
              <ViewToggle value={viewMode} onChange={setViewMode} />
            </div>
            <DeviceToggle value={device} onChange={setDevice} />
          </div>

          {/* Device frame */}
          <div style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            padding: device === 'desktop' ? 0 : 'var(--space-4)',
          }}>
            <div style={{
              width: deviceWidth,
              maxWidth: '100%',
              background: 'var(--color-bg-primary)',
              borderRadius: device === 'desktop' ? 'var(--radius-xl)' : 'var(--radius-2xl)',
              border: device !== 'desktop' ? '8px solid var(--color-text-primary)' : '1px solid var(--color-border)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              transition: 'all 300ms ease',
            }}>
              {!activeLesson ? (
                <CourseLandingPreview viewMode={viewMode} modules={modules} getLessonsForModule={getLessonsForModule} onLessonClick={(id: string) => setActiveLessonId(id)} draft={draft} />
              ) : (
                <LessonPlayerPreview lesson={activeLesson} viewMode={viewMode} onBack={() => setActiveLessonId(null)} />
              )}
            </div>
          </div>
        </main>
      </div>

      <StageFooter
        onBack={onBack}
        onNext={() => { markStageComplete('preview'); onNext(); }}
        nextLabel="Continue to Publish"
        disabled={!canContinue}
        disabledReason={errors.length > 0 ? `Fix ${errors.length} error${errors.length > 1 ? 's' : ''} before publishing` : undefined}
      />
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────

function StatPill({ label, value, color, bg }: { label: string; value: any; color: string; bg: string }) {
  return (
    <div style={{
      flex: 1,
      padding: 'var(--space-2) var(--space-3)',
      background: bg,
      borderRadius: 'var(--radius-md)',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{label}</div>
    </div>
  );
}

function ViewToggle({ value, onChange }: { value: ViewMode; onChange: (v: ViewMode) => void }) {
  return (
    <div style={{ display: 'flex', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '2px' }}>
      {([
        { key: 'student', label: 'Student', icon: GraduationCap },
        { key: 'instructor', label: 'Instructor', icon: Sparkles },
      ] as const).map(({ key, label, icon: Icon }) => {
        const active = value === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              padding: '6px 10px',
              background: active ? 'var(--color-primary)' : 'transparent',
              color: active ? 'white' : 'var(--color-text-secondary)',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: 'var(--font-weight-semibold)',
            }}
          >
            <Icon size={12} /> {label}
          </button>
        );
      })}
    </div>
  );
}

function DeviceToggle({ value, onChange }: { value: Device; onChange: (v: Device) => void }) {
  return (
    <div style={{ display: 'flex', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '2px' }}>
      {([
        { key: 'desktop', icon: Monitor },
        { key: 'tablet', icon: Tablet },
        { key: 'mobile', icon: Smartphone },
      ] as const).map(({ key, icon: Icon }) => {
        const active = value === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            title={key}
            style={{
              padding: '6px 10px',
              background: active ? 'var(--color-primary)' : 'transparent',
              color: active ? 'white' : 'var(--color-text-secondary)',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Icon size={14} />
          </button>
        );
      })}
    </div>
  );
}

function CourseLandingPreview({ draft, viewMode, modules, getLessonsForModule, onLessonClick }: any) {
  const categoryLabel = CATEGORIES.find((c) => c.value === draft.meta.category)?.label || 'Category';
  const totalLessons = draft.lessons.length;
  const totalMinutes = draft.lessons.reduce((s: number, l: Lesson) => s + l.durationMinutes, 0);

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: draft.meta.thumbnailUrl ? `url(${draft.meta.thumbnailUrl}) center/cover` : draft.meta.thumbnailGradient,
        padding: 'var(--space-8) var(--space-6)',
        color: 'white',
      }}>
        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.9, marginBottom: '6px' }}>
          {categoryLabel} · {draft.meta.difficulty}
        </div>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', margin: 0, marginBottom: 'var(--space-2)' }}>
          {draft.meta.title || 'Untitled course'}
        </h1>
        <p style={{ fontSize: 'var(--font-size-sm)', opacity: 0.9, margin: 0, marginBottom: 'var(--space-4)' }}>
          {draft.meta.shortDescription || 'Your description will appear here'}
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', fontSize: 'var(--font-size-xs)' }}>
          <Meta icon={Clock} label={totalMinutes > 0 ? formatDuration(totalMinutes) : 'Duration'} />
          <Meta icon={BookOpen} label={`${modules.length} modules · ${totalLessons} lessons`} />
          {draft.pricing.certificateEnabled && <Meta icon={Award} label="Certificate" />}
          {draft.pricing.accessType === 'paid' && <Meta icon={Lock} label={`${draft.pricing.currency} ${(draft.pricing.priceCents / 100).toFixed(2)}`} />}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: 'var(--space-5) var(--space-6)' }}>
        {/* Outcomes */}
        {draft.meta.outcomes.length > 0 && (
          <section style={{ marginBottom: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-3)' }}>
              What you'll learn
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-2)' }}>
              {draft.meta.outcomes.map((o: any) => (
                <div key={o.id} style={{ display: 'flex', gap: '6px', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  <CheckCircle2 size={13} style={{ color: 'var(--color-green)', flexShrink: 0, marginTop: '2px' }} />
                  {o.text}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Curriculum */}
        <section>
          <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-3)' }}>
            Course curriculum
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {modules.map((m: any, mi: number) => {
              const lessons = getLessonsForModule(m.id);
              return (
                <div key={m.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--color-bg-tertiary)' }}>
                    <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                      Module {mi + 1}: {m.title}
                    </div>
                  </div>
                  <div>
                    {lessons.map((l: Lesson) => {
                      const config = LESSON_TYPE_CONFIG[l.type];
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => onLessonClick(l.id)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                            width: '100%',
                            padding: '10px 12px',
                            background: 'transparent',
                            border: 'none',
                            borderTop: '1px solid var(--color-border-subtle)',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <span style={{ fontSize: '14px' }}>{config.icon}</span>
                          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', flex: 1 }}>{l.title}</span>
                          {l.isFreePreview && (
                            <span style={{ fontSize: '9px', padding: '2px 6px', background: '#D1FAE5', color: 'var(--color-green)', borderRadius: 'var(--radius-sm)', fontWeight: 'var(--font-weight-semibold)' }}>
                              FREE
                            </span>
                          )}
                          {l.durationMinutes > 0 && (
                            <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)' }}>{l.durationMinutes}m</span>
                          )}
                          <ChevronRight size={12} style={{ color: 'var(--color-text-tertiary)' }} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

function LessonPlayerPreview({ lesson, viewMode, onBack }: { lesson: Lesson; viewMode: ViewMode; onBack: () => void }) {
  const config = LESSON_TYPE_CONFIG[lesson.type];
  return (
    <div>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
        padding: 'var(--space-3) var(--space-4)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            padding: '4px 8px',
            background: 'transparent',
            border: 'none',
            color: 'var(--color-text-secondary)',
            fontSize: 'var(--font-size-xs)',
            cursor: 'pointer',
          }}
        >
          ← Back to course
        </button>
        <div style={{ flex: 1 }} />
        <span style={{
          padding: '3px 8px',
          background: `${config.color}15`,
          color: config.color,
          borderRadius: 'var(--radius-full)',
          fontSize: '10px',
          fontWeight: 'var(--font-weight-semibold)',
        }}>
          {config.icon} {config.label}
        </span>
      </div>

      <div style={{ padding: 'var(--space-5) var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-2)' }}>
          {lesson.title}
        </h1>
        {lesson.description && (
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-5)' }}>
            {lesson.description}
          </p>
        )}

        {/* Type-specific render */}
        {lesson.type === 'text' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {(lesson.textBlocks || []).map((b) => {
              if (b.kind === 'heading') return <h3 key={b.id} style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', margin: 0 }}>{b.text}</h3>;
              if (b.kind === 'divider') return <hr key={b.id} style={{ border: 0, borderTop: '1px solid var(--color-border)' }} />;
              if (b.kind === 'callout') return <div key={b.id} style={{ padding: 'var(--space-3)', background: '#FEF3C7', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}>💡 {b.text}</div>;
              if (b.kind === 'bullet') return <div key={b.id} style={{ fontSize: 'var(--font-size-sm)', paddingLeft: '20px', position: 'relative' }}><span style={{ position: 'absolute', left: 0 }}>•</span>{b.text}</div>;
              if (b.kind === 'code') return <pre key={b.id} style={{ padding: 'var(--space-3)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)', overflow: 'auto', margin: 0 }}>{b.text}</pre>;
              return <p key={b.id} style={{ fontSize: 'var(--font-size-sm)', lineHeight: 1.6, margin: 0 }}>{b.text}</p>;
            })}
            {(lesson.textBlocks || []).length === 0 && <EmptyLessonState />}
          </div>
        )}

        {lesson.type === 'video' && (
          lesson.videoUrl ? (
            <div style={{
              aspectRatio: '16 / 9',
              background: 'var(--color-text-primary)',
              borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white',
            }}>
              <PlayCircle size={48} />
            </div>
          ) : <EmptyLessonState />
        )}

        {lesson.type === 'quiz' && (
          <div>
            {(lesson.quizQuestions || []).length === 0 ? <EmptyLessonState /> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(lesson.quizQuestions || []).map((q, i) => (
                  <div key={q.id} style={{ padding: 'var(--space-4)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase' }}>
                      Question {i + 1}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)', marginTop: '4px', marginBottom: 'var(--space-2)' }}>
                      {q.prompt || 'Untitled question'}
                    </div>
                    {q.options?.map((o, oi) => (
                      <div key={oi} style={{ fontSize: 'var(--font-size-xs)', padding: '6px 10px', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-sm)', marginBottom: '4px' }}>
                        {viewMode === 'instructor' && q.correctIndex === oi && '✓ '}
                        {o || `Option ${oi + 1}`}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {lesson.type === 'assignment' && (
          lesson.assignmentPrompt ? (
            <div>
              <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', marginBottom: '4px' }}>Prompt</div>
                <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', whiteSpace: 'pre-wrap' }}>{lesson.assignmentPrompt}</div>
              </div>
              {lesson.assignmentRubric && (
                <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', marginTop: 'var(--space-3)' }}>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', marginBottom: '4px' }}>Rubric</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', whiteSpace: 'pre-wrap' }}>{lesson.assignmentRubric}</div>
                </div>
              )}
            </div>
          ) : <EmptyLessonState />
        )}

        {lesson.type === 'resource' && (
          lesson.resourceUrl ? (
            <a href={lesson.resourceUrl} target="_blank" rel="noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4)',
              background: 'var(--color-bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
            }}>
              <span style={{ fontSize: '24px' }}>📎</span>
              <div>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  {lesson.resourceName || 'Resource'}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>Open in new tab</div>
              </div>
            </a>
          ) : <EmptyLessonState />
        )}

        {lesson.type === 'live' && (
          lesson.liveDateTime ? (
            <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase' }}>Scheduled</div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-semibold)', marginTop: '4px' }}>
                {new Date(lesson.liveDateTime).toLocaleString()}
              </div>
            </div>
          ) : <EmptyLessonState />
        )}
      </div>
    </div>
  );
}

function EmptyLessonState() {
  return (
    <div style={{
      padding: 'var(--space-5)',
      background: 'var(--color-bg-tertiary)',
      borderRadius: 'var(--radius-md)',
      textAlign: 'center',
      color: 'var(--color-text-tertiary)',
      fontSize: 'var(--font-size-xs)',
    }}>
      This lesson has no content yet.
    </div>
  );
}

function Meta({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <Icon size={12} /> {label}
    </span>
  );
}

function formatDuration(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
