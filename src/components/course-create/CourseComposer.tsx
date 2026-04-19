'use client';

import { useState } from 'react';
import { X, ChevronLeft, Eye, Plus, ImageIcon, Move } from 'lucide-react';
import Link from 'next/link';
import EditorSidebar from '@/components/course-editor/EditorSidebar';
import EditorContent from '@/components/course-editor/EditorContent';
import EditorToolbar from '@/components/course-editor/EditorToolbar';
import AIWritingMenu from '@/components/course-editor/AIWritingMenu';
import BlockInsertMenu from '@/components/course-editor/BlockInsertMenu';
import { courseDetailData } from '@/lib/mock-data';
import type { Lesson } from '@/app/course/create/page';

interface CourseComposerProps {
  courseName: string;
  onCourseNameChange: (name: string) => void;
  lessons: Lesson[];
  onLessonsChange: (lessons: Lesson[]) => void;
  activeLessonId: string | null;
  onActiveLessonChange: (id: string) => void;
  onPublish: () => void;
  onBack: () => void;
}

export default function CourseComposer({
  courseName, onCourseNameChange, lessons, onLessonsChange,
  activeLessonId, onActiveLessonChange, onPublish, onBack,
}: CourseComposerProps) {
  const [aiMenuOpen, setAiMenuOpen] = useState(false);
  const [blockMenuOpen, setBlockMenuOpen] = useState(false);

  const activeLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];

  // Map lessons to EditorSidebar format
  const sidebarPages = [{
    id: 'course-pages',
    title: courseName || 'Untitled Course',
    chapters: lessons.length,
    active: true,
    children: lessons.map((l, i) => ({
      id: l.id,
      title: l.title || `Lesson ${i + 1}`,
      active: l.id === (activeLessonId || lessons[0]?.id),
    })),
  }];

  const handleLessonContentChange = (paragraphs: string[]) => {
    if (!activeLesson) return;
    onLessonsChange(
      lessons.map((l) => l.id === activeLesson.id ? { ...l, content: paragraphs } : l)
    );
  };

  const handleLessonTitleChange = (title: string) => {
    if (!activeLesson) return;
    onLessonsChange(
      lessons.map((l) => l.id === activeLesson.id ? { ...l, title } : l)
    );
  };

  const handleAddSection = () => {
    const newLesson: Lesson = {
      id: 'l' + Date.now(),
      title: '',
      description: '',
      topics: [],
      learningObjectives: [],
      sourceRef: '',
      content: [],
    };
    onLessonsChange([...lessons, newLesson]);
    onActiveLessonChange(newLesson.id);
  };

  // AI menu data
  const aiMenuItems = [
    { group: 'Write with AI', items: ['Continue writing', 'Improve writing', 'Fix Spelling and grammar', 'Make shorter', 'Make longer', 'Change tone'] },
    { group: null, items: ['Simplify'] },
    { group: 'Generate selection', items: ['Summarize', 'Translate'] },
  ];

  const blockTypes = {
    media: [
      { icon: 'Image', label: 'Image' },
      { icon: 'Video', label: 'Video' },
      { icon: 'File', label: 'File' },
      { icon: 'Figma', label: 'Figma' },
      { icon: 'HardDrive', label: 'Google Drive' },
      { icon: 'Code', label: 'Embed' },
      { icon: 'Minus', label: 'Divider' },
    ],
    text: [
      { icon: 'Heading1', label: 'Heading 1' },
      { icon: 'Heading2', label: 'Heading 2' },
      { icon: 'Heading3', label: 'Heading 3' },
      { icon: 'List', label: 'Bulleted List' },
      { icon: 'ListOrdered', label: 'Number List' },
      { icon: 'Quote', label: 'Quote' },
    ],
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top bar */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-4)',
        background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border)', flexShrink: 0,
      }}>
        <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: 'var(--space-2)', marginRight: 'var(--space-2)' }}>
          <ChevronLeft size={18} />
        </button>

        {/* Breadcrumb + title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            Edited just now
          </span>
          <span style={{ color: 'var(--color-text-tertiary)' }}>·</span>
          <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {courseName || 'Untitled Course'}
          </span>
        </div>

        {/* Collaborators */}
        <div style={{ display: 'flex', marginRight: 'var(--space-3)' }}>
          {['RF', 'AB'].map((initials, i) => (
            <div key={i} style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-full)', background: i === 0 ? 'var(--color-yellow)' : 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '10px', fontWeight: 'var(--font-weight-bold)', marginLeft: i > 0 ? '-6px' : '0', border: '2px solid var(--color-bg-primary)' }}>
              {initials}
            </div>
          ))}
        </div>

        {/* Preview */}
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
          padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
          fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', cursor: 'pointer',
          marginRight: 'var(--space-2)',
        }}>
          <Eye size={14} /> Preview
        </button>

        {/* Publish */}
        <button type="button" onClick={onPublish} style={{
          height: '36px', padding: '0 var(--space-5)',
          background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}>
          Publish
        </button>
      </header>

      {/* Body: sidebar + editor */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left sidebar */}
        <EditorSidebar
          pages={sidebarPages}
          activePageId={activeLessonId || lessons[0]?.id}
          onPageClick={onActiveLessonChange}
          onAddSection={handleAddSection}
        />

        {/* Main editor area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Thumbnail banner */}
          <div style={{
            height: '120px', background: 'linear-gradient(135deg, #7C8CF8, #A8D8FF, #FFD6A0)',
            position: 'relative', flexShrink: 0, display: 'flex', alignItems: 'flex-end',
            justifyContent: 'flex-end', padding: 'var(--space-3)',
          }}>
            <div style={{ position: 'absolute', top: 'var(--space-2)', right: 'var(--space-2)', display: 'flex', gap: 'var(--space-2)' }}>
              <button type="button" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', background: 'rgba(255,255,255,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
                <ImageIcon size={12} /> Update Thumbnail
              </button>
              <button type="button" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', background: 'rgba(255,255,255,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
                <Move size={12} /> Reposition
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <div style={{ position: 'relative' }}>
            <EditorToolbar onAskAI={() => setAiMenuOpen(!aiMenuOpen)} />
            {aiMenuOpen && (
              <div style={{ position: 'absolute', top: '100%', left: 'var(--space-4)', zIndex: 100 }}>
                <AIWritingMenu groups={aiMenuItems} onClose={() => setAiMenuOpen(false)} />
              </div>
            )}
          </div>

          {/* Content area */}
          <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
            {activeLesson ? (
              <EditorContent
                title={activeLesson.title}
                subtitle={activeLesson.description || 'Add a subtitle...'}
                paragraphs={activeLesson.content || []}
                editable
                onTitleChange={handleLessonTitleChange}
                onSubtitleChange={(desc) => {
                  onLessonsChange(lessons.map((l) => l.id === activeLesson.id ? { ...l, description: desc } : l));
                }}
                onParagraphsChange={handleLessonContentChange}
              />
            ) : (
              <div style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-tertiary)' }}>
                <p style={{ fontSize: 'var(--font-size-lg)', margin: '0 0 var(--space-2)' }}>No lessons yet</p>
                <p style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>Click &quot;Add section&quot; to create your first lesson.</p>
              </div>
            )}

            {/* Block insert FAB */}
            <div style={{ position: 'fixed', bottom: 'var(--space-6)', right: 'var(--space-6)', zIndex: 50 }}>
              <button
                type="button"
                onClick={() => setBlockMenuOpen(!blockMenuOpen)}
                style={{
                  width: '44px', height: '44px', borderRadius: 'var(--radius-full)',
                  background: 'var(--color-primary)', border: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', cursor: 'pointer', boxShadow: 'var(--shadow-xl)',
                }}
              >
                <Plus size={22} />
              </button>
              {blockMenuOpen && (
                <div style={{ position: 'absolute', bottom: '52px', right: 0, zIndex: 100 }}>
                  <BlockInsertMenu media={blockTypes.media} text={blockTypes.text} onClose={() => setBlockMenuOpen(false)} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
