'use client';

import { useState } from 'react';
import {
  Plus, Trash2, GripVertical, ChevronDown, ChevronRight,
  Video, FileText, HelpCircle, Paperclip, Radio, PenLine, Clock, Sparkles, X,
} from 'lucide-react';
import { useCourseDraft } from '@/lib/course-create/context';
import { LESSON_TYPE_CONFIG } from '@/lib/course-create/types';
import type { LessonType } from '@/lib/course-create/types';
import { StageFooter } from './Stepper';

const TEMPLATES = [
  { id: 'blank', name: 'Blank', emoji: '📋', modules: 0, lessons: 0, description: 'Start from scratch' },
  { id: 'onboarding', name: 'Onboarding (8 steps)', emoji: '🚀', modules: 4, lessons: 8, description: 'New-hire style onboarding' },
  { id: 'skill', name: 'Skill Mastery (6 modules)', emoji: '🎯', modules: 6, lessons: 18, description: 'Beginner → Advanced journey' },
  { id: 'cohort', name: 'Cohort Bootcamp (12 weeks)', emoji: '👥', modules: 12, lessons: 36, description: 'Weekly milestones with live sessions' },
  { id: 'compliance', name: 'Compliance (4 modules)', emoji: '⚖️', modules: 4, lessons: 6, description: 'Required regulatory training' },
];

export default function CurriculumStage({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const {
    draft, addModule, updateModule, removeModule, reorderModules,
    addLesson, updateLesson, removeLesson, reorderLessons,
    getSortedModules, getLessonsForModule, markStageComplete,
  } = useCourseDraft();

  const [showTemplates, setShowTemplates] = useState(draft.modules.length === 0);
  const [expandedTypeMenu, setExpandedTypeMenu] = useState<string | null>(null);
  const [dragState, setDragState] = useState<{ type: 'module' | 'lesson'; id: string; moduleId?: string } | null>(null);

  const modules = getSortedModules();

  const applyTemplate = (tplId: string) => {
    setShowTemplates(false);
    if (tplId === 'blank') {
      addModule('Introduction');
      return;
    }
    const tpl = TEMPLATES.find((t) => t.id === tplId);
    if (!tpl) return;
    // Generate modules & lessons
    const moduleNames = {
      onboarding: ['Welcome', 'Tools & Setup', 'Core Workflow', 'Wrap-up'],
      skill: ['Foundations', 'Core Concepts', 'Practice', 'Intermediate', 'Advanced', 'Mastery'],
      cohort: Array.from({ length: 12 }, (_, i) => `Week ${i + 1}`),
      compliance: ['Overview', 'Regulations', 'Procedures', 'Attestation'],
    }[tpl.id] || [];

    moduleNames.forEach((name) => addModule(name));
  };

  const canContinue = modules.length > 0 && modules.every((m) => getLessonsForModule(m.id).length > 0) && draft.lessons.every((l) => l.title.trim());

  // DnD handlers — module reordering
  const onModuleDragStart = (e: React.DragEvent, id: string) => {
    setDragState({ type: 'module', id });
    e.dataTransfer.effectAllowed = 'move';
  };

  const onModuleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!dragState || dragState.type !== 'module') return;
    if (dragState.id === targetId) return;
    const order = modules.map((m) => m.id);
    const fromIdx = order.indexOf(dragState.id);
    const toIdx = order.indexOf(targetId);
    order.splice(fromIdx, 1);
    order.splice(toIdx, 0, dragState.id);
    reorderModules(order);
    setDragState(null);
  };

  // Lesson reordering within module
  const onLessonDragStart = (e: React.DragEvent, id: string, moduleId: string) => {
    setDragState({ type: 'lesson', id, moduleId });
    e.dataTransfer.effectAllowed = 'move';
    e.stopPropagation();
  };

  const onLessonDrop = (e: React.DragEvent, targetId: string, moduleId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!dragState || dragState.type !== 'lesson') return;
    if (dragState.moduleId !== moduleId) return;
    if (dragState.id === targetId) return;
    const lessons = getLessonsForModule(moduleId).map((l) => l.id);
    const fromIdx = lessons.indexOf(dragState.id);
    const toIdx = lessons.indexOf(targetId);
    lessons.splice(fromIdx, 1);
    lessons.splice(toIdx, 0, dragState.id);
    reorderLessons(moduleId, lessons);
    setDragState(null);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-8) var(--space-6)' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 'var(--space-6)', gap: 'var(--space-4)' }}>
            <div>
              <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
                Build your curriculum
              </h1>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
                Organize your course into modules, then add lessons to each. Drag to reorder.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTemplates(true)}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: 'var(--space-2) var(--space-3)',
                background: 'var(--color-bg-primary)',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-primary)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 'var(--font-weight-semibold)',
                flexShrink: 0,
              }}
            >
              <Sparkles size={13} /> Use a template
            </button>
          </div>

          {/* Empty state */}
          {modules.length === 0 && !showTemplates && (
            <div style={emptyStateStyle}>
              <div style={{ fontSize: '48px', marginBottom: 'var(--space-3)' }}>📚</div>
              <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-2)' }}>
                Your course is empty
              </h3>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-4)' }}>
                Start by adding your first module — e.g., "Introduction"
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center' }}>
                <button type="button" onClick={() => addModule('Introduction')} style={primaryBtn}>
                  <Plus size={14} /> Add Module
                </button>
                <button type="button" onClick={() => setShowTemplates(true)} style={ghostBtn}>
                  Use Template
                </button>
              </div>
            </div>
          )}

          {/* Modules */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {modules.map((module, idx) => {
              const lessons = getLessonsForModule(module.id);
              const isDragTarget = dragState?.type === 'module' && dragState.id !== module.id;

              return (
                <div
                  key={module.id}
                  draggable
                  onDragStart={(e) => onModuleDragStart(e, module.id)}
                  onDragOver={(e) => { if (isDragTarget) { e.preventDefault(); } }}
                  onDrop={(e) => onModuleDrop(e, module.id)}
                  style={{
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)',
                    overflow: 'hidden',
                  }}
                >
                  {/* Module header */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                    padding: 'var(--space-3) var(--space-4)',
                    background: 'var(--color-bg-secondary)',
                    borderBottom: '1px solid var(--color-border)',
                  }}>
                    <GripVertical size={16} style={{ color: 'var(--color-text-tertiary)', cursor: 'grab' }} />
                    <button
                      type="button"
                      onClick={() => updateModule(module.id, { isCollapsed: !module.isCollapsed })}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px', color: 'var(--color-text-secondary)' }}
                    >
                      {module.isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                    </button>
                    <span style={{
                      fontSize: '10px',
                      color: 'var(--color-text-tertiary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      fontWeight: 'var(--font-weight-semibold)',
                      minWidth: '72px',
                    }}>
                      Module {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={module.title}
                      onChange={(e) => updateModule(module.id, { title: e.target.value })}
                      placeholder="Module title"
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        background: 'transparent',
                        fontSize: 'var(--font-size-base)',
                        fontWeight: 'var(--font-weight-semibold)',
                        color: 'var(--color-text-primary)',
                      }}
                    />
                    <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
                      {lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}
                    </span>
                    <button
                      type="button"
                      onClick={() => { if (confirm(`Delete module "${module.title}"? All lessons inside will be removed.`)) removeModule(module.id); }}
                      title="Delete module"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '4px', display: 'flex' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Module body */}
                  {!module.isCollapsed && (
                    <div style={{ padding: 'var(--space-3) var(--space-4)' }}>
                      {/* Description */}
                      <input
                        type="text"
                        value={module.description}
                        onChange={(e) => updateModule(module.id, { description: e.target.value })}
                        placeholder="Module description (optional)"
                        style={{
                          width: '100%',
                          border: 'none',
                          outline: 'none',
                          background: 'transparent',
                          fontSize: 'var(--font-size-xs)',
                          color: 'var(--color-text-secondary)',
                          marginBottom: lessons.length > 0 ? 'var(--space-3)' : 0,
                          padding: '6px 0',
                        }}
                      />

                      {/* Lessons */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: 'var(--space-2)' }}>
                        {lessons.map((lesson, li) => {
                          const config = LESSON_TYPE_CONFIG[lesson.type];
                          const isDropTarget = dragState?.type === 'lesson' && dragState.moduleId === module.id && dragState.id !== lesson.id;

                          return (
                            <div
                              key={lesson.id}
                              draggable
                              onDragStart={(e) => onLessonDragStart(e, lesson.id, module.id)}
                              onDragOver={(e) => { if (isDropTarget) { e.preventDefault(); } }}
                              onDrop={(e) => onLessonDrop(e, lesson.id, module.id)}
                              style={{
                                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                                padding: '8px 10px',
                                background: 'var(--color-bg-secondary)',
                                border: '1px solid var(--color-border-subtle)',
                                borderRadius: 'var(--radius-md)',
                              }}
                            >
                              <GripVertical size={14} style={{ color: 'var(--color-text-tertiary)', cursor: 'grab' }} />
                              <div style={{
                                width: '22px', height: '22px',
                                borderRadius: 'var(--radius-sm)',
                                background: `${config.color}15`,
                                color: config.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '12px',
                                flexShrink: 0,
                              }}>
                                {config.icon}
                              </div>
                              <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', minWidth: '36px' }}>{idx + 1}.{li + 1}</span>
                              <input
                                type="text"
                                value={lesson.title}
                                onChange={(e) => updateLesson(lesson.id, { title: e.target.value })}
                                placeholder={`New ${config.label} title`}
                                style={{
                                  flex: 1,
                                  border: 'none',
                                  outline: 'none',
                                  background: 'transparent',
                                  fontSize: 'var(--font-size-sm)',
                                  color: 'var(--color-text-primary)',
                                }}
                              />
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
                                <Clock size={11} />
                                <input
                                  type="number"
                                  min={0}
                                  value={lesson.durationMinutes || ''}
                                  onChange={(e) => updateLesson(lesson.id, { durationMinutes: parseInt(e.target.value) || 0 })}
                                  placeholder="0"
                                  style={{
                                    width: '40px',
                                    border: 'none',
                                    outline: 'none',
                                    background: 'transparent',
                                    textAlign: 'center',
                                    color: 'var(--color-text-secondary)',
                                    fontSize: '11px',
                                  }}
                                />
                                <span>min</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeLesson(lesson.id)}
                                title="Delete lesson"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '4px', display: 'flex' }}
                              >
                                <X size={13} />
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {/* Add lesson — expandable type menu */}
                      <div style={{ position: 'relative' }}>
                        <button
                          type="button"
                          onClick={() => setExpandedTypeMenu(expandedTypeMenu === module.id ? null : module.id)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            padding: '8px 12px',
                            background: 'transparent',
                            border: '1px dashed var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontSize: 'var(--font-size-xs)',
                            color: 'var(--color-text-secondary)',
                            width: '100%',
                            justifyContent: 'center',
                          }}
                        >
                          <Plus size={14} /> Add Lesson
                        </button>
                        {expandedTypeMenu === module.id && (
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(6, 1fr)',
                            gap: '6px',
                            marginTop: '6px',
                            padding: 'var(--space-2)',
                            background: 'var(--color-bg-tertiary)',
                            borderRadius: 'var(--radius-md)',
                          }}>
                            {(Object.entries(LESSON_TYPE_CONFIG) as [LessonType, typeof LESSON_TYPE_CONFIG[LessonType]][]).map(([type, config]) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => { addLesson(module.id, type); setExpandedTypeMenu(null); }}
                                title={config.description}
                                style={{
                                  padding: 'var(--space-2)',
                                  background: 'var(--color-bg-primary)',
                                  border: '1px solid var(--color-border)',
                                  borderRadius: 'var(--radius-sm)',
                                  cursor: 'pointer',
                                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.borderColor = config.color; }}
                                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; }}
                              >
                                <span style={{ fontSize: '18px' }}>{config.icon}</span>
                                <span style={{ fontSize: '10px', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{config.label}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Add Module button */}
          {modules.length > 0 && (
            <button
              type="button"
              onClick={() => addModule()}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--color-bg-primary)',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                color: 'var(--color-text-secondary)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
                width: '100%',
                justifyContent: 'center',
                marginTop: 'var(--space-3)',
              }}
            >
              <Plus size={14} /> Add Module
            </button>
          )}
        </div>
      </div>

      {/* Template modal */}
      {showTemplates && (
        <div
          onClick={() => modules.length > 0 && setShowTemplates(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: 'var(--space-6)',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '760px', width: '100%',
              background: 'var(--color-bg-primary)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-6)',
            }}
          >
            <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-2)' }}>
              Choose a starting point
            </h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-5)' }}>
              Templates give you a pre-built structure. You can edit everything.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)' }}>
              {TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => applyTemplate(tpl.id)}
                  style={{
                    padding: 'var(--space-4)',
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ fontSize: '28px', marginBottom: 'var(--space-2)' }}>{tpl.emoji}</div>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: '2px' }}>
                    {tpl.name}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>{tpl.description}</div>
                  {tpl.modules > 0 && (
                    <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)' }}>
                      {tpl.modules} modules · {tpl.lessons} lessons
                    </div>
                  )}
                </button>
              ))}
            </div>
            {modules.length > 0 && (
              <button
                type="button"
                onClick={() => setShowTemplates(false)}
                style={{
                  marginTop: 'var(--space-4)',
                  padding: 'var(--space-2) var(--space-4)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  fontSize: 'var(--font-size-sm)',
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      )}

      <StageFooter
        onBack={onBack}
        onNext={() => { markStageComplete('curriculum'); onNext(); }}
        disabled={!canContinue}
        disabledReason="Every module must have at least one lesson with a title"
      />
    </div>
  );
}

const emptyStateStyle: React.CSSProperties = {
  padding: 'var(--space-10)',
  textAlign: 'center',
  background: 'var(--color-bg-primary)',
  border: '1px dashed var(--color-border)',
  borderRadius: 'var(--radius-2xl)',
};

const primaryBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '6px',
  padding: 'var(--space-2) var(--space-4)',
  background: 'var(--color-primary)',
  color: 'white',
  border: 'none',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  fontSize: 'var(--font-size-sm)',
  fontWeight: 'var(--font-weight-semibold)',
};

const ghostBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '6px',
  padding: 'var(--space-2) var(--space-4)',
  background: 'var(--color-bg-primary)',
  color: 'var(--color-text-secondary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  fontSize: 'var(--font-size-sm)',
  fontWeight: 'var(--font-weight-semibold)',
};
