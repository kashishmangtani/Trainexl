'use client';

import { useState } from 'react';
import { Plus, X, Image as ImageIcon, Check } from 'lucide-react';
import { useCourseDraft } from '@/lib/course-create/context';
import { CATEGORIES, DIFFICULTIES, GRADIENT_PRESETS } from '@/lib/course-create/types';
import { StageFooter } from './Stepper';

export default function SetupStage({ onNext }: { onNext: () => void }) {
  const { draft, updateMeta, markStageComplete } = useCourseDraft();
  const { meta } = draft;
  const [tagInput, setTagInput] = useState('');
  const [outcomeInput, setOutcomeInput] = useState('');

  const addTag = () => {
    if (!tagInput.trim()) return;
    updateMeta({ tags: [...meta.tags, tagInput.trim()] });
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    updateMeta({ tags: meta.tags.filter((t) => t !== tag) });
  };

  const addOutcome = () => {
    if (!outcomeInput.trim()) return;
    updateMeta({
      outcomes: [...meta.outcomes, { id: 'o-' + Date.now(), text: outcomeInput.trim() }],
    });
    setOutcomeInput('');
  };

  const removeOutcome = (id: string) => {
    updateMeta({ outcomes: meta.outcomes.filter((o) => o.id !== id) });
  };

  const canContinue = meta.title.trim() && meta.shortDescription.trim() && meta.category;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-8) var(--space-6)' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
              Let's set up your course
            </h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
              Give your course a clear identity so learners know what they'll get.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 'var(--space-6)', alignItems: 'flex-start' }}>
            {/* Left — form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <FormField
                label="Course title"
                required
                hint={`${meta.title.length} / 80`}
              >
                <input
                  type="text"
                  value={meta.title}
                  onChange={(e) => updateMeta({ title: e.target.value.slice(0, 80) })}
                  placeholder="e.g., Mastering Differentiated Instruction with AI"
                  style={inputStyle}
                />
              </FormField>

              <FormField
                label="Short description"
                required
                hint={`${meta.shortDescription.length} / 160`}
              >
                <input
                  type="text"
                  value={meta.shortDescription}
                  onChange={(e) => updateMeta({ shortDescription: e.target.value.slice(0, 160) })}
                  placeholder="One sentence that captures the value"
                  style={inputStyle}
                />
              </FormField>

              <FormField label="Long description" hint="Appears on the course detail page">
                <textarea
                  value={meta.longDescription}
                  onChange={(e) => updateMeta({ longDescription: e.target.value })}
                  placeholder="A paragraph or two explaining what the course covers..."
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
                />
              </FormField>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <FormField label="Category" required>
                  <select
                    value={meta.category}
                    onChange={(e) => updateMeta({ category: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="">Select category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Language">
                  <select
                    value={meta.language}
                    onChange={(e) => updateMeta({ language: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="hi">Hindi</option>
                    <option value="pt">Portuguese</option>
                  </select>
                </FormField>
              </div>

              <FormField label="Difficulty level" required>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)' }}>
                  {DIFFICULTIES.map((d) => {
                    const active = meta.difficulty === d.value;
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => updateMeta({ difficulty: d.value })}
                        style={{
                          padding: 'var(--space-3)',
                          background: active ? 'var(--color-primary)' : 'var(--color-bg-primary)',
                          color: active ? 'white' : 'var(--color-text-primary)',
                          border: `1px solid ${active ? 'var(--color-primary)' : 'var(--color-border)'}`,
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)' }}>{d.label}</div>
                        <div style={{ fontSize: '11px', marginTop: '2px', opacity: 0.8 }}>{d.description}</div>
                      </button>
                    );
                  })}
                </div>
              </FormField>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <FormField label="Estimated hours" hint="Optional — can be auto-calculated later">
                  <input
                    type="number"
                    min={0}
                    value={meta.estimatedHours || ''}
                    onChange={(e) => updateMeta({ estimatedHours: parseInt(e.target.value) || 0 })}
                    placeholder="e.g., 12"
                    style={inputStyle}
                  />
                </FormField>

                <FormField label="Audience" hint="Who is this for?">
                  <input
                    type="text"
                    value={meta.audience}
                    onChange={(e) => updateMeta({ audience: e.target.value })}
                    placeholder="e.g., K-12 teachers"
                    style={inputStyle}
                  />
                </FormField>
              </div>

              {/* Tags */}
              <FormField label="Tags" hint="Help learners discover your course">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center' }}>
                  {meta.tags.map((tag) => (
                    <span key={tag} style={tagStyle}>
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', color: 'inherit' }}
                      >
                        <X size={11} />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                    placeholder="Add a tag"
                    style={{ ...inputStyle, width: 'auto', flex: 1, minWidth: '120px' }}
                  />
                </div>
              </FormField>

              {/* Learning outcomes */}
              <FormField label="Learning outcomes" hint="What learners will be able to do after completing">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {meta.outcomes.map((o, i) => (
                    <div key={o.id} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-3)',
                      background: 'var(--color-bg-tertiary)',
                      borderRadius: 'var(--radius-md)',
                    }}>
                      <Check size={14} style={{ color: 'var(--color-green)', flexShrink: 0 }} />
                      <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', flex: 1 }}>{o.text}</span>
                      <button
                        type="button"
                        onClick={() => removeOutcome(o.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: 0, display: 'flex' }}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <input
                      type="text"
                      value={outcomeInput}
                      onChange={(e) => setOutcomeInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addOutcome(); } }}
                      placeholder="e.g., Apply 3 differentiation techniques in class"
                      style={{ ...inputStyle, flex: 1 }}
                    />
                    <button
                      type="button"
                      onClick={addOutcome}
                      style={{
                        padding: '0 var(--space-3)',
                        background: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '4px',
                        fontSize: 'var(--font-size-xs)',
                        fontWeight: 'var(--font-weight-semibold)',
                      }}
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </div>
              </FormField>
            </div>

            {/* Right — live thumbnail preview + gradient picker */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', position: 'sticky', top: 'var(--space-4)' }}>
              <div>
                <label style={labelStyle}>Cover image</label>
                <div style={{
                  marginTop: 'var(--space-2)',
                  height: '180px',
                  background: meta.thumbnailUrl ? `url(${meta.thumbnailUrl}) center/cover` : meta.thumbnailGradient,
                  borderRadius: 'var(--radius-xl)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  padding: 'var(--space-5)',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <ImageIcon size={28} style={{ opacity: 0.7 }} />
                    <div style={{ fontSize: '11px', marginTop: '6px', opacity: 0.8 }}>
                      Drop an image or pick a preset below
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Preset gradients</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                  {GRADIENT_PRESETS.map((g) => {
                    const active = meta.thumbnailGradient === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => updateMeta({ thumbnailGradient: g, thumbnailUrl: '' })}
                        style={{
                          height: '48px',
                          background: g,
                          border: `2px solid ${active ? 'var(--color-text-primary)' : 'transparent'}`,
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                        }}
                        title="Use this gradient"
                      />
                    );
                  })}
                </div>
              </div>

              {/* Live card preview */}
              <div>
                <label style={labelStyle}>Card preview</label>
                <div style={{
                  marginTop: 'var(--space-2)',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100px',
                    background: meta.thumbnailUrl ? `url(${meta.thumbnailUrl}) center/cover` : meta.thumbnailGradient,
                  }} />
                  <div style={{ padding: 'var(--space-3)' }}>
                    <div style={{ fontSize: '10px', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                      {CATEGORIES.find((c) => c.value === meta.category)?.label || 'Category'}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                      {meta.title || 'Course title'}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
                      {meta.shortDescription || 'Short description will appear here'}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <StageFooter
        onNext={() => { markStageComplete('setup'); onNext(); }}
        disabled={!canContinue}
        disabledReason="Title, short description, and category are required"
      />
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────

function FormField({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
        <label style={labelStyle}>
          {label}{required && <span style={{ color: 'var(--color-red)', marginLeft: '2px' }}>*</span>}
        </label>
        {hint && <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{hint}</span>}
      </div>
      {children}
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--font-size-xs)',
  fontWeight: 'var(--font-weight-semibold)',
  color: 'var(--color-text-primary)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: 'var(--space-3)',
  background: 'var(--color-bg-primary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  fontSize: 'var(--font-size-sm)',
  color: 'var(--color-text-primary)',
  outline: 'none',
};

const tagStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '4px',
  padding: '4px 8px',
  background: 'var(--color-primary)',
  color: 'white',
  borderRadius: 'var(--radius-full)',
  fontSize: '11px',
  fontWeight: 'var(--font-weight-semibold)',
};
