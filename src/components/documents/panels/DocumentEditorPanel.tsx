'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import {
  Bold, Italic, Underline, Heading1, Heading2,
  List, ListOrdered, Quote, Sparkles, Save, CheckCircle2,
  Loader2, Send, ArrowRight, BookOpen,
} from 'lucide-react';
import { useDocuments } from '@/lib/documents/context';

export default function DocumentEditorPanel() {
  const { state, dispatch } = useDocuments();
  const displayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [inputText, setInputText] = useState('');
  const [saving, setSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Auto-scroll display area when content changes
  useEffect(() => {
    if (displayRef.current) {
      displayRef.current.scrollTop = displayRef.current.scrollHeight;
    }
  }, [state.document.content]);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      dispatch({ type: 'SET_DOCUMENT_DIRTY', payload: false });
      dispatch({ type: 'SET_DOCUMENT', payload: { lastSaved: new Date().toISOString() } });
      setSaving(false);
    }, 800);
  };

  const handleSendText = () => {
    if (!inputText.trim()) return;

    // Append typed text to document content
    const newParagraph = `<p>${inputText.replace(/\n/g, '<br/>')}</p>`;
    const updatedContent = state.document.content + newParagraph;
    const words = updatedContent.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;

    dispatch({
      type: 'SET_DOCUMENT',
      payload: { content: updatedContent, wordCount: words },
    });
    setInputText('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  const handleAIGenerate = () => {
    if (state.sources.filter((s) => s.status === 'ready').length === 0) return;

    setIsGenerating(true);
    // Simulate AI document generation from sources
    setTimeout(() => {
      const generatedContent = `
        <h1>UI Design Principles — Research Summary</h1>
        <p>Based on analysis of ${state.sources.filter((s) => s.status === 'ready').length} sources, this document synthesizes key findings on user interface design principles.</p>
        <h2>1. Core Principles</h2>
        <p>User interface design is fundamentally about creating experiences that are intuitive, efficient, and satisfying. According to the uploaded sources <span style="color: var(--color-primary); cursor: pointer;">[1]</span>, the foundation rests on three pillars: visibility of system status, match between system and real world, and user control and freedom.</p>
        <h2>2. Heuristic Evaluation</h2>
        <p>Nielsen's 10 usability heuristics remain the gold standard for evaluating interface design <span style="color: var(--color-primary); cursor: pointer;">[2]</span>. These principles provide a framework for identifying usability problems during the design process.</p>
        <h2>3. Key Takeaways</h2>
        <ul>
          <li>Consistency and standards reduce cognitive load</li>
          <li>Error prevention is more effective than error recovery</li>
          <li>Recognition is preferred over recall in interface design</li>
          <li>Flexibility accommodates both novice and expert users</li>
        </ul>
        <p>This document can be further refined by adding more sources or using the AI assistant to expand on specific sections.</p>
      `;
      const words = generatedContent.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
      dispatch({
        type: 'SET_DOCUMENT',
        payload: { content: generatedContent, wordCount: words, title: 'UI Design Principles — Research Summary' },
      });
      setIsGenerating(false);
    }, 3000);
  };

  const hasContent = state.document.content !== '<h1>Untitled Document</h1><p>Start writing or use AI to generate content from your sources...</p>'
    && state.document.content.replace(/<[^>]+>/g, '').trim().length > 50;
  const readySources = state.sources.filter((s) => s.status === 'ready').length;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: 'var(--color-bg-primary)' }}>

      {/* Title Bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'var(--space-3) var(--space-5)',
        borderBottom: '1px solid var(--color-border-subtle)',
        flexShrink: 0,
      }}>
        <input
          type="text"
          value={state.document.title}
          onChange={(e) => dispatch({ type: 'SET_DOCUMENT', payload: { title: e.target.value } })}
          style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)',
            border: 'none', outline: 'none', background: 'transparent',
            flex: 1,
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
            {state.document.wordCount} words
          </span>
          {state.documentDirty ? (
            <button type="button" onClick={handleSave} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: '4px 12px', fontSize: 'var(--font-size-xs)',
              background: 'var(--color-primary-light)', color: 'var(--color-primary)',
              border: '1px solid var(--color-primary)', borderRadius: 'var(--radius-lg)',
              cursor: 'pointer', fontWeight: 'var(--font-weight-medium)',
            }}>
              {saving ? <Loader2 size={12} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={12} />}
              {saving ? 'Saving...' : 'Save'}
            </button>
          ) : (
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-green)' }}>
              <CheckCircle2 size={12} /> Saved
            </span>
          )}
        </div>
      </div>

      {/* ── DISPLAY AREA (top) — shows all document content ── */}
      <div
        ref={displayRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 0,
          background: 'var(--color-bg-primary)',
        }}
      >
        {!hasContent && !isGenerating ? (
          /* Empty State */
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            height: '100%', padding: 'var(--space-8)',
            textAlign: 'center',
          }}>
            {/* Notebook Icon */}
            <div style={{
              width: '80px', height: '80px', marginBottom: 'var(--space-5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                <rect x="16" y="8" width="40" height="56" rx="6" fill="var(--color-primary)" opacity="0.15"/>
                <rect x="18" y="10" width="36" height="52" rx="5" fill="var(--color-primary)" opacity="0.25"/>
                <rect x="20" y="12" width="32" height="48" rx="4" fill="var(--color-primary-dark)" opacity="0.8"/>
                {/* Confetti dots */}
                <circle cx="28" cy="22" r="2" fill="#F3B33E"/>
                <circle cx="36" cy="18" r="1.5" fill="#DC4838"/>
                <circle cx="44" cy="24" r="2" fill="#64D990"/>
                <circle cx="30" cy="34" r="1.5" fill="#57A9DC"/>
                <circle cx="42" cy="30" r="2" fill="#CA48A5"/>
                <circle cx="34" cy="40" r="1.5" fill="#F3B33E"/>
                <circle cx="40" cy="44" r="2" fill="#DC4838"/>
                <circle cx="28" cy="48" r="1.5" fill="#64D990"/>
                <circle cx="38" cy="52" r="2" fill="#57A9DC"/>
                <rect x="26" cy="26" width="8" height="2" rx="1" fill="white" opacity="0.4"/>
                <rect x="26" cy="32" width="12" height="2" rx="1" fill="white" opacity="0.3"/>
              </svg>
            </div>
            <input
              type="text"
              value={state.document.title}
              onChange={(e) => dispatch({ type: 'SET_DOCUMENT', payload: { title: e.target.value } })}
              style={{
                fontSize: 'var(--font-size-2xl)',
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-text-primary)',
                marginBottom: 'var(--space-2)',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                textAlign: 'center',
                width: '100%',
                maxWidth: '400px',
              }}
            />
            <p style={{
              fontSize: 'var(--font-size-base)',
              color: 'var(--color-primary)',
              marginBottom: 'var(--space-6)',
            }}>
              {readySources} source{readySources !== 1 ? 's' : ''}
            </p>

            {/* Generate button if sources exist */}
            {readySources > 0 && (
              <button
                type="button"
                onClick={handleAIGenerate}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                  padding: 'var(--space-3) var(--space-6)',
                  background: 'var(--color-primary)', color: 'white',
                  border: 'none', borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
                  cursor: 'pointer', transition: 'background var(--transition-fast)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-primary-dark)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-primary)')}
              >
                <Sparkles size={18} />
                Generate from sources
              </button>
            )}
          </div>
        ) : isGenerating ? (
          /* Generating State */
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            height: '100%', gap: 'var(--space-4)',
          }}>
            <Loader2 size={36} style={{ color: 'var(--color-primary)', animation: 'spin 1.2s linear infinite' }} />
            <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)' }}>
              Generating document from your sources...
            </p>
          </div>
        ) : (
          /* Document Content Display */
          <div style={{
            padding: 'var(--space-6) var(--space-8)',
            maxWidth: '720px',
            margin: '0 auto',
            fontSize: 'var(--font-size-base)',
            lineHeight: 'var(--line-height-relaxed)',
            color: 'var(--color-text-primary)',
          }}>
            <div dangerouslySetInnerHTML={{ __html: state.document.content }} />
          </div>
        )}
      </div>

      {/* ── INPUT BOX (bottom) — user types here ── */}
      <div style={{
        flexShrink: 0,
        borderTop: '1px solid var(--color-border)',
        padding: 'var(--space-4) var(--space-5)',
        background: 'var(--color-bg-primary)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'flex-end', gap: 'var(--space-3)',
          background: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-3) var(--space-4)',
        }}>
          <textarea
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Start typing..."
            rows={1}
            style={{
              flex: 1,
              border: 'none', outline: 'none',
              background: 'transparent',
              fontSize: 'var(--font-size-base)',
              color: 'var(--color-text-primary)',
              resize: 'none',
              lineHeight: 'var(--line-height-relaxed)',
              maxHeight: '120px',
              overflowY: 'auto',
              fontFamily: 'var(--font-family)',
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = Math.min(target.scrollHeight, 120) + 'px';
            }}
          />

          {/* Source count indicator */}
          <span style={{
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-primary)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            paddingBottom: '2px',
          }}>
            {readySources} source{readySources !== 1 ? 's' : ''}
          </span>

          {/* Send button */}
          <button
            type="button"
            onClick={handleSendText}
            disabled={!inputText.trim()}
            style={{
              width: '36px', height: '36px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: inputText.trim() ? 'var(--color-text-primary)' : 'var(--color-bg-tertiary)',
              color: inputText.trim() ? 'white' : 'var(--color-text-tertiary)',
              border: 'none', borderRadius: 'var(--radius-full)',
              cursor: inputText.trim() ? 'pointer' : 'default',
              transition: 'all var(--transition-fast)',
              flexShrink: 0,
            }}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
