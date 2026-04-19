'use client';

import { useState } from 'react';
import { searchAIData } from '@/lib/mock-data';
import Link from 'next/link';
import { Search, X, ThumbsUp, ThumbsDown, Sparkles, FileText, BookOpen } from 'lucide-react';

type ViewState = 'empty' | 'results' | 'rag';

export default function SearchAIPage() {
  const d = searchAIData;
  const [query, setQuery] = useState('');
  const [viewState, setViewState] = useState<ViewState>('empty');
  const [activeFilter, setActiveFilter] = useState('All contents');

  const handleSearch = () => {
    if (!query.trim()) return;
    if (query.length > 30) {
      setViewState('rag');
    } else {
      setViewState('results');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(8px)',
        paddingTop: '80px',
        overflowY: 'auto',
      }}
    >
      {/* Close */}
      <Link
        href="/"
        style={{
          position: 'absolute',
          top: 'var(--space-4)',
          right: 'var(--space-4)',
          color: 'var(--color-text-tertiary)',
          textDecoration: 'none',
          display: 'flex',
        }}
      >
        <X size={20} />
      </Link>

      {/* Main panel */}
      <div style={{ width: '800px', maxWidth: '90vw', paddingBottom: 'var(--space-10)' }}>
        {/* Search input */}
        <div style={{ position: 'relative', marginBottom: 'var(--space-4)' }}>
          <Search
            size={20}
            style={{
              position: 'absolute',
              left: 'var(--space-4)',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-tertiary)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search for course, quiz, or ask AI..."
            autoFocus
            style={{
              width: '100%',
              height: '56px',
              padding: '0 var(--space-6) 0 48px',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              fontSize: 'var(--font-size-lg)',
              color: 'var(--color-text-primary)',
              outline: 'none',
              boxShadow: 'var(--shadow-lg)',
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(''); setViewState('empty'); }}
              style={{
                position: 'absolute',
                right: 'var(--space-4)',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--color-text-tertiary)',
                display: 'flex',
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
          {d.filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              style={{
                padding: 'var(--space-2) var(--space-3)',
                borderRadius: 'var(--radius-full)',
                border: activeFilter === filter ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                background: activeFilter === filter ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)',
                color: activeFilter === filter ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                cursor: 'pointer',
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Content based on state */}
        {viewState === 'empty' && (
          <div>
            {/* Suggestion cards */}
            <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
              {d.suggestions.map((sug) => (
                <button
                  key={sug.id}
                  type="button"
                  onClick={() => { setQuery(sug.title); setViewState('rag'); }}
                  style={{
                    flex: 1,
                    padding: 'var(--space-4)',
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'flex',
                    gap: 'var(--space-3)',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{
                    width: '48px', height: '48px', borderRadius: 'var(--radius-lg)',
                    background: sug.thumbnailColor, flexShrink: 0,
                  }} />
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-relaxed)' }}>
                    {sug.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {viewState === 'results' && (
          <div style={{
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
          }}>
            {d.results.map((result, i) => (
              <Link
                key={result.id}
                href={`/content/${result.id}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-3) var(--space-4)',
                  borderBottom: i < d.results.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div style={{
                  width: '8px', height: '8px', borderRadius: 'var(--radius-full)',
                  background: result.typeColor, flexShrink: 0,
                }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <span style={{
                      fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
                      color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {result.title}
                    </span>
                    <span style={{
                      padding: '2px 6px', borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
                      background: result.typeColor, color: 'var(--color-text-on-primary)', flexShrink: 0,
                    }}>
                      {result.type}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {viewState === 'rag' && (
          <div style={{
            background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-6)',
          }}>
            {/* AI indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>
                AI Response
              </span>
            </div>

            {/* RAG text */}
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', lineHeight: '1.8', marginBottom: 'var(--space-6)', whiteSpace: 'pre-wrap' }}>
              {d.ragResponse.text.split('**').map((part, i) =>
                i % 2 === 1
                  ? <strong key={i}>{part}</strong>
                  : <span key={i}>{part}</span>
              )}
            </div>

            {/* Source card */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              marginBottom: 'var(--space-4)',
            }}>
              <BookOpen size={16} style={{ color: d.ragResponse.source.typeColor, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>
                  {d.ragResponse.source.title}
                </div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: d.ragResponse.source.typeColor }}>
                  {d.ragResponse.source.type}
                </span>
              </div>
            </div>

            {/* Feedback */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Was this helpful?</span>
              <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', display: 'flex', padding: 'var(--space-1)' }}>
                <ThumbsUp size={14} />
              </button>
              <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', display: 'flex', padding: 'var(--space-1)' }}>
                <ThumbsDown size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
