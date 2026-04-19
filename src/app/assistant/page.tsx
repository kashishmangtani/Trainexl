'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Send, Sparkles, Plus, Search, BookOpen, FileText, MessageSquare,
  Mic, Paperclip, ChevronRight, RefreshCw, Copy, ThumbsUp, ThumbsDown,
  Bookmark, Lightbulb, Target, FileQuestion, Languages, Zap,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  citations?: { title: string; href: string }[];
}

interface Conversation {
  id: string;
  title: string;
  preview: string;
  updatedAt: string;
  messages: Message[];
}

const QUICK_ACTIONS = [
  { icon: Lightbulb, label: 'Explain like I\'m new', color: 'var(--color-amber)' },
  { icon: FileText,  label: 'Summarize this lesson', color: 'var(--color-cyan)' },
  { icon: Target,    label: 'Quiz me on this topic', color: 'var(--color-primary)' },
  { icon: BookOpen,  label: 'Real classroom example', color: 'var(--color-green)' },
  { icon: Languages, label: 'Translate to Hindi', color: 'var(--color-magenta)' },
  { icon: Zap,       label: 'Make a flashcard set', color: 'var(--color-red)' },
];

const SUGGESTED_PROMPTS = [
  'How can I use AI to differentiate instruction in a mixed-ability class?',
  'Generate a 30-minute lesson plan on photosynthesis using the 5E model',
  'Create a rubric for assessing student presentations',
  'What are evidence-based strategies for managing a noisy classroom?',
  'Explain spaced repetition and how I can use it with my students',
  'Suggest 5 AI tools that respect student privacy (FERPA-compliant)',
];

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    title: 'AI in lesson planning',
    preview: 'Show me how to use AI for differentiated instruction',
    updatedAt: '2h ago',
    messages: [],
  },
  {
    id: 'c2',
    title: 'Photosynthesis lesson ideas',
    preview: 'Generate hands-on activities for grade 6',
    updatedAt: 'Yesterday',
    messages: [],
  },
  {
    id: 'c3',
    title: 'Assessment rubric design',
    preview: 'Help me build a rubric for project-based learning',
    updatedAt: '3 days ago',
    messages: [],
  },
  {
    id: 'c4',
    title: 'Classroom management tips',
    preview: 'Strategies for the first week of school',
    updatedAt: '1 week ago',
    messages: [],
  },
];

const MOCK_RESPONSE = `Great question! Differentiating instruction with AI is one of the most practical ways to support a mixed-ability classroom. Here are three concrete strategies you can try this week:

**1. Generate tiered reading passages**
Use a tool like ChatGPT or Claude to take a single article and rewrite it at three reading levels (e.g., grade 4, grade 6, grade 8). Same content, different access points. Try this prompt: *"Rewrite this paragraph at a grade 4 reading level, keeping all key vocabulary."*

**2. Create choice boards instantly**
Ask the AI to generate a 3×3 choice board with activities at varying complexity for the same learning objective. Students self-select based on confidence — and you get instant differentiation.

**3. Build personalized scaffolds**
For students who need extra support, generate sentence starters, graphic organizers, or step-by-step task cards in seconds. For advanced learners, ask for extension questions that push deeper thinking.

A word of caution: always review AI output before sharing with students. AI sometimes produces plausible-sounding but incorrect content, and you're the expert on your learners.

Would you like me to walk through a specific example with a topic you're teaching this week?`;

export default function AssistantPage() {
  const [conversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isThinking) return;
    const userMsg: Message = {
      id: `m${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    setTimeout(() => {
      const assistantMsg: Message = {
        id: `m${Date.now() + 1}`,
        role: 'assistant',
        content: MOCK_RESPONSE,
        timestamp: new Date(),
        citations: [
          { title: 'AI Literacy for Educators · Module 4', href: '/learning-path/lp-1' },
          { title: 'Differentiation in Mixed-Ability Classrooms', href: '/content/c-2' },
        ],
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsThinking(false);
    }, 1400);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  const newChat = () => {
    setMessages([]);
    setActiveConversationId(null);
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '260px 1fr',
      gap: 0,
      height: 'calc(100vh - var(--space-12))',
      margin: 'calc(-1 * var(--space-6))',
      background: 'var(--color-bg-secondary)',
    }}>
      {/* Sidebar */}
      <aside style={{
        background: 'var(--color-bg-primary)',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
          <button
            onClick={newChat}
            style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
              width: '100%',
              padding: 'var(--space-3)',
              background: 'var(--color-primary)', color: 'white',
              border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              cursor: 'pointer',
              justifyContent: 'center',
            }}
          >
            <Plus size={14} /> New Chat
          </button>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
            background: 'var(--color-bg-secondary)',
            marginTop: 'var(--space-3)',
          }}>
            <Search size={12} style={{ color: 'var(--color-text-tertiary)' }} />
            <input
              type="text"
              placeholder="Search chats..."
              style={{
                border: 'none', outline: 'none', background: 'transparent',
                fontSize: '12px', color: 'var(--color-text-primary)', width: '100%',
              }}
            />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-3)' }}>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', padding: '0 var(--space-2)', marginBottom: 'var(--space-2)' }}>
            Recent
          </div>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConversationId(conv.id)}
              style={{
                display: 'flex', flexDirection: 'column', gap: '2px',
                width: '100%',
                padding: 'var(--space-2) var(--space-3)',
                background: activeConversationId === conv.id ? 'var(--color-bg-tertiary)' : 'transparent',
                border: 'none', borderRadius: 'var(--radius-md)',
                cursor: 'pointer', textAlign: 'left',
                marginBottom: '2px',
              }}
            >
              <div style={{
                fontSize: 'var(--font-size-xs)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-text-primary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                width: '100%',
              }}>
                {conv.title}
              </div>
              <div style={{
                fontSize: '10px',
                color: 'var(--color-text-tertiary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                width: '100%',
              }}>
                {conv.preview}
              </div>
              <div style={{ fontSize: '9px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{conv.updatedAt}</div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main chat */}
      <main style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{
          padding: 'var(--space-4) var(--space-6)',
          borderBottom: '1px solid var(--color-border)',
          background: 'var(--color-bg-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div style={{
              width: '36px', height: '36px',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Sparkles size={18} style={{ color: 'white' }} />
            </div>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                Trenning AI Tutor
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
                Your personal teaching companion · Always available
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button style={iconBtn}><Bookmark size={14} /></button>
            <button style={iconBtn}><RefreshCw size={14} /></button>
          </div>
        </div>

        {/* Messages or empty state */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-6)' }}>
          {messages.length === 0 ? (
            <EmptyState onPromptClick={handleQuickPrompt} />
          ) : (
            <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              {isThinking && <ThinkingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Composer */}
        <div style={{
          padding: 'var(--space-4) var(--space-6)',
          background: 'var(--color-bg-primary)',
          borderTop: '1px solid var(--color-border)',
        }}>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {messages.length > 0 && (
              <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-3)', flexWrap: 'wrap' }}>
                {QUICK_ACTIONS.slice(0, 4).map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.label}
                      onClick={() => handleQuickPrompt(action.label)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        padding: '6px 12px',
                        background: 'var(--color-bg-tertiary)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '11px',
                        color: 'var(--color-text-secondary)',
                        cursor: 'pointer',
                      }}
                    >
                      <Icon size={11} style={{ color: action.color }} /> {action.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 'var(--space-2)',
              padding: 'var(--space-3)',
              background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
            }}>
              <button style={composerIconBtn}><Paperclip size={16} /></button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask anything about teaching, AI, or lesson planning..."
                rows={1}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-primary)',
                  resize: 'none',
                  fontFamily: 'inherit',
                  maxHeight: '120px',
                  padding: '6px 0',
                  lineHeight: 1.5,
                }}
              />
              <button style={composerIconBtn}><Mic size={16} /></button>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isThinking}
                style={{
                  width: '36px', height: '36px',
                  background: input.trim() && !isThinking ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                  color: input.trim() && !isThinking ? 'white' : 'var(--color-text-tertiary)',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: input.trim() && !isThinking ? 'pointer' : 'not-allowed',
                  flexShrink: 0,
                }}
              >
                <Send size={14} />
              </button>
            </div>
            <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', textAlign: 'center', marginTop: 'var(--space-2)' }}>
              AI responses may be inaccurate. Always verify before using in your classroom.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────

function EmptyState({ onPromptClick }: { onPromptClick: (p: string) => void }) {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: 'var(--space-8) 0' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
        <div style={{
          width: '72px', height: '72px',
          borderRadius: 'var(--radius-2xl)',
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto var(--space-4)',
          boxShadow: 'var(--shadow-lg)',
        }}>
          <Sparkles size={32} style={{ color: 'white' }} />
        </div>
        <h2 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-2)' }}>
          How can I help you teach today?
        </h2>
        <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', margin: 0 }}>
          Ask anything about pedagogy, AI tools, lesson planning, or your courses
        </p>
      </div>

      <div style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>
          Quick Actions
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                onClick={() => onPromptClick(action.label)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                  padding: 'var(--space-3) var(--space-4)',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = action.color;
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  width: '32px', height: '32px',
                  borderRadius: 'var(--radius-md)',
                  background: `${action.color}15`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={15} style={{ color: action.color }} />
                </div>
                <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>
          Try asking
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => onPromptClick(prompt)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)',
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; }}
            >
              <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{prompt}</span>
              <ChevronRight size={14} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)', flexDirection: isUser ? 'row-reverse' : 'row' }}>
      <div style={{
        width: '36px', height: '36px',
        borderRadius: 'var(--radius-full)',
        background: isUser ? 'var(--color-amber)' : 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        color: 'white',
        fontSize: '12px',
        fontWeight: 'var(--font-weight-bold)',
      }}>
        {isUser ? 'RF' : <Sparkles size={16} />}
      </div>
      <div style={{ maxWidth: '80%', display: 'flex', flexDirection: 'column', alignItems: isUser ? 'flex-end' : 'flex-start', gap: 'var(--space-2)' }}>
        <div style={{
          padding: 'var(--space-3) var(--space-4)',
          background: isUser ? 'var(--color-primary)' : 'var(--color-bg-primary)',
          color: isUser ? 'white' : 'var(--color-text-primary)',
          border: isUser ? 'none' : '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          fontSize: 'var(--font-size-sm)',
          lineHeight: 1.6,
          whiteSpace: 'pre-wrap',
        }}>
          {message.content.split('\n').map((line, i) => {
            if (line.startsWith('**') && line.endsWith('**')) {
              return <div key={i} style={{ fontWeight: 'var(--font-weight-bold)', marginTop: i > 0 ? '12px' : '0', marginBottom: '4px' }}>{line.replace(/\*\*/g, '')}</div>;
            }
            return <div key={i}>{line}</div>;
          })}
        </div>

        {!isUser && message.citations && message.citations.length > 0 && (
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            {message.citations.map((c, i) => (
              <a key={i} href={c.href} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '4px 10px',
                background: 'var(--color-bg-tertiary)',
                borderRadius: 'var(--radius-full)',
                fontSize: '11px',
                color: 'var(--color-primary)',
                fontWeight: 'var(--font-weight-semibold)',
                textDecoration: 'none',
                border: '1px solid var(--color-border)',
              }}>
                <BookOpen size={11} /> {c.title}
              </a>
            ))}
          </div>
        )}

        {!isUser && (
          <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
            <button style={msgActionBtn}><Copy size={12} /></button>
            <button style={msgActionBtn}><ThumbsUp size={12} /></button>
            <button style={msgActionBtn}><ThumbsDown size={12} /></button>
            <button style={msgActionBtn}><RefreshCw size={12} /></button>
          </div>
        )}
      </div>
    </div>
  );
}

function ThinkingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
      <div style={{
        width: '36px', height: '36px',
        borderRadius: 'var(--radius-full)',
        background: 'linear-gradient(135deg, var(--color-primary), var(--color-magenta))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Sparkles size={16} style={{ color: 'white' }} />
      </div>
      <div style={{
        padding: 'var(--space-3) var(--space-4)',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
      }}>
        <div className="thinking-dot" style={dotStyle(0)} />
        <div className="thinking-dot" style={dotStyle(150)} />
        <div className="thinking-dot" style={dotStyle(300)} />
        <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginLeft: '4px' }}>Thinking...</span>
        <style jsx>{`
          @keyframes pulse {
            0%, 80%, 100% { opacity: 0.3; }
            40% { opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
}

function dotStyle(delay: number): React.CSSProperties {
  return {
    width: '6px', height: '6px', borderRadius: '50%',
    background: 'var(--color-text-tertiary)',
    animation: `pulse 1.4s ease-in-out ${delay}ms infinite`,
  };
}

const iconBtn: React.CSSProperties = {
  width: '32px', height: '32px',
  background: 'var(--color-bg-secondary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--color-text-secondary)',
  cursor: 'pointer',
};

const composerIconBtn: React.CSSProperties = {
  width: '32px', height: '32px',
  background: 'transparent',
  border: 'none',
  borderRadius: 'var(--radius-md)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--color-text-tertiary)',
  cursor: 'pointer',
  flexShrink: 0,
};

const msgActionBtn: React.CSSProperties = {
  width: '24px', height: '24px',
  background: 'transparent',
  border: 'none',
  borderRadius: 'var(--radius-sm)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--color-text-tertiary)',
  cursor: 'pointer',
};
