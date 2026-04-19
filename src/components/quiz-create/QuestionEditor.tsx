'use client';

import { useState } from 'react';
import { Check, X, ChevronDown, Plus, GripVertical, Copy, Trash2 } from 'lucide-react';

interface Option {
  id: string;
  text: string;
  correct: boolean;
}

interface QuestionData {
  id: string;
  number: number;
  type: string;
  points: number;
  text: string;
  answerTabs: string[];
  options: Option[];
}

interface QuestionEditorProps {
  question: QuestionData;
  questionTypes: string[];
}

export default function QuestionEditor({ question, questionTypes }: QuestionEditorProps) {
  const [q, setQ] = useState(question);
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(q.answerTabs[0]);

  const toggleCorrect = (optionId: string) => {
    setQ((prev) => ({
      ...prev,
      options: prev.options.map((o) =>
        o.id === optionId ? { ...o, correct: !o.correct } : o
      ),
    }));
  };

  return (
    <div style={{ flex: 1, padding: 'var(--space-6)', overflowY: 'auto' }}>
      {/* Question type badge + controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setTypeDropdownOpen(!typeDropdownOpen)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: 'var(--space-1) var(--space-3)',
              background: 'var(--color-primary-light)', border: '1px solid var(--color-primary)',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)', cursor: 'pointer',
            }}
          >
            {q.type} <ChevronDown size={12} />
          </button>

          {/* Type dropdown */}
          {typeDropdownOpen && (
            <>
              <div onClick={() => setTypeDropdownOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 99 }} />
              <div style={{
                position: 'absolute', top: '100%', left: 0, marginTop: 'var(--space-1)',
                width: '200px', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', padding: 'var(--space-2)', zIndex: 100,
              }}>
                {questionTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => { setQ((p) => ({ ...p, type })); setTypeDropdownOpen(false); }}
                    style={{
                      display: 'block', width: '100%', padding: 'var(--space-2) var(--space-3)',
                      background: q.type === type ? 'var(--color-primary-light)' : 'transparent',
                      border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                      fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', textAlign: 'left',
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Required</span>
          <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)' }}>
              ⬡ {q.points}
            </span>
          </span>
          <Copy size={14} style={{ color: 'var(--color-text-tertiary)', cursor: 'pointer' }} />
          <Trash2 size={14} style={{ color: 'var(--color-text-tertiary)', cursor: 'pointer' }} />
        </div>
      </div>

      {/* Question number + text */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)', display: 'block' }}>
          Question {q.number}
        </span>
        <input
          type="text"
          value={q.text}
          onChange={(e) => setQ((p) => ({ ...p, text: e.target.value }))}
          style={{
            width: '100%', height: '44px', padding: '0 var(--space-4)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)', outline: 'none', background: 'var(--color-bg-primary)',
          }}
        />
      </div>

      {/* Answer type tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)', paddingBottom: 'var(--space-2)' }}>
        {q.answerTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            style={{
              fontSize: 'var(--font-size-sm)',
              fontWeight: activeTab === tab ? 'var(--font-weight-medium)' : 'var(--font-weight-regular)',
              color: activeTab === tab ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
              background: 'none', border: 'none', cursor: 'pointer', padding: 'var(--space-1) 0',
              borderBottom: activeTab === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {q.options.map((option) => (
          <div
            key={option.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border-subtle)',
            }}
          >
            <GripVertical size={14} style={{ color: 'var(--color-text-tertiary)', cursor: 'grab' }} />
            <input
              type="text"
              value={option.text}
              readOnly
              style={{
                flex: 1, height: '36px', padding: '0 var(--space-3)',
                background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-primary)', outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={() => toggleCorrect(option.id)}
              style={{
                width: '28px', height: '28px', borderRadius: 'var(--radius-full)',
                background: option.correct ? 'var(--color-green)' : 'var(--color-bg-primary)',
                border: option.correct ? 'none' : '1px solid var(--color-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: option.correct ? 'var(--color-text-on-primary)' : 'var(--color-text-tertiary)',
              }}
            >
              <Check size={14} />
            </button>
            <button
              type="button"
              onClick={() => toggleCorrect(option.id)}
              style={{
                width: '28px', height: '28px', borderRadius: 'var(--radius-full)',
                background: !option.correct ? 'var(--color-red)' : 'var(--color-bg-primary)',
                border: !option.correct ? 'none' : '1px solid var(--color-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: !option.correct ? 'var(--color-text-on-primary)' : 'var(--color-text-tertiary)',
              }}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Add option */}
      <button
        type="button"
        style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
          marginTop: 'var(--space-3)', padding: 'var(--space-2) 0',
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)',
        }}
      >
        <Plus size={14} /> Add option
      </button>
    </div>
  );
}
