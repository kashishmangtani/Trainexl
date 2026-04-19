'use client';

import { useState } from 'react';
import { Flag, GripVertical, Edit3, Trash2, Plus, Check, X } from 'lucide-react';
import { learningPathData } from '@/lib/mock-data';
import SelectFromLibraryModal from './SelectFromLibraryModal';

interface ContentItem {
  id: string;
  title: string;
  description: string;
  status: string;
  chapters: string;
  date: string;
  color: string;
}

interface Stage {
  id: string;
  name: string;
  items: ContentItem[];
}

interface AddContentStepProps {
  stages: Stage[];
  onStagesChange: (stages: Stage[]) => void;
}

export default function AddContentStep({ stages, onStagesChange }: AddContentStepProps) {
  const [addingStage, setAddingStage] = useState(false);
  const [newStageName, setNewStageName] = useState('');
  const [libraryModalOpen, setLibraryModalOpen] = useState(false);
  const [activeStageId, setActiveStageId] = useState<string | null>(null);

  const handleAddStageConfirm = () => {
    if (newStageName.trim()) {
      onStagesChange([
        ...stages,
        { id: 'stage-' + Date.now(), name: newStageName.trim(), items: [] },
      ]);
      setNewStageName('');
      setAddingStage(false);
    }
  };

  const handleDeleteStage = (stageId: string) => {
    onStagesChange(stages.filter((s) => s.id !== stageId));
  };

  const handleDeleteItem = (stageId: string, itemId: string) => {
    onStagesChange(
      stages.map((s) =>
        s.id === stageId ? { ...s, items: s.items.filter((i) => i.id !== itemId) } : s
      )
    );
  };

  const handleOpenLibrary = (stageId: string) => {
    setActiveStageId(stageId);
    setLibraryModalOpen(true);
  };

  const handleAddFromLibrary = (items: { id: string; name: string; description: string; status: string; chapters: string; date: string; color: string }[]) => {
    if (!activeStageId) return;
    const newItems: ContentItem[] = items.map((item) => ({
      id: item.id + '-' + Date.now(),
      title: item.name,
      description: item.description,
      status: item.status,
      chapters: item.chapters,
      date: item.date,
      color: item.color,
    }));
    onStagesChange(
      stages.map((s) =>
        s.id === activeStageId ? { ...s, items: [...s.items, ...newItems] } : s
      )
    );
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: 'var(--space-6)' }}>
      {stages.map((stage) => (
        <div key={stage.id} style={{ marginBottom: 'var(--space-6)' }}>
          {/* Stage header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
            <Flag size={16} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', flex: 1 }}>
              {stage.name}
            </span>
            {stages.length > 1 && (
              <button
                type="button"
                onClick={() => handleDeleteStage(stage.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 'var(--space-1)', display: 'flex' }}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {stage.items.map((item, idx) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-3) var(--space-4)',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                {/* Drag handle */}
                <GripVertical size={16} style={{ color: 'var(--color-text-tertiary)', cursor: 'grab', marginTop: '4px' }} />

                {/* Number */}
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', minWidth: '20px', marginTop: '2px' }}>
                  {idx + 1}
                </span>

                {/* Color dot */}
                <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-lg)', background: item.color, flexShrink: 0 }} />

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.title}
                    </span>
                    <span style={{
                      padding: '2px 6px', borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
                      background: item.status === 'Draft' ? 'var(--color-amber)' : 'var(--color-green)',
                      color: 'var(--color-text-on-primary)',
                      flexShrink: 0,
                    }}>
                      {item.status}
                    </span>
                  </div>
                  {item.description && (
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.description}
                    </div>
                  )}
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-1)' }}>
                    {item.chapters} · {item.date}
                  </div>
                </div>

                {/* Actions */}
                <Edit3 size={14} style={{ color: 'var(--color-text-tertiary)', cursor: 'pointer', marginTop: '4px' }} />
                <button
                  type="button"
                  onClick={() => handleDeleteItem(stage.id, item.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 0, display: 'flex', marginTop: '4px' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Add content to stage button */}
          <button
            type="button"
            onClick={() => handleOpenLibrary(stage.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-3)',
              border: 'none',
              background: 'none',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-primary)',
              cursor: 'pointer',
              marginTop: 'var(--space-2)',
              fontWeight: 'var(--font-weight-medium)',
            }}
          >
            <Plus size={14} /> Add Content
          </button>
        </div>
      ))}

      {/* Add stage */}
      {addingStage ? (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          padding: 'var(--space-3) var(--space-4)',
          border: '1px dashed var(--color-primary)',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--color-primary-light)',
        }}>
          <Flag size={16} style={{ color: 'var(--color-primary)' }} />
          <input
            type="text"
            autoFocus
            placeholder="New Stage"
            value={newStageName}
            onChange={(e) => setNewStageName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddStageConfirm();
              if (e.key === 'Escape') { setAddingStage(false); setNewStageName(''); }
            }}
            style={{
              flex: 1, border: 'none', outline: 'none', background: 'transparent',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)',
            }}
          />
          <button type="button" onClick={handleAddStageConfirm} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', display: 'flex', padding: 'var(--space-1)' }}>
            <Check size={16} />
          </button>
          <button type="button" onClick={() => { setAddingStage(false); setNewStageName(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', display: 'flex', padding: 'var(--space-1)' }}>
            <X size={16} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAddingStage(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            padding: 'var(--space-3) var(--space-4)',
            border: '1px dashed var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-primary)',
            cursor: 'pointer',
            width: '100%',
            justifyContent: 'center',
          }}
        >
          <Plus size={14} /> Add Stage
        </button>
      )}

      {/* Select from Library Modal */}
      <SelectFromLibraryModal
        open={libraryModalOpen}
        onClose={() => setLibraryModalOpen(false)}
        onAdd={handleAddFromLibrary}
        library={learningPathData.contentLibrary as any}
      />
    </div>
  );
}
