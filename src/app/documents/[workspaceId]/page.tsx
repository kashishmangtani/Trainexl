'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { DocumentsProvider } from '@/lib/documents/context';
import SourcesPanel from '@/components/documents/panels/SourcesPanel';
import DocumentEditorPanel from '@/components/documents/panels/DocumentEditorPanel';
import AIStudioPanel from '@/components/documents/panels/AIStudioPanel';
import NewDocumentPopup from '@/components/documents/workspace/NewDocumentPopup';

export default function WorkspacePage() {
  const searchParams = useSearchParams();
  const isNew = searchParams.get('new') === '1';
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    if (isNew) {
      setPopupOpen(true);
    }
  }, [isNew]);

  return (
    <DocumentsProvider>
      <div
        style={{
          display: 'flex',
          height: 'calc(100vh - var(--space-10) - var(--space-10))',
          margin: 'calc(-1 * var(--space-10)) calc(-1 * var(--grid-margin))',
          background: 'var(--color-bg-primary)',
          borderRadius: 0,
          overflow: 'hidden',
        }}
      >
        {/* Left Panel — Sources */}
        <SourcesPanel />

        {/* Center Panel — Document Editor */}
        <DocumentEditorPanel />

        {/* Right Panel — AI Studio */}
        <AIStudioPanel />
      </div>

      {/* New Document Popup — opens on first load when ?new=1 */}
      <NewDocumentPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </DocumentsProvider>
  );
}
