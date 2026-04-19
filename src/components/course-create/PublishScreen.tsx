'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, BookOpen, ClipboardCheck, ChevronLeft, X, Award, Clock, Users, Tag } from 'lucide-react';
import Link from 'next/link';
import ToggleSwitch from '@/components/shared/ToggleSwitch';

interface PublishScreenProps {
  courseName: string;
  onBack: () => void;
  onPublishComplete?: () => void;
}

export default function PublishScreen({ courseName, onBack, onPublishComplete }: PublishScreenProps) {
  const router = useRouter();
  const [published, setPublished] = useState(false);
  const [certificateEnabled, setCertificateEnabled] = useState(false);
  const [dripEnabled, setDripEnabled] = useState(false);
  const [visibility, setVisibility] = useState<'all' | 'groups' | 'specific'>('all');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handlePublish = () => {
    if (onPublishComplete) {
      onPublishComplete();
    } else {
      setPublished(true);
    }
  };
  const handleSaveDraft = () => router.push('/');

  // Post-publish success screen
  if (published) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-secondary)' }}>
        <div style={{ textAlign: 'center', maxWidth: '480px' }}>
          {/* Success animation */}
          <div style={{
            width: '80px', height: '80px', borderRadius: 'var(--radius-full)',
            background: 'var(--color-green)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto var(--space-6)', boxShadow: '0 0 0 12px rgba(100, 217, 144, 0.15)',
          }}>
            <Check size={40} style={{ color: 'white' }} />
          </div>

          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
            Course Published!
          </h1>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-8)', lineHeight: 'var(--line-height-relaxed)' }}>
            <strong>{courseName}</strong> has been published successfully and is now available to learners.
          </p>

          {/* Create Assessment CTA */}
          <div style={{
            background: 'var(--color-primary-light)', border: '2px solid var(--color-primary)',
            borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-4)',
          }}>
            <ClipboardCheck size={28} style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-3)' }} />
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
              Create an Assessment for this Course?
            </h3>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
              AI can auto-generate assessment questions from your course content and learning objectives.
            </p>
            <button type="button" onClick={() => router.push('/quiz/create')} style={{
              width: '100%', height: '44px', background: 'var(--color-primary)',
              border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)', cursor: 'pointer',
            }}>
              Create Assessment Now
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <button type="button" style={{
              width: '100%', height: '40px', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              Create Assessment Later
            </button>
            <button type="button" onClick={() => router.push('/')} style={{
              width: '100%', height: '40px', border: 'none', borderRadius: 'var(--radius-lg)',
              background: 'transparent', fontSize: 'var(--font-size-sm)',
              color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 'var(--font-weight-medium)',
            }}>
              Go to Project Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Publish settings screen
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', height: '56px', padding: '0 var(--space-6)',
        background: 'var(--color-bg-primary)', borderBottom: '1px solid var(--color-border)', flexShrink: 0,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-primary)', textDecoration: 'none', marginRight: 'var(--space-3)' }}>
          <X size={20} />
        </Link>
        <button type="button" onClick={onBack} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: '4px', marginRight: 'var(--space-3)' }}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
          Publish Course
        </span>
      </header>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', justifyContent: 'center' }}>
        <div style={{ maxWidth: '560px', width: '100%', padding: 'var(--space-8) var(--space-6)' }}>
          {/* Course card */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
            padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            marginBottom: 'var(--space-6)',
          }}>
            <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-lg)', background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <BookOpen size={24} style={{ color: 'rgba(255,255,255,0.6)' }} />
            </div>
            <div>
              <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{courseName || 'Untitled Course'}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Ready to publish</div>
            </div>
          </div>

          {/* Settings */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>Publishing Settings</h3>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <Award size={16} style={{ color: 'var(--color-amber)' }} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>Certificate for completion</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Award certificate when learner completes the course</div>
                </div>
              </div>
              <ToggleSwitch checked={certificateEnabled} onChange={() => setCertificateEnabled(!certificateEnabled)} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <Clock size={16} style={{ color: 'var(--color-cyan)' }} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>Drip content</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Release lessons on a timed schedule</div>
                </div>
              </div>
              <ToggleSwitch checked={dripEnabled} onChange={() => setDripEnabled(!dripEnabled)} />
            </div>

            <div style={{ padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                <Users size={16} style={{ color: 'var(--color-green)' }} />
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>Visibility</div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', paddingLeft: 'var(--space-8)' }}>
                {[{ key: 'all', label: 'All project members' }, { key: 'groups', label: 'Selected groups' }, { key: 'specific', label: 'Specific learners' }].map((opt) => (
                  <button key={opt.key} type="button" onClick={() => setVisibility(opt.key as typeof visibility)} style={{
                    padding: 'var(--space-1) var(--space-3)', borderRadius: 'var(--radius-md)',
                    border: visibility === opt.key ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                    background: visibility === opt.key ? 'var(--color-primary-light)' : 'transparent',
                    fontSize: 'var(--font-size-xs)', color: visibility === opt.key ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    cursor: 'pointer',
                  }}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: 'var(--space-3) 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                <Tag size={16} style={{ color: 'var(--color-magenta)' }} />
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>Tags / Categories</div>
              </div>
              <div style={{ paddingLeft: 'var(--space-8)' }}>
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-2)' }}>
                  {tags.map((tag) => (
                    <span key={tag} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 8px', background: 'var(--color-primary-light)', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)' }}>
                      {tag}
                      <button type="button" onClick={() => setTags(tags.filter((t) => t !== tag))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', padding: 0, display: 'flex' }}><X size={10} /></button>
                    </span>
                  ))}
                </div>
                <input type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }} placeholder="Add tag..." style={{
                  width: '100%', height: '32px', padding: '0 var(--space-3)',
                  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)',
                  background: 'transparent', outline: 'none',
                }} />
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button type="button" onClick={onBack} style={{
              flex: 1, height: '44px', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              Cancel
            </button>
            <button type="button" onClick={handleSaveDraft} style={{
              flex: 1, height: '44px', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
              color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              Save as Draft
            </button>
            <button type="button" onClick={handlePublish} style={{
              flex: 1, height: '44px', border: 'none',
              borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)', cursor: 'pointer',
            }}>
              Publish Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
