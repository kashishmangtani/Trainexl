'use client';

import { useState } from 'react';
import Modal from '@/components/shared/Modal';
import { FileText, Link2, Upload, Plus, Minus } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  FileText, Link2, Upload,
};

interface AIMethod {
  icon: string;
  label: string;
  description: string;
}

interface CreateWithAIModalProps {
  open: boolean;
  onClose: () => void;
  methods: AIMethod[];
  difficultyLevels: string[];
}

export default function CreateWithAIModal({ open, onClose, methods, difficultyLevels }: CreateWithAIModalProps) {
  const [selectedMethod, setSelectedMethod] = useState(0);
  const [difficulty, setDifficulty] = useState('Beginner');
  const [quizCount, setQuizCount] = useState(1);

  return (
    <Modal open={open} onClose={onClose} title="Create with AI" width="700px">
      <div style={{ display: 'flex', gap: 'var(--space-6)', minHeight: '350px' }}>
        {/* Left: methods */}
        <div style={{ width: '220px', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {methods.map((method, i) => {
            const Icon = ICON_MAP[method.icon];
            const active = selectedMethod === i;
            return (
              <button
                key={method.label}
                type="button"
                onClick={() => setSelectedMethod(i)}
                style={{
                  display: 'flex',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-3)',
                  border: active ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  background: active ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: 'var(--radius-lg)',
                  background: 'var(--color-bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {Icon && <Icon size={18} style={{ color: 'var(--color-text-secondary)' }} />}
                </div>
                <div>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                    {method.label}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)', lineHeight: 'var(--line-height-relaxed)' }}>
                    {method.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: form */}
        <div style={{ flex: 1 }}>
          <h4 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
            What kind of question do you want ?
          </h4>

          {/* Topic */}
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
              Topic
            </label>
            <textarea
              placeholder="Fill Topic Question"
              style={{
                width: '100%', height: '70px', padding: 'var(--space-3)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', resize: 'none',
                fontFamily: 'inherit', outline: 'none',
              }}
            />
          </div>

          {/* Difficulty */}
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
              Difficulty Level
            </label>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              {difficultyLevels.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  style={{
                    padding: 'var(--space-2) var(--space-4)',
                    borderRadius: 'var(--radius-full)',
                    border: difficulty === level ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                    background: difficulty === level ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: difficulty === level ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
                    color: difficulty === level ? 'var(--color-primary)' : 'var(--color-text-primary)',
                    cursor: 'pointer',
                  }}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Quiz type */}
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
              Quiz type
            </label>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
              1. Quiz type and amount of question
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <select style={{
                flex: 1, height: '36px', padding: '0 var(--space-3)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)',
              }}>
                <option>Select quiz type</option>
                <option>Multiple Choice</option>
                <option>Fill in the blank</option>
              </select>
              <button type="button" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                <Minus size={14} />
              </button>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', minWidth: '20px', textAlign: 'center' }}>{quizCount}</span>
              <button type="button" onClick={() => setQuizCount(c => c + 1)} style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                <Plus size={14} />
              </button>
            </div>
            <button type="button" style={{ marginTop: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer' }}>
              + Add Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-4)' }}>
        <button type="button" onClick={onClose} style={{
          padding: '10px 20px', background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)',
          color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          Cancel
        </button>
        <button type="button" onClick={onClose} style={{
          padding: '10px 20px', background: 'var(--color-primary)',
          border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}>
          Generate
        </button>
      </div>
    </Modal>
  );
}
