'use client';

import { useState } from 'react';
import {
  Eye, Plus, Trash2, CheckCircle2, Circle, Sparkles, Upload, Link2,
  Video, FileText, HelpCircle, Paperclip, Radio, PenLine,
} from 'lucide-react';
import { useCourseDraft } from '@/lib/course-create/context';
import { LESSON_TYPE_CONFIG } from '@/lib/course-create/types';
import type { Lesson, ContentBlock, QuizQuestion } from '@/lib/course-create/types';
import { StageFooter } from './Stepper';

export default function ContentStage({ onBack, onNext, onPreviewLesson }: {
  onBack: () => void;
  onNext: () => void;
  onPreviewLesson: (lessonId: string) => void;
}) {
  const { draft, getSortedModules, getLessonsForModule, markStageComplete, updateLesson } = useCourseDraft();
  const modules = getSortedModules();
  const firstLesson = modules.flatMap((m) => getLessonsForModule(m.id))[0];
  const [activeLessonId, setActiveLessonId] = useState<string | null>(firstLesson?.id || null);

  const activeLesson = draft.lessons.find((l) => l.id === activeLessonId) || null;
  const activeModule = activeLesson ? modules.find((m) => m.id === activeLesson.moduleId) : null;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left: curriculum navigator */}
        <aside style={{
          width: '280px',
          minWidth: '280px',
          background: 'var(--color-bg-primary)',
          borderRight: '1px solid var(--color-border)',
          overflowY: 'auto',
          padding: 'var(--space-4)',
        }}>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>
            Curriculum
          </div>

          {modules.length === 0 ? (
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', padding: 'var(--space-3)' }}>
              Go back to Curriculum to add modules.
            </div>
          ) : (
            modules.map((module, mi) => {
              const lessons = getLessonsForModule(module.id);
              return (
                <div key={module.id} style={{ marginBottom: 'var(--space-3)' }}>
                  <div style={{
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 'var(--font-weight-semibold)',
                    color: 'var(--color-text-primary)',
                    padding: 'var(--space-2)',
                  }}>
                    {mi + 1}. {module.title || 'Untitled module'}
                  </div>
                  {lessons.map((l, li) => {
                    const hasContent = lessonHasContent(l);
                    const isActive = l.id === activeLessonId;
                    const config = LESSON_TYPE_CONFIG[l.type];
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setActiveLessonId(l.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                          width: '100%',
                          padding: 'var(--space-2)',
                          background: isActive ? 'var(--color-primary)' : 'transparent',
                          color: isActive ? 'white' : 'var(--color-text-primary)',
                          border: 'none',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          marginBottom: '2px',
                        }}
                      >
                        {hasContent ? (
                          <CheckCircle2 size={13} style={{ color: isActive ? 'white' : 'var(--color-green)', flexShrink: 0 }} />
                        ) : (
                          <Circle size={13} style={{ color: isActive ? 'rgba(255,255,255,0.6)' : 'var(--color-text-tertiary)', flexShrink: 0 }} />
                        )}
                        <span style={{ fontSize: '13px', flexShrink: 0 }}>{config.icon}</span>
                        <span style={{
                          fontSize: 'var(--font-size-xs)',
                          flex: 1,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}>
                          {mi + 1}.{li + 1} {l.title || `New ${config.label}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </aside>

        {/* Center: editor */}
        <main style={{ flex: 1, overflowY: 'auto', background: 'var(--color-bg-secondary)', padding: 'var(--space-6)' }}>
          {!activeLesson ? (
            <div style={{ textAlign: 'center', padding: 'var(--space-10)', color: 'var(--color-text-tertiary)' }}>
              <FileText size={40} style={{ margin: '0 auto var(--space-3)' }} />
              <p>Select a lesson to edit</p>
            </div>
          ) : (
            <div style={{ maxWidth: '720px', margin: '0 auto' }}>
              {/* Lesson header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {activeModule?.title} · {LESSON_TYPE_CONFIG[activeLesson.type].label}
                </span>
                <div style={{ flex: 1 }} />
                <button
                  type="button"
                  onClick={() => onPreviewLesson(activeLesson.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: 'var(--space-2) var(--space-3)',
                    background: 'var(--color-bg-primary)',
                    color: 'var(--color-text-secondary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 'var(--font-weight-semibold)',
                  }}
                >
                  <Eye size={13} /> Preview this lesson
                </button>
              </div>

              <input
                type="text"
                value={activeLesson.title}
                onChange={(e) => updateLesson(activeLesson.id, { title: e.target.value })}
                placeholder="Lesson title"
                style={{
                  width: '100%',
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: 'var(--font-size-2xl)',
                  fontWeight: 'var(--font-weight-bold)',
                  color: 'var(--color-text-primary)',
                  marginBottom: 'var(--space-2)',
                }}
              />
              <textarea
                value={activeLesson.description}
                onChange={(e) => updateLesson(activeLesson.id, { description: e.target.value })}
                placeholder="Short description..."
                rows={2}
                style={{
                  width: '100%',
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)',
                  resize: 'none',
                  marginBottom: 'var(--space-5)',
                  fontFamily: 'inherit',
                }}
              />

              {/* Type-specific editor */}
              <LessonEditorByType lesson={activeLesson} />
            </div>
          )}
        </main>

        {/* Right: lesson settings */}
        {activeLesson && <LessonSettingsPanel lesson={activeLesson} />}
      </div>

      <StageFooter
        onBack={onBack}
        onNext={() => { markStageComplete('content'); onNext(); }}
      />
    </div>
  );
}

// ─── Lesson editor dispatcher ────────────────────────────────

function LessonEditorByType({ lesson }: { lesson: Lesson }) {
  switch (lesson.type) {
    case 'text':       return <TextEditor lesson={lesson} />;
    case 'video':      return <VideoEditor lesson={lesson} />;
    case 'quiz':       return <QuizEditor lesson={lesson} />;
    case 'assignment': return <AssignmentEditor lesson={lesson} />;
    case 'resource':   return <ResourceEditor lesson={lesson} />;
    case 'live':       return <LiveEditor lesson={lesson} />;
  }
}

function TextEditor({ lesson }: { lesson: Lesson }) {
  const { updateLessonBlocks } = useCourseDraft();
  const blocks = lesson.textBlocks || [];

  const addBlock = (kind: ContentBlock['kind']) => {
    updateLessonBlocks(lesson.id, [...blocks, { id: 'b-' + Date.now(), kind, text: '' }]);
  };

  const updateBlock = (id: string, text: string) => {
    updateLessonBlocks(lesson.id, blocks.map((b) => b.id === id ? { ...b, text } : b));
  };

  const removeBlock = (id: string) => {
    updateLessonBlocks(lesson.id, blocks.filter((b) => b.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      {blocks.map((block) => (
        <div key={block.id} style={{
          display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-start',
          padding: 'var(--space-3)',
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
        }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--font-weight-semibold)', minWidth: '60px', paddingTop: '4px' }}>
            {block.kind}
          </span>
          <textarea
            value={block.text || ''}
            onChange={(e) => updateBlock(block.id, e.target.value)}
            rows={block.kind === 'paragraph' ? 3 : 1}
            placeholder={blockPlaceholder(block.kind)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: block.kind === 'heading' ? 'var(--font-size-lg)' : 'var(--font-size-sm)',
              fontWeight: block.kind === 'heading' ? 'var(--font-weight-bold)' : 'var(--font-weight-regular)',
              color: 'var(--color-text-primary)',
              resize: 'vertical',
              fontFamily: 'inherit',
              lineHeight: 1.6,
            }}
          />
          <button
            type="button"
            onClick={() => removeBlock(block.id)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '4px', display: 'flex' }}
          >
            <Trash2 size={13} />
          </button>
        </div>
      ))}

      {blocks.length === 0 && (
        <div style={{
          padding: 'var(--space-6)',
          textAlign: 'center',
          background: 'var(--color-bg-primary)',
          border: '1px dashed var(--color-border)',
          borderRadius: 'var(--radius-xl)',
        }}>
          <div style={{ fontSize: '28px', marginBottom: 'var(--space-2)' }}>📝</div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-3)' }}>
            Build this lesson with content blocks
          </p>
        </div>
      )}

      {/* Block insert bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {(['heading', 'paragraph', 'bullet', 'callout', 'code', 'image', 'divider'] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            onClick={() => addBlock(kind)}
            style={{
              padding: '6px 10px',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-secondary)',
              textTransform: 'capitalize',
              display: 'flex', alignItems: 'center', gap: '4px',
            }}
          >
            <Plus size={11} /> {kind}
          </button>
        ))}
      </div>
    </div>
  );
}

function blockPlaceholder(kind: ContentBlock['kind']): string {
  return {
    heading: 'Heading',
    paragraph: 'Write a paragraph...',
    bullet: 'Bullet point',
    callout: 'Callout — e.g., a tip or warning',
    code: '// code snippet',
    image: 'Image URL',
    divider: '',
  }[kind];
}

function VideoEditor({ lesson }: { lesson: Lesson }) {
  const { updateLesson } = useCourseDraft();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <div style={{
        background: 'var(--color-bg-primary)',
        border: '1px dashed var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-8)',
        textAlign: 'center',
      }}>
        <Upload size={32} style={{ color: 'var(--color-text-tertiary)', margin: '0 auto var(--space-3)' }} />
        <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-2)' }}>
          Upload a video
        </h3>
        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          MP4 or WebM up to 2 GB · or paste a URL below
        </p>
        <input
          type="text"
          value={lesson.videoUrl || ''}
          onChange={(e) => updateLesson(lesson.id, { videoUrl: e.target.value })}
          placeholder="https://... (YouTube, Vimeo, direct MP4)"
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: 'var(--space-3)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            outline: 'none',
            fontSize: 'var(--font-size-sm)',
          }}
        />
      </div>

      {lesson.videoUrl && (
        <div style={{
          padding: 'var(--space-3)',
          background: '#D1FAE5',
          color: 'var(--color-green)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-xs)',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <CheckCircle2 size={13} /> Video source saved
        </div>
      )}

      <div>
        <label style={labelStyle}>Transcript (optional)</label>
        <textarea
          value={lesson.transcript || ''}
          onChange={(e) => updateLesson(lesson.id, { transcript: e.target.value })}
          placeholder="Paste or auto-generate a transcript"
          rows={4}
          style={{
            width: '100%',
            marginTop: '6px',
            padding: 'var(--space-3)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            outline: 'none',
            fontSize: 'var(--font-size-sm)',
            resize: 'vertical',
            fontFamily: 'inherit',
          }}
        />
      </div>
    </div>
  );
}

function QuizEditor({ lesson }: { lesson: Lesson }) {
  const { updateQuizQuestions, updateLesson } = useCourseDraft();
  const questions = lesson.quizQuestions || [];

  const addQuestion = () => {
    updateQuizQuestions(lesson.id, [
      ...questions,
      { id: 'q-' + Date.now(), prompt: '', type: 'mcq', options: ['', '', '', ''], correctIndex: 0 },
    ]);
  };

  const updateQ = (id: string, patch: Partial<QuizQuestion>) => {
    updateQuizQuestions(lesson.id, questions.map((q) => q.id === id ? { ...q, ...patch } : q));
  };

  const removeQ = (id: string) => {
    updateQuizQuestions(lesson.id, questions.filter((q) => q.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
        padding: 'var(--space-3)',
        background: '#FEF3C7',
        borderRadius: 'var(--radius-md)',
      }}>
        <label style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-semibold)' }}>
          Passing score (%)
        </label>
        <input
          type="number"
          min={0}
          max={100}
          value={lesson.quizPassingScore || 70}
          onChange={(e) => updateLesson(lesson.id, { quizPassingScore: parseInt(e.target.value) || 0 })}
          style={{
            width: '60px',
            padding: '4px 8px',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-sm)',
            outline: 'none',
            fontSize: 'var(--font-size-sm)',
          }}
        />
      </div>

      {questions.map((q, qi) => (
        <div key={q.id} style={{
          padding: 'var(--space-4)',
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
            <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase' }}>
              Question {qi + 1}
            </span>
            <button type="button" onClick={() => removeQ(q.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 0, display: 'flex' }}>
              <Trash2 size={13} />
            </button>
          </div>
          <textarea
            value={q.prompt}
            onChange={(e) => updateQ(q.id, { prompt: e.target.value })}
            placeholder="Question prompt..."
            rows={2}
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-primary)',
              resize: 'vertical',
              fontFamily: 'inherit',
              marginBottom: 'var(--space-2)',
            }}
          />
          {q.options?.map((opt, oi) => (
            <label key={oi} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: '6px' }}>
              <input
                type="radio"
                name={q.id}
                checked={q.correctIndex === oi}
                onChange={() => updateQ(q.id, { correctIndex: oi })}
              />
              <input
                type="text"
                value={opt}
                onChange={(e) => {
                  const opts = [...(q.options || [])];
                  opts[oi] = e.target.value;
                  updateQ(q.id, { options: opts });
                }}
                placeholder={`Option ${oi + 1}`}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  outline: 'none',
                  fontSize: 'var(--font-size-xs)',
                }}
              />
            </label>
          ))}
        </div>
      ))}

      <button type="button" onClick={addQuestion} style={{
        padding: 'var(--space-3)',
        background: 'var(--color-bg-primary)',
        border: '1px dashed var(--color-border)',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        color: 'var(--color-text-secondary)',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-semibold)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
      }}>
        <Plus size={14} /> Add Question
      </button>
    </div>
  );
}

function AssignmentEditor({ lesson }: { lesson: Lesson }) {
  const { updateLesson } = useCourseDraft();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <div>
        <label style={labelStyle}>Prompt</label>
        <textarea
          value={lesson.assignmentPrompt || ''}
          onChange={(e) => updateLesson(lesson.id, { assignmentPrompt: e.target.value })}
          placeholder="What should learners do? E.g., 'Build a 30-minute lesson plan using AI prompts.'"
          rows={5}
          style={{ ...textareaStyle, marginTop: '6px' }}
        />
      </div>
      <div>
        <label style={labelStyle}>Rubric</label>
        <textarea
          value={lesson.assignmentRubric || ''}
          onChange={(e) => updateLesson(lesson.id, { assignmentRubric: e.target.value })}
          placeholder="How will submissions be evaluated?"
          rows={4}
          style={{ ...textareaStyle, marginTop: '6px' }}
        />
      </div>
    </div>
  );
}

function ResourceEditor({ lesson }: { lesson: Lesson }) {
  const { updateLesson } = useCourseDraft();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <div>
        <label style={labelStyle}>Resource URL</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
          <Link2 size={16} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
          <input
            type="text"
            value={lesson.resourceUrl || ''}
            onChange={(e) => updateLesson(lesson.id, { resourceUrl: e.target.value })}
            placeholder="https://... or uploaded file URL"
            style={{ ...inputStyle, flex: 1 }}
          />
        </div>
      </div>
      <div>
        <label style={labelStyle}>Display name</label>
        <input
          type="text"
          value={lesson.resourceName || ''}
          onChange={(e) => updateLesson(lesson.id, { resourceName: e.target.value })}
          placeholder="e.g., Lesson plan template (PDF)"
          style={{ ...inputStyle, marginTop: '6px' }}
        />
      </div>
    </div>
  );
}

function LiveEditor({ lesson }: { lesson: Lesson }) {
  const { updateLesson } = useCourseDraft();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <div>
        <label style={labelStyle}>Scheduled date & time</label>
        <input
          type="datetime-local"
          value={lesson.liveDateTime || ''}
          onChange={(e) => updateLesson(lesson.id, { liveDateTime: e.target.value })}
          style={{ ...inputStyle, marginTop: '6px' }}
        />
      </div>
      <div>
        <label style={labelStyle}>Meeting URL</label>
        <input
          type="text"
          value={lesson.liveMeetingUrl || ''}
          onChange={(e) => updateLesson(lesson.id, { liveMeetingUrl: e.target.value })}
          placeholder="https://zoom.us/... or https://meet.google.com/..."
          style={{ ...inputStyle, marginTop: '6px' }}
        />
      </div>
    </div>
  );
}

// ─── Lesson settings panel ────────────────────────────────────

function LessonSettingsPanel({ lesson }: { lesson: Lesson }) {
  const { updateLesson } = useCourseDraft();
  return (
    <aside style={{
      width: '260px',
      minWidth: '260px',
      background: 'var(--color-bg-primary)',
      borderLeft: '1px solid var(--color-border)',
      overflowY: 'auto',
      padding: 'var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
    }}>
      <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)' }}>
        Lesson Settings
      </div>

      <div>
        <label style={labelStyle}>Duration (minutes)</label>
        <input
          type="number"
          min={0}
          value={lesson.durationMinutes || ''}
          onChange={(e) => updateLesson(lesson.id, { durationMinutes: parseInt(e.target.value) || 0 })}
          placeholder="0"
          style={{ ...inputStyle, marginTop: '6px' }}
        />
      </div>

      <label style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
        padding: 'var(--space-3)',
        background: 'var(--color-bg-tertiary)',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
      }}>
        <input
          type="checkbox"
          checked={lesson.isFreePreview}
          onChange={(e) => updateLesson(lesson.id, { isFreePreview: e.target.checked })}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            Free preview
          </div>
          <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>
            Non-enrolled learners can view this lesson
          </div>
        </div>
      </label>

      {/* AI assist */}
      <div style={{
        padding: 'var(--space-3)',
        background: 'linear-gradient(135deg, rgba(100, 102, 233, 0.1), rgba(202, 72, 165, 0.1))',
        border: '1px solid rgba(100, 102, 233, 0.2)',
        borderRadius: 'var(--radius-md)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: 'var(--space-2)' }}>
          <Sparkles size={13} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: '11px', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            AI Assist
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {['Summarize', 'Improve writing', 'Generate quiz', 'Translate'].map((a) => (
            <button
              key={a}
              type="button"
              style={{
                padding: '6px 10px',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                fontSize: '11px',
                color: 'var(--color-text-secondary)',
                textAlign: 'left',
              }}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

// ─── Helpers ──────────────────────────────────────────────────

function lessonHasContent(l: Lesson): boolean {
  if (l.type === 'text') return (l.textBlocks?.length || 0) > 0;
  if (l.type === 'video') return !!l.videoUrl;
  if (l.type === 'quiz') return (l.quizQuestions?.length || 0) > 0;
  if (l.type === 'assignment') return !!l.assignmentPrompt;
  if (l.type === 'resource') return !!l.resourceUrl;
  if (l.type === 'live') return !!l.liveDateTime;
  return false;
}

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--font-size-xs)',
  fontWeight: 'var(--font-weight-semibold)',
  color: 'var(--color-text-primary)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: 'var(--space-2) var(--space-3)',
  background: 'var(--color-bg-primary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  fontSize: 'var(--font-size-xs)',
  color: 'var(--color-text-primary)',
  outline: 'none',
};

const textareaStyle: React.CSSProperties = {
  width: '100%',
  padding: 'var(--space-3)',
  background: 'var(--color-bg-primary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  fontSize: 'var(--font-size-sm)',
  color: 'var(--color-text-primary)',
  outline: 'none',
  resize: 'vertical',
  fontFamily: 'inherit',
};
