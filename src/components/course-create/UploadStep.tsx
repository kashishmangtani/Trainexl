'use client';

import { useState, useRef } from 'react';
import { Upload, X, ChevronLeft, FileText, Video, Settings, Trash2, GripVertical } from 'lucide-react';
import Link from 'next/link';
import type { SourceType, UploadedFile } from '@/app/course/create/page';

interface UploadStepProps {
  sourceType: SourceType;
  courseName: string;
  onCourseNameChange: (name: string) => void;
  courseDescription: string;
  onCourseDescriptionChange: (desc: string) => void;
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const SOURCE_CONFIG = {
  'structured-book': { accept: '.pdf', multiple: false, label: 'Upload your PDF', hint: 'Accepted format: PDF only' },
  'multi-doc': { accept: '.pdf,.pptx,.ppt,.txt,.docx,.doc', multiple: true, label: 'Upload your documents', hint: 'Accepted formats: PDF, PPTX, TXT, DOCX' },
  'videos': { accept: 'video/mp4,video/mov,video/avi,video/webm,.mp4,.mov,.avi,.webm', multiple: true, label: 'Upload your videos', hint: 'Accepted formats: MP4, MOV, AVI, WebM' },
};

export default function UploadStep({ sourceType, courseName, onCourseNameChange, courseDescription, onCourseDescriptionChange, files, onFilesChange, onNext, onBack }: UploadStepProps) {
  const config = SOURCE_CONFIG[sourceType];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [instructionsOpen, setInstructionsOpen] = useState<string | null>(null);
  const [instructionText, setInstructionText] = useState('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (!selected) return;
    const newFiles: UploadedFile[] = Array.from(selected).map((f, i) => ({
      id: 'f' + Date.now() + i,
      name: f.name,
      size: (f.size / 1024 / 1024).toFixed(1) + ' MB',
      type: f.type || f.name.split('.').pop() || 'unknown',
      instructions: '',
      duration: sourceType === 'videos' ? '~' + Math.floor(Math.random() * 30 + 5) + ' min' : undefined,
    }));
    if (config.multiple) {
      onFilesChange([...files, ...newFiles]);
    } else {
      onFilesChange(newFiles.slice(0, 1));
    }
    e.target.value = '';
  };

  const removeFile = (id: string) => onFilesChange(files.filter((f) => f.id !== id));

  const openInstructions = (file: UploadedFile) => {
    setInstructionsOpen(file.id);
    setInstructionText(file.instructions);
  };

  const saveInstructions = () => {
    if (instructionsOpen) {
      onFilesChange(files.map((f) => f.id === instructionsOpen ? { ...f, instructions: instructionText } : f));
      setInstructionsOpen(null);
    }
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
        <span style={{ fontSize: 'var(--font-size-xs)', padding: '2px 8px', background: 'var(--color-primary-light)', borderRadius: 'var(--radius-sm)', marginLeft: 'var(--space-2)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-primary)' }}>
          PRO
        </span>
      </header>

      {/* Progress breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-3)', padding: 'var(--space-4)', background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        {breadcrumbs.map((label, i) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            {i > 0 && <span style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-xs)' }}>•</span>}
            <span style={{
              fontSize: 'var(--font-size-xs)', fontWeight: i === 0 ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
              color: i === 0 ? 'var(--color-primary)' : 'var(--color-text-tertiary)',
            }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto', padding: 'var(--space-8) var(--space-6)' }}>
          {/* Illustration */}
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <div style={{ width: '80px', height: '80px', margin: '0 auto var(--space-4)', background: 'var(--color-primary-light)', borderRadius: 'var(--radius-xl)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Upload size={32} style={{ color: 'var(--color-primary)' }} />
            </div>
            <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
              Let&apos;s start building your course together
            </h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
              Tell me what you want to teach and I&apos;ll create engaging lessons designed for your learners.
            </p>
          </div>

          {/* Course name */}
          <div style={{ marginBottom: 'var(--space-5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)' }}>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>Describe your course</label>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-red)' }}>Required</span>
            </div>
            <textarea
              placeholder="E.g., I want learners to be able to explain new product features..."
              value={courseName}
              onChange={(e) => onCourseNameChange(e.target.value)}
              style={{
                width: '100%', height: '80px', padding: 'var(--space-3) var(--space-4)',
                border: `1px solid ${courseName ? 'var(--color-primary)' : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)',
                color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)',
                outline: 'none', resize: 'vertical', fontFamily: 'inherit',
              }}
            />
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 'var(--space-1) 0 0' }}>
              A few words is enough to get started, but add as much context as you&apos;d like
            </p>
          </div>

          {/* Upload area */}
          <div style={{ marginBottom: 'var(--space-5)' }}>
            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)', display: 'block' }}>
              Source materials (optional)
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-6)', textAlign: 'center', cursor: 'pointer',
                background: 'var(--color-bg-primary)',
              }}
            >
              <Upload size={28} style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-2)' }} />
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1)' }}>
                Drag & drop any source materials or <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-medium)' }}>choose file</span>
              </p>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 0 }}>
                {config.hint}
              </p>
            </div>
            <input ref={fileInputRef} type="file" accept={config.accept} multiple={config.multiple} onChange={handleFileSelect} style={{ display: 'none' }} />
          </div>

          {/* Uploaded files list */}
          {files.length > 0 && (
            <div style={{ marginBottom: 'var(--space-5)' }}>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>
                {files.length} file{files.length > 1 ? 's' : ''} uploaded
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {files.map((file) => (
                  <div key={file.id} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                    padding: 'var(--space-3) var(--space-4)', background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                  }}>
                    {config.multiple && <GripVertical size={14} style={{ color: 'var(--color-text-tertiary)', cursor: 'grab' }} />}
                    {sourceType === 'videos' ? <Video size={16} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> : <FileText size={16} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</div>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                        {file.size}{file.duration ? ` · ${file.duration}` : ''}
                        {file.instructions && <span style={{ color: 'var(--color-primary)', marginLeft: 'var(--space-2)' }}>Has instructions</span>}
                      </div>
                    </div>
                    <button type="button" onClick={() => openInstructions(file)} title="How to use this material" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 'var(--space-1)', display: 'flex' }}>
                      <Settings size={14} />
                    </button>
                    <button type="button" onClick={() => removeFile(file.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 'var(--space-1)', display: 'flex' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Next button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onNext} disabled={!courseName.trim()} style={{
              height: '44px', padding: '0 var(--space-6)',
              background: courseName.trim() ? 'var(--color-primary)' : 'var(--color-border)',
              border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)', cursor: courseName.trim() ? 'pointer' : 'not-allowed',
            }}>
              Next: Define Course Outline →
            </button>
          </div>
        </div>
      </div>

      {/* File instructions modal */}
      {instructionsOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setInstructionsOpen(null)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} />
          <div style={{ position: 'relative', width: '440px', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', padding: 'var(--space-6)' }}>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>Source material settings</h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>How should we utilize this source material?</p>
            <textarea
              placeholder="E.g., Use chapters 1-5 only, Skip appendix..."
              value={instructionText}
              onChange={(e) => setInstructionText(e.target.value)}
              style={{
                width: '100%', height: '100px', padding: 'var(--space-3)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
                background: 'var(--color-bg-primary)', outline: 'none', resize: 'vertical', fontFamily: 'inherit',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
              <button type="button" onClick={() => setInstructionsOpen(null)} style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>Cancel</button>
              <button type="button" onClick={saveInstructions} style={{ padding: 'var(--space-2) var(--space-4)', border: 'none', borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer' }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
