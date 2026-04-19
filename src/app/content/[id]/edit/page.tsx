'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { courseEditorData } from '@/lib/mock-data';
import EditorHeader from '@/components/course-editor/EditorHeader';
import EditorSidebar from '@/components/course-editor/EditorSidebar';
import EditorThumbnail from '@/components/course-editor/EditorThumbnail';
import EditorToolbar from '@/components/course-editor/EditorToolbar';
import EditorContent from '@/components/course-editor/EditorContent';
import AIWritingMenu from '@/components/course-editor/AIWritingMenu';
import BlockInsertMenu from '@/components/course-editor/BlockInsertMenu';
import VersionHistoryPanel from '@/components/course-editor/VersionHistoryPanel';
import Modal from '@/components/shared/Modal';
import { Plus } from 'lucide-react';

export default function CourseEditorPage() {
  const params = useParams();
  const courseId = params.id as string;
  const d = courseEditorData;

  const [aiMenuOpen, setAiMenuOpen] = useState(false);
  const [blockMenuOpen, setBlockMenuOpen] = useState(false);
  const [versionPanelOpen, setVersionPanelOpen] = useState(false);
  const [restoreModalOpen, setRestoreModalOpen] = useState(false);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-primary)',
      }}
    >
      {/* Editor Header */}
      <EditorHeader
        courseId={courseId}
        editedDate={d.header.editedDate}
        breadcrumb={d.header.breadcrumb}
        docTitle={d.header.docTitle}
        collaborators={d.header.collaborators}
        onToggleVersionPanel={() => setVersionPanelOpen(!versionPanelOpen)}
      />

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Editor Sidebar — page tree */}
        <EditorSidebar pages={d.pages} />

        {/* Main editor area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Thumbnail */}
          <EditorThumbnail color={d.thumbnailColor} />

          {/* Toolbar with AI menu */}
          <div style={{ position: 'relative' }}>
            <EditorToolbar onAskAI={() => setAiMenuOpen(!aiMenuOpen)} />
            {aiMenuOpen && (
              <AIWritingMenu groups={d.aiMenuItems} onClose={() => setAiMenuOpen(false)} />
            )}
          </div>

          {/* Content area */}
          <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
            <EditorContent {...d.content} />

            {/* Block insert FAB */}
            <div style={{ position: 'absolute', right: 'var(--space-4)', top: 'var(--space-6)' }}>
              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={() => setBlockMenuOpen(!blockMenuOpen)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'var(--color-text-tertiary)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <Plus size={16} />
                </button>
                {blockMenuOpen && (
                  <BlockInsertMenu
                    media={d.blockTypes.media}
                    text={d.blockTypes.text}
                    onClose={() => setBlockMenuOpen(false)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Version History Panel */}
        {versionPanelOpen && (
          <VersionHistoryPanel
            entries={d.versionHistory.entries}
            historyVersions={d.versionHistory.historyVersions}
            onClose={() => setVersionPanelOpen(false)}
            onRestore={() => setRestoreModalOpen(true)}
          />
        )}
      </div>

      {/* Restore confirmation modal */}
      <Modal
        open={restoreModalOpen}
        onClose={() => setRestoreModalOpen(false)}
        title=""
        width="400px"
      >
        <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: 'var(--radius-xl)',
            background: 'var(--color-bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto var(--space-4)',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-secondary)" strokeWidth="1.5">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </div>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-6)', lineHeight: 'var(--line-height-relaxed)' }}>
            Restore to this history? This will replace current version.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => setRestoreModalOpen(false)}
              style={{
                padding: '10px 20px', background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)',
                color: 'var(--color-text-primary)', cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setRestoreModalOpen(false)}
              style={{
                padding: '10px 20px', background: 'var(--color-primary)',
                border: 'none', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-on-primary)', cursor: 'pointer',
              }}
            >
              Restore
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
