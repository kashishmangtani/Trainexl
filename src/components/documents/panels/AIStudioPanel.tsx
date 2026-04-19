'use client';

import { useState } from 'react';
import { PanelRightClose, PanelRightOpen, Send, Mic, Sparkles, Loader2, ExternalLink } from 'lucide-react';
import { useDocuments } from '@/lib/documents/context';
import { TRANSFORM_ITEMS, LANGUAGES } from '@/lib/documents/constants';
import type { TransformType, ChatMessage } from '@/lib/documents/types';

export default function AIStudioPanel() {
  const { state, dispatch } = useDocuments();
  const [chatInput, setChatInput] = useState('');
  const [selectedLang, setSelectedLang] = useState('');
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const handleTransform = (type: TransformType) => {
    if (type === 'translation') {
      setShowLangDropdown(true);
      return;
    }

    const job = {
      id: `job-${Date.now()}`,
      workspaceId: 'w1',
      type,
      status: 'processing' as const,
      progress: 0,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_TRANSFORM_JOB', payload: job });

    // Simulate progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20 + 5;
      if (progress >= 100) {
        clearInterval(interval);
        dispatch({ type: 'UPDATE_TRANSFORM_JOB', payload: { id: job.id, status: 'completed', progress: 100 } });
      } else {
        dispatch({ type: 'UPDATE_TRANSFORM_JOB', payload: { id: job.id, status: 'processing', progress: Math.round(progress) } });
      }
    }, 600);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: chatInput,
      timestamp: new Date().toISOString(),
      inputType: 'text',
    };
    dispatch({ type: 'ADD_CHAT_MESSAGE', payload: userMsg });
    setChatInput('');
    dispatch({ type: 'SET_CHAT_LOADING', payload: true });

    // Simulate AI response
    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: `Based on your sources, here's what I found:\n\nThe uploaded documents discuss key principles of effective design methodology. Specifically, your PDF "UI Design Principles" covers foundational concepts including user-centered design, visual hierarchy, and accessibility standards.\n\nThe article from Nielsen Norman Group provides complementary research on usability heuristics that align with these principles. [1][2]`,
        citations: [
          { sourceId: 's1', sourceName: 'UI Design Principles.pdf', text: 'User-centered design principles...', chunkIndex: 3, relevanceScore: 0.92 },
          { sourceId: 's2', sourceName: 'Nielsen Norman Group Article', text: 'Usability heuristics for interface design...', chunkIndex: 1, relevanceScore: 0.87 },
        ],
        timestamp: new Date().toISOString(),
        inputType: 'text',
      };
      dispatch({ type: 'ADD_CHAT_MESSAGE', payload: aiMsg });
      dispatch({ type: 'SET_CHAT_LOADING', payload: false });
    }, 2000);
  };

  if (state.rightPanelCollapsed) {
    return (
      <div style={{ width: '48px', borderLeft: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'var(--space-4)', background: 'var(--color-bg-primary)' }}>
        <button
          type="button"
          onClick={() => dispatch({ type: 'TOGGLE_PANEL', payload: 'right' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 'var(--space-2)', display: 'flex' }}
          title="Expand AI Studio"
        >
          <PanelRightOpen size={18} />
        </button>
      </div>
    );
  }

  return (
    <div style={{
      width: '340px', minWidth: '340px',
      borderLeft: '1px solid var(--color-border)',
      display: 'flex', flexDirection: 'column',
      background: 'var(--color-bg-primary)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'var(--space-3) var(--space-4)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
            AI Studio
          </span>
        </div>
        <button
          type="button"
          onClick={() => dispatch({ type: 'TOGGLE_PANEL', payload: 'right' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '4px', display: 'flex' }}
        >
          <PanelRightClose size={16} />
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border-subtle)' }}>
        {(['actions', 'chat'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: tab })}
            style={{
              flex: 1,
              padding: 'var(--space-3)',
              fontSize: 'var(--font-size-sm)',
              fontWeight: state.activeTab === tab ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
              color: state.activeTab === tab ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              background: 'none',
              border: 'none',
              borderBottom: state.activeTab === tab ? '2px solid var(--color-primary)' : '2px solid transparent',
              cursor: 'pointer',
              textTransform: 'capitalize',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {state.activeTab === 'actions' ? (
          /* ── ACTIONS TAB ── */
          <div style={{ padding: 'var(--space-4)' }}>
            {/* Generate from Sources */}
            <button
              type="button"
              onClick={() => handleTransform('report')}
              style={{
                width: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-3)',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
                color: 'white',
                border: 'none', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                cursor: 'pointer', marginBottom: 'var(--space-4)',
                transition: 'opacity var(--transition-fast)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              <Sparkles size={16} />
              Generate Document from Sources
            </button>

            {/* Transform Grid */}
            <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-3)' }}>
              Content Transformations
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
              {TRANSFORM_ITEMS.map((item) => {
                const Icon = item.icon;
                const activeJob = state.activeTransforms.find((j) => j.type === item.type && j.status === 'processing');
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => handleTransform(item.type)}
                    disabled={!!activeJob}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-2)',
                      padding: 'var(--space-3)',
                      background: activeJob ? 'var(--color-bg-secondary)' : 'var(--color-bg-primary)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-lg)',
                      cursor: activeJob ? 'default' : 'pointer',
                      transition: 'all var(--transition-fast)',
                      textAlign: 'left',
                      opacity: activeJob ? 0.7 : 1,
                    }}
                    onMouseEnter={(e) => !activeJob && (e.currentTarget.style.borderColor = 'var(--color-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%' }}>
                      <Icon size={16} style={{ color: item.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>
                        {item.label}
                      </span>
                    </div>
                    {activeJob ? (
                      <div style={{ width: '100%' }}>
                        <div style={{ height: '3px', borderRadius: '2px', background: 'var(--color-border)', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${activeJob.progress}%`, background: 'var(--color-primary)', transition: 'width 0.3s ease' }} />
                        </div>
                        <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{activeJob.progress}%</span>
                      </div>
                    ) : (
                      <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', lineHeight: 1.3 }}>{item.description}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Completed transforms */}
            {state.activeTransforms.filter((j) => j.status === 'completed').length > 0 && (
              <div style={{ marginTop: 'var(--space-4)' }}>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-2)' }}>
                  Completed
                </div>
                {state.activeTransforms.filter((j) => j.status === 'completed').map((job) => (
                  <div key={job.id} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'var(--space-2) var(--space-3)',
                    background: 'var(--color-bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: 'var(--space-1)',
                  }}>
                    <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', textTransform: 'capitalize' }}>{job.type}</span>
                    <ExternalLink size={14} style={{ color: 'var(--color-primary)', cursor: 'pointer' }} />
                  </div>
                ))}
              </div>
            )}

            {/* Language dropdown for translation */}
            {showLangDropdown && (
              <div style={{
                position: 'fixed', inset: 0, zIndex: 300,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div onClick={() => setShowLangDropdown(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
                <div style={{
                  position: 'relative', width: '320px', maxHeight: '400px',
                  background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-xl)',
                  boxShadow: 'var(--shadow-xl)', overflow: 'hidden',
                }}>
                  <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
                    <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)' }}>Select Language</span>
                  </div>
                  <div style={{ padding: 'var(--space-2)', maxHeight: '300px', overflowY: 'auto' }}>
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => { setShowLangDropdown(false); handleTransform('translation'); }}
                        style={{
                          width: '100%', textAlign: 'left',
                          padding: 'var(--space-3) var(--space-4)',
                          background: 'none', border: 'none', borderRadius: 'var(--radius-lg)',
                          fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-bg-secondary)')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ── CHAT TAB ── */
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {state.chatMessages.map((msg) => (
                <div key={msg.id} style={{
                  display: 'flex', gap: 'var(--space-3)',
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                }}>
                  {/* Avatar */}
                  <div style={{
                    width: '28px', height: '28px', borderRadius: 'var(--radius-full)', flexShrink: 0,
                    background: msg.role === 'assistant' ? 'var(--color-text-primary)' : 'var(--color-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontSize: '12px', fontWeight: 'var(--font-weight-bold)',
                  }}>
                    {msg.role === 'assistant' ? <Sparkles size={14} /> : 'Y'}
                  </div>
                  {/* Bubble */}
                  <div style={{
                    maxWidth: '85%',
                    padding: 'var(--space-3) var(--space-4)',
                    borderRadius: 'var(--radius-xl)',
                    background: msg.role === 'user' ? 'var(--color-primary)' : 'var(--color-bg-secondary)',
                    color: msg.role === 'user' ? 'white' : 'var(--color-text-primary)',
                    fontSize: 'var(--font-size-sm)',
                    lineHeight: 'var(--line-height-relaxed)',
                    whiteSpace: 'pre-wrap',
                  }}>
                    {msg.content}
                    {/* Citations */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div style={{ marginTop: 'var(--space-3)', paddingTop: 'var(--space-2)', borderTop: '1px solid var(--color-border-subtle)' }}>
                        <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-1)' }}>Sources:</div>
                        {msg.citations.map((c, i) => (
                          <div key={i} style={{
                            fontSize: '11px', color: 'var(--color-primary)',
                            padding: '2px 0', cursor: 'pointer',
                          }}>
                            [{i + 1}] {c.sourceName}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {state.chatLoading && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2)' }}>
                  <Loader2 size={16} style={{ color: 'var(--color-primary)', animation: 'spin 1s linear infinite' }} />
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>Thinking...</span>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div style={{
              padding: 'var(--space-3) var(--space-4)',
              borderTop: '1px solid var(--color-border-subtle)',
              display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-end',
            }}>
              <div style={{
                flex: 1, display: 'flex', alignItems: 'center',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                padding: '0 var(--space-2)',
                background: 'var(--color-bg-primary)',
              }}>
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendChat()}
                  placeholder="Ask about your sources..."
                  style={{
                    flex: 1, padding: 'var(--space-3) var(--space-2)',
                    border: 'none', outline: 'none', background: 'transparent',
                    fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
                  }}
                />
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', padding: '4px', display: 'flex' }}
                  title="Voice input"
                >
                  <Mic size={16} />
                </button>
              </div>
              <button
                type="button"
                onClick={handleSendChat}
                disabled={!chatInput.trim() || state.chatLoading}
                style={{
                  width: '36px', height: '36px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: chatInput.trim() ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                  color: chatInput.trim() ? 'white' : 'var(--color-text-tertiary)',
                  border: 'none', borderRadius: 'var(--radius-lg)',
                  cursor: chatInput.trim() ? 'pointer' : 'default',
                  transition: 'all var(--transition-fast)',
                  flexShrink: 0,
                }}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
