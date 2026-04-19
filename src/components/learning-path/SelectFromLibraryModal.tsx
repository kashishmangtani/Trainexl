'use client';

import { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, Filter, Search, X, FileText, Info } from 'lucide-react';

interface LibraryContentItem {
  id: string;
  name: string;
  type: 'content';
  description: string;
  status: string;
  chapters: string;
  date: string;
  color: string;
}

interface LibraryFolder {
  id: string;
  name: string;
  type: 'folder';
  children: LibraryContentItem[];
}

interface SelectFromLibraryModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (items: LibraryContentItem[]) => void;
  library: LibraryFolder[];
}

export default function SelectFromLibraryModal({ open, onClose, onAdd, library }: SelectFromLibraryModalProps) {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [selectedItems, setSelectedItems] = useState<LibraryContentItem[]>([]);
  const [search, setSearch] = useState('');

  if (!open) return null;

  const toggleFolder = (id: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleItem = (item: LibraryContentItem) => {
    setSelectedItems((prev) => {
      if (prev.some((i) => i.id === item.id)) {
        return prev.filter((i) => i.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const removeItem = (id: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleAdd = () => {
    onAdd(selectedItems);
    setSelectedItems([]);
    setExpandedFolders(new Set());
    setSearch('');
    onClose();
  };

  const handleCancel = () => {
    setSelectedItems([]);
    setSearch('');
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Backdrop */}
      <div onClick={handleCancel} style={{ position: 'absolute', inset: 0, background: 'rgba(0, 0, 0, 0.4)' }} />

      {/* Panel */}
      <div
        style={{
          position: 'relative',
          width: '800px',
          maxWidth: '90vw',
          maxHeight: '85vh',
          background: 'var(--color-bg-primary)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: 'var(--space-5) var(--space-6)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            Select from Library
          </h2>
          <button type="button" onClick={handleCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 'var(--space-1)', display: 'flex', alignItems: 'center' }}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: '400px' }}>
          {/* Left — Content tree */}
          <div style={{ flex: 1, padding: 'var(--space-4) var(--space-5)', overflowY: 'auto', borderRight: '1px solid var(--color-border-subtle)' }}>
            {/* Toolbar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', paddingBottom: 'var(--space-1)' }}>
                Content
              </span>
              <div style={{ flex: 1 }} />
              <div style={{ position: 'relative', width: '160px' }}>
                <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-tertiary)' }} />
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    width: '100%', height: '34px', paddingLeft: '32px', paddingRight: 'var(--space-2)',
                    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                    fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none',
                  }}
                />
              </div>
              <button type="button" style={{
                display: 'inline-flex', alignItems: 'center', gap: '4px',
                padding: '6px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', cursor: 'pointer',
                fontWeight: 'var(--font-weight-medium)',
              }}>
                <Filter size={12} /> Add Filter
              </button>
            </div>

            {/* Folder tree */}
            {library.map((folder) => {
              const isExpanded = expandedFolders.has(folder.id);
              const filteredChildren = folder.children.filter((c) =>
                c.name.toLowerCase().includes(search.toLowerCase())
              );
              if (search && filteredChildren.length === 0) return null;

              return (
                <div key={folder.id} style={{ marginBottom: 'var(--space-1)' }}>
                  <button
                    type="button"
                    onClick={() => toggleFolder(folder.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
                      padding: 'var(--space-2) var(--space-2)', background: 'none', border: 'none',
                      cursor: 'pointer', borderRadius: 'var(--radius-md)', textAlign: 'left',
                    }}
                  >
                    {isExpanded ? <ChevronDown size={16} style={{ color: 'var(--color-text-tertiary)' }} /> : <ChevronRight size={16} style={{ color: 'var(--color-text-tertiary)' }} />}
                    <div style={{
                      width: '28px', height: '28px', borderRadius: 'var(--radius-md)',
                      background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <Folder size={14} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>
                      {folder.name}
                    </span>
                  </button>

                  {isExpanded && filteredChildren.map((item) => {
                    const isSelected = selectedItems.some((s) => s.id === item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleItem(item)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 'var(--space-3)', width: '100%',
                          padding: 'var(--space-2) var(--space-2) var(--space-2) var(--space-8)',
                          background: isSelected ? 'var(--color-primary-light)' : 'none',
                          border: 'none', cursor: 'pointer', borderRadius: 'var(--radius-md)', textAlign: 'left',
                        }}
                      >
                        <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-md)', background: item.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {item.name}
                        </span>
                        <div style={{
                          width: '16px', height: '16px', borderRadius: 'var(--radius-sm)',
                          border: isSelected ? 'none' : '2px solid var(--color-border)',
                          background: isSelected ? 'var(--color-primary)' : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}>
                          {isSelected && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Right — Selected Content */}
          <div style={{ width: '260px', minWidth: '260px', padding: 'var(--space-4) var(--space-5)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)' }}>
              Selected Content {selectedItems.length > 0 && <span style={{ color: 'var(--color-primary)' }}>({selectedItems.length})</span>}
            </div>

            {selectedItems.length === 0 ? (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <FileText size={48} style={{ color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-3)' }} />
                <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1)' }}>No content</p>
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 0 }}>
                  Please choose the module you&apos;d like to add
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {selectedItems.map((item) => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg-secondary)' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: 'var(--radius-sm)', background: item.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </span>
                    <button type="button" onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 0, display: 'flex' }}>
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: 'var(--space-4) var(--space-6)',
          borderTop: '1px solid var(--color-border-subtle)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            <Info size={14} />
            Select at least 1 content to add to the learning path
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button type="button" onClick={handleCancel} style={{
              padding: 'var(--space-2) var(--space-5)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAdd}
              disabled={selectedItems.length === 0}
              style={{
                padding: 'var(--space-2) var(--space-5)', border: 'none', borderRadius: 'var(--radius-lg)',
                background: selectedItems.length === 0 ? 'var(--color-border)' : 'var(--color-primary)',
                fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-on-primary)', cursor: selectedItems.length === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
