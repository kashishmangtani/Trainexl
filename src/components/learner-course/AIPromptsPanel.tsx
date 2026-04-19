'use client';

import { Sparkles, Send } from 'lucide-react';
import { useState } from 'react';

interface AIPromptsPanelProps {
  prompts: string[];
}

export default function AIPromptsPanel({ prompts }: AIPromptsPanelProps) {
  const [customPrompt, setCustomPrompt] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
          <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            Ask Trenning
          </span>
        </div>
        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: 0 }}>
          Get AI-powered insights about this lesson
        </p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-4)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-3)', background: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
                cursor: 'pointer', textAlign: 'left', width: '100%',
              }}
            >
              <Sparkles size={14} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 'var(--space-3)', borderTop: '1px solid var(--color-border-subtle)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Ask a custom question..."
            style={{
              flex: 1, height: '36px', padding: '0 var(--space-3)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', outline: 'none',
            }}
          />
          <button type="button" style={{
            width: '36px', height: '36px', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-primary)', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--color-text-on-primary)',
          }}>
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
