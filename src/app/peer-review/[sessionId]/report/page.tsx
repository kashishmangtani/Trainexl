'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Star, Download, Share2, TrendingUp, TrendingDown, BarChart3, Clock, MessageSquare } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import ProgressBar from '@/components/shared/ProgressBar';
import NavigationTabs from '@/components/shared/NavigationTabs';
import { MOCK_SESSIONS, MOCK_REPORT } from '@/lib/peer-review/constants';

const REPORT_TABS = ['Overview', 'Parameters', 'Behavioral', 'Improvement'];

export default function InterviewReportPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const session = MOCK_SESSIONS[0];
  const report = MOCK_REPORT;

  const scoreColor = (score: number) => score >= 80 ? 'var(--color-green)' : score >= 60 ? 'var(--color-amber)' : 'var(--color-red)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <Link href="/peer-review" style={{ color: 'var(--color-text-secondary)', display: 'flex' }}><ArrowLeft size={20} /></Link>
          <div>
            <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
              Interview Report
            </h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>{session.title}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button type="button" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', cursor: 'pointer', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
            <Download size={14} /> Export PDF
          </button>
          <button type="button" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', cursor: 'pointer', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
            <Share2 size={14} /> Share
          </button>
          <Link href={`/peer-review/${session.id}/review`} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', border: 'none', borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)', cursor: 'pointer', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'white', textDecoration: 'none' }}>
            <MessageSquare size={14} /> Mentor Review
          </Link>
        </div>
      </div>

      {/* Score Header Card */}
      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
        {/* Score Ring */}
        <div style={{ position: 'relative', width: '120px', height: '120px', flexShrink: 0 }}>
          <svg viewBox="0 0 120 120" width="120" height="120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--color-border)" strokeWidth="8" />
            <circle cx="60" cy="60" r="52" fill="none" stroke={scoreColor(report.compositeScore)} strokeWidth="8"
              strokeDasharray={`${(report.compositeScore / 100) * 326.73} 326.73`}
              strokeLinecap="round" transform="rotate(-90 60 60)" style={{ transition: 'stroke-dasharray 1s ease' }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '32px', fontWeight: 'var(--font-weight-bold)', color: scoreColor(report.compositeScore), lineHeight: 1 }}>{report.compositeScore}</span>
            <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>/100</span>
          </div>
        </div>

        {/* Candidate Info */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
            <Avatar size={40} initials={session.candidateInitials} color={session.candidateColor} />
            <div>
              <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{session.candidateName}</div>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill={s <= report.starRating ? 'var(--color-amber)' : 'none'} stroke={s <= report.starRating ? 'var(--color-amber)' : 'var(--color-border)'} />
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-5)' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}><Clock size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />{session.durationMinutes} min</span>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{session.questionCount} questions</span>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>{session.type} • {session.difficulty}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-green)' }}>{report.strengths.length}</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>Strengths</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-amber)' }}>{report.weaknesses.length}</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>To Improve</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <NavigationTabs tabs={REPORT_TABS} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab Content */}
      {activeTab === 'Overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
          {/* Strengths */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <TrendingUp size={16} style={{ color: 'var(--color-green)' }} />
              <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>Strengths</span>
            </div>
            {report.strengths.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: i < report.strengths.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
                <span style={{ color: 'var(--color-green)', fontSize: 'var(--font-size-sm)', lineHeight: 1.2 }}>✓</span>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-relaxed)' }}>{s}</span>
              </div>
            ))}
          </div>

          {/* Weaknesses */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <TrendingDown size={16} style={{ color: 'var(--color-amber)' }} />
              <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>Areas for Improvement</span>
            </div>
            {report.weaknesses.map((w, i) => (
              <div key={i} style={{ display: 'flex', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: i < report.weaknesses.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
                <span style={{ color: 'var(--color-amber)', fontSize: 'var(--font-size-sm)', lineHeight: 1.2 }}>△</span>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-relaxed)' }}>{w}</span>
              </div>
            ))}
          </div>

          {/* Narrative Summary */}
          <div style={{ gridColumn: '1 / -1', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>AI Summary</div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)', margin: 0 }}>
              {report.narrativeSummary}
            </p>
          </div>

          {/* Peer Benchmark */}
          <div style={{ gridColumn: '1 / -1', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              <BarChart3 size={16} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>Peer Benchmark</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {report.peerBenchmark.map((b) => (
                <div key={b.parameter}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{b.parameter}</span>
                    <span style={{ fontSize: 'var(--font-size-xs)', color: b.candidateScore > b.avgScore ? 'var(--color-green)' : 'var(--color-amber)' }}>
                      {b.candidateScore > b.avgScore ? '+' : ''}{b.candidateScore - b.avgScore} vs avg
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                    <div style={{ flex: 1 }}><ProgressBar value={b.candidateScore} max={100} height={6} /></div>
                    <span style={{ fontSize: '11px', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', minWidth: '28px', textAlign: 'right' }}>{b.candidateScore}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Parameters' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
          {report.parameterScores.map((p) => (
            <div key={p.parameter} style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <span style={{ fontSize: '20px' }}>{p.icon}</span>
                  <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{p.parameter}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <span style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: scoreColor(p.rawScore) }}>{p.rawScore}</span>
                  <div style={{ display: 'flex', gap: '1px' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill={s <= p.starRating ? 'var(--color-amber)' : 'none'} stroke={s <= p.starRating ? 'var(--color-amber)' : 'var(--color-border)'} />
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ marginBottom: 'var(--space-3)' }}>
                <ProgressBar value={p.rawScore} max={100} height={6} />
              </div>
              {p.subMetrics.map((sm) => (
                <div key={sm.name} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-2) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{sm.name}</span>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: scoreColor(sm.score) }}>{sm.score}</span>
                </div>
              ))}
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-3)', lineHeight: 'var(--line-height-relaxed)' }}>
                {p.aiJustification}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Behavioral' && (
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)' }}>
          <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-4)' }}>Emotion Timeline</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '200px', padding: '0 var(--space-2)' }}>
            {report.emotionTimeline.map((point, i) => {
              const emotionColors: Record<string, string> = { neutral: 'var(--color-text-tertiary)', happy: 'var(--color-green)', confident: 'var(--color-primary)', focused: 'var(--color-cyan)', stressed: 'var(--color-red)', surprised: 'var(--color-amber)', confused: 'var(--color-magenta)' };
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '100%', height: `${point.confidence * 180}px`, background: emotionColors[point.emotion] || 'var(--color-border)', borderRadius: '4px 4px 0 0', transition: 'height 0.5s ease', opacity: 0.7 }} title={`${point.emotion} (${Math.round(point.confidence * 100)}%)`} />
                  <span style={{ fontSize: '9px', color: 'var(--color-text-tertiary)', transform: 'rotate(-45deg)', whiteSpace: 'nowrap' }}>
                    {Math.floor(point.time / 60)}m
                  </span>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', marginTop: 'var(--space-4)', justifyContent: 'center' }}>
            {['neutral', 'happy', 'confident', 'focused', 'stressed'].map((e) => {
              const colors: Record<string, string> = { neutral: 'var(--color-text-tertiary)', happy: 'var(--color-green)', confident: 'var(--color-primary)', focused: 'var(--color-cyan)', stressed: 'var(--color-red)' };
              return (
                <div key={e} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: colors[e] }} />
                  {e.charAt(0).toUpperCase() + e.slice(1)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'Improvement' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {report.improvementPlan.map((item, i) => (
            <div key={i} style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', display: 'flex', gap: 'var(--space-4)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)', flexShrink: 0 }}>
                {i + 1}
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: '4px' }}>{item.area}</div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)', margin: 0 }}>{item.action}</p>
                <span style={{ display: 'inline-block', marginTop: 'var(--space-2)', padding: '2px 10px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 'var(--font-weight-semibold)' }}>
                  {item.timeline}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
