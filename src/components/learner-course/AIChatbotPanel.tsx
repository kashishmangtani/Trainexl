'use client';

import { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AIChatbotPanelProps {
  messages: Message[];
}

export default function AIChatbotPanel({ messages: initialMessages }: AIChatbotPanelProps) {
  const [messages] = useState(initialMessages);
  const [input, setInput] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={16} style={{ color: 'var(--color-text-on-primary)' }} />
          </div>
          <div>
            <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>AI Assistant</div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-green)' }}>Online</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: 'flex', gap: 'var(--space-2)', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: 'var(--radius-full)', flexShrink: 0,
              background: msg.role === 'assistant' ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {msg.role === 'assistant' ? <Bot size={14} style={{ color: 'var(--color-text-on-primary)' }} /> : <User size={14} style={{ color: 'var(--color-text-secondary)' }} />}
            </div>
            <div style={{
              maxWidth: '80%', padding: 'var(--space-3)',
              background: msg.role === 'user' ? 'var(--color-primary)' : 'var(--color-bg-secondary)',
              borderRadius: msg.role === 'user' ? 'var(--radius-xl) var(--radius-xl) var(--radius-sm) var(--radius-xl)' : 'var(--radius-xl) var(--radius-xl) var(--radius-xl) var(--radius-sm)',
              fontSize: 'var(--font-size-sm)',
              color: msg.role === 'user' ? 'var(--color-text-on-primary)' : 'var(--color-text-primary)',
              lineHeight: 'var(--line-height-relaxed)',
              whiteSpace: 'pre-wrap',
            }}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: 'var(--space-3)', borderTop: '1px solid var(--color-border-subtle)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginTop: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', cursor: 'pointer' }}>🔗 Report an Issue</span>
        </div>
      </div>
    </div>
  );
}
