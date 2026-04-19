'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { X, ImageIcon, Upload, Users, Plus, Tag } from 'lucide-react';
import Link from 'next/link';
import { projectsData } from '@/lib/mock-data';

export default function ProjectCreatePage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnailColor, setThumbnailColor] = useState('linear-gradient(135deg, #6466E9, #CA48A5)');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [selectedCollaborators, setSelectedCollaborators] = useState<Set<string>>(new Set());

  const gradients = [
    'linear-gradient(135deg, #6466E9, #CA48A5)',
    'linear-gradient(135deg, #F3B33E, #DC4838)',
    'linear-gradient(135deg, #64D990, #57A9DC)',
    'linear-gradient(135deg, #DC4838, #CA48A5)',
    'linear-gradient(135deg, #57A9DC, #6466E9)',
    'linear-gradient(135deg, #CA48A5, #6466E9)',
  ];

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag));

  const toggleCollaborator = (id: string) => {
    setSelectedCollaborators((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleCreate = () => {
    router.push('/projects/proj-1');
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column', background: 'var(--color-bg-secondary)' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
        background: 'var(--color-bg-primary)', borderBottom: '2px solid var(--color-primary)', flexShrink: 0,
      }}>
        <Link href="/projects" style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none', marginRight: 'var(--space-4)' }}>
          <X size={20} />
        </Link>
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Create New Project
        </span>
        <div style={{ flex: 1 }} />
        <button type="button" onClick={handleCreate} disabled={!name.trim()} style={{
          height: '36px', padding: '0 var(--space-5)',
          background: name.trim() ? 'var(--color-primary)' : 'var(--color-border)',
          border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: name.trim() ? 'pointer' : 'not-allowed',
        }}>
          Create Project
        </button>
      </header>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', padding: 'var(--space-8) var(--space-6)' }}>
          {/* Thumbnail */}
          <div style={{ position: 'relative', width: '100%', height: '160px', background: thumbnailColor, borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-6)' }}>
            <div style={{ position: 'absolute', bottom: 'var(--space-3)', right: 'var(--space-3)', display: 'flex', gap: 'var(--space-2)' }}>
              {gradients.map((g, i) => (
                <button key={i} type="button" onClick={() => setThumbnailColor(g)} style={{
                  width: '24px', height: '24px', borderRadius: 'var(--radius-full)',
                  background: g, border: thumbnailColor === g ? '2px solid white' : '1px solid rgba(255,255,255,0.3)',
                  cursor: 'pointer', boxShadow: 'var(--shadow-sm)',
                }} />
              ))}
            </div>
          </div>

          {/* Name */}
          <div style={{ marginBottom: 'var(--space-5)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
              Project Name
            </label>
            <input
              type="text"
              placeholder="Enter project name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%', height: '44px', padding: '0 var(--space-4)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)',
                background: 'var(--color-bg-primary)', outline: 'none',
              }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: 'var(--space-5)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
              Description
            </label>
            <textarea
              placeholder="Describe your project..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: '100%', height: '100px', padding: 'var(--space-3) var(--space-4)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)',
                background: 'var(--color-bg-primary)', outline: 'none', resize: 'vertical', fontFamily: 'inherit',
              }}
            />
          </div>

          {/* Tags */}
          <div style={{ marginBottom: 'var(--space-5)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
              Category / Tags
            </label>
            <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-2)' }}>
              {tags.map((tag) => (
                <span key={tag} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
                  padding: '4px 10px', background: 'var(--color-primary-light)', borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-medium)',
                }}>
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', padding: 0, display: 'flex' }}>
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <input
                type="text"
                placeholder="Add a tag..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                style={{
                  flex: 1, height: '36px', padding: '0 var(--space-3)',
                  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none',
                }}
              />
              <button type="button" onClick={addTag} style={{
                height: '36px', padding: '0 var(--space-3)', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
                fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
              }}>
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Collaborators */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
              Team / Collaborators
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {projectsData.collaborators.map((c) => {
                const isSelected = selectedCollaborators.has(c.id);
                return (
                  <button key={c.id} type="button" onClick={() => toggleCollaborator(c.id)} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                    padding: 'var(--space-3) var(--space-4)',
                    background: isSelected ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)', cursor: 'pointer', textAlign: 'left',
                  }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-full)', background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-on-primary)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', flexShrink: 0 }}>
                      {c.initials}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>{c.name}</div>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{c.email}</div>
                    </div>
                    <div style={{
                      width: '18px', height: '18px', borderRadius: 'var(--radius-sm)',
                      border: isSelected ? 'none' : '2px solid var(--color-border)',
                      background: isSelected ? 'var(--color-primary)' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      {isSelected && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
