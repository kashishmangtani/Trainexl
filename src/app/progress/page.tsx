'use client';

import { useMemo } from 'react';
import {
  TrendingUp, Clock, Award, Flame, Target, BookOpen,
  ArrowUpRight, ArrowDownRight, Sparkles, ChevronRight,
} from 'lucide-react';
import { MOCK_PATHS, MOCK_ENROLLMENTS } from '@/lib/learning-paths/constants';

// ─── Mock learning analytics ──────────────────────────────────

const SKILL_RADAR = [
  { skill: 'Pedagogy',         score: 82, prev: 71, color: 'var(--color-primary)' },
  { skill: 'AI Literacy',      score: 64, prev: 38, color: 'var(--color-magenta)' },
  { skill: 'Tech Tools',       score: 71, prev: 60, color: 'var(--color-cyan)' },
  { skill: 'Assessment',       score: 58, prev: 55, color: 'var(--color-amber)' },
  { skill: 'Classroom Mgmt',   score: 88, prev: 85, color: 'var(--color-green)' },
  { skill: 'Content Creation', score: 47, prev: 30, color: 'var(--color-red)' },
];

// 12-week heatmap (84 days). Realistic streak data.
function buildHeatmap() {
  const days: { date: string; value: number }[] = [];
  const today = new Date('2026-04-07');
  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dayOfWeek = d.getDay();
    let value = 0;
    if (dayOfWeek !== 0 && dayOfWeek !== 6) value = Math.random() > 0.25 ? Math.floor(Math.random() * 4) + 1 : 0;
    else value = Math.random() > 0.6 ? Math.floor(Math.random() * 3) + 1 : 0;
    if (i < 7) value = Math.max(value, 2);
    days.push({ date: d.toISOString().split('T')[0], value });
  }
  return days;
}

const HEATMAP = buildHeatmap();

const TIME_OF_DAY = [
  { hour: '6am',  minutes: 8 },
  { hour: '8am',  minutes: 22 },
  { hour: '10am', minutes: 14 },
  { hour: '12pm', minutes: 32 },
  { hour: '2pm',  minutes: 18 },
  { hour: '4pm',  minutes: 12 },
  { hour: '6pm',  minutes: 48 },
  { hour: '8pm',  minutes: 64 },
  { hour: '10pm', minutes: 28 },
];

const QUIZ_TREND = [62, 68, 71, 75, 73, 80, 84, 82, 87, 91, 88, 92];

export default function ProgressPage() {
  const totals = useMemo(() => {
    const totalMinutes = MOCK_ENROLLMENTS.reduce((s, e) => s + e.totalTimeSpentMinutes, 0);
    const completedModules = MOCK_ENROLLMENTS.reduce((s, e) => s + e.completedModules.length, 0);
    const longestStreak = Math.max(...MOCK_ENROLLMENTS.map((e) => e.streak), 0);
    const avgQuiz = Math.round(QUIZ_TREND.reduce((a, b) => a + b, 0) / QUIZ_TREND.length);
    return { totalMinutes, completedModules, longestStreak, avgQuiz };
  }, []);

  const weakSkills = [...SKILL_RADAR].sort((a, b) => a.score - b.score).slice(0, 3);
  const strongSkills = [...SKILL_RADAR].sort((a, b) => b.score - a.score).slice(0, 3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
          My Progress
        </h1>
        <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
          Your learning growth, time invested, and skill mastery
        </p>
      </div>

      {/* Top stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        <StatTile icon={Clock} label="Total Hours" value={`${Math.round(totals.totalMinutes / 60)}h`} delta="+12h vs last month" trendUp color="var(--color-cyan)" />
        <StatTile icon={BookOpen} label="Modules Completed" value={totals.completedModules} delta="+5 this week" trendUp color="var(--color-primary)" />
        <StatTile icon={Flame} label="Current Streak" value={`${totals.longestStreak} days`} delta="Personal best!" trendUp color="var(--color-amber)" />
        <StatTile icon={Target} label="Avg Quiz Score" value={`${totals.avgQuiz}%`} delta="+8% vs last month" trendUp color="var(--color-green)" />
      </div>

      {/* Heatmap + Radar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'var(--space-4)' }}>
        <Card>
          <CardHeader title="Learning Rhythm" subtitle="Your activity over the last 12 weeks" />
          <Heatmap days={HEATMAP} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'var(--space-4)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>Less</span>
              {[0, 1, 2, 3, 4].map((v) => (
                <div key={v} style={{
                  width: '12px', height: '12px', borderRadius: '3px',
                  background: heatColor(v),
                }} />
              ))}
              <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>More</span>
            </div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
              <strong style={{ color: 'var(--color-text-primary)' }}>{HEATMAP.filter((d) => d.value > 0).length}</strong> active days · longest streak <strong style={{ color: 'var(--color-text-primary)' }}>{totals.longestStreak} days</strong>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Skill Mastery" subtitle="Score across 6 dimensions" />
          <RadarChart data={SKILL_RADAR} />
        </Card>
      </div>

      {/* Weak / Strong */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        <Card>
          <CardHeader title="Areas to Strengthen" subtitle="Lowest skill scores — top recommendations" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {weakSkills.map((s) => (
              <SkillRow key={s.skill} skill={s} cta="Strengthen" />
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Your Strongest Skills" subtitle="Where you excel — consider mentoring" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {strongSkills.map((s) => (
              <SkillRow key={s.skill} skill={s} cta="Mentor others" />
            ))}
          </div>
        </Card>
      </div>

      {/* Time of day + Quiz trend */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 'var(--space-4)' }}>
        <Card>
          <CardHeader title="When You Learn Best" subtitle="Average time spent per hour" />
          <TimeOfDayChart data={TIME_OF_DAY} />
          <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Sparkles size={14} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
              You learn most at <strong style={{ color: 'var(--color-text-primary)' }}>8 PM</strong>. We'll send your reminders then.
            </span>
          </div>
        </Card>

        <Card>
          <CardHeader title="Quiz Score Trend" subtitle="Last 12 quizzes" />
          <LineChart data={QUIZ_TREND} />
        </Card>
      </div>

      {/* Per-path mini cards */}
      <div>
        <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)' }}>
          Progress per Path
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
          {MOCK_ENROLLMENTS.map((enrollment) => {
            const path = MOCK_PATHS.find((p) => p.id === enrollment.pathId);
            if (!path) return null;
            const pct = Math.round((enrollment.completedModules.length / path.totalModules) * 100);
            return (
              <Card key={enrollment.id}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-lg)', background: path.coverColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>
                    {path.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{path.title}</div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{enrollment.completedModules.length} of {path.totalModules} modules · {Math.round(enrollment.totalTimeSpentMinutes / 60)}h spent</div>
                  </div>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>{pct}%</div>
                </div>
                <div style={{ height: '8px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: 'var(--color-primary)', borderRadius: 'var(--radius-full)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-3)', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
                  <span>Predicted: {enrollment.predictedCompletionDate ? new Date(enrollment.predictedCompletionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—'}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-amber)' }}>
                    <Flame size={11} /> {enrollment.streak}-day streak
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      padding: 'var(--space-5)', background: 'var(--color-bg-primary)',
      border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
    }}>
      {children}
    </div>
  );
}

function CardHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: 'var(--space-4)' }}>
      <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>{title}</h3>
      {subtitle && <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 0, marginTop: '2px' }}>{subtitle}</p>}
    </div>
  );
}

function StatTile({ icon: Icon, label, value, delta, trendUp, color }: any) {
  const TrendIcon = trendUp ? ArrowUpRight : ArrowDownRight;
  return (
    <div style={{
      padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
      border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: 'var(--radius-lg)',
          background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} style={{ color }} />
        </div>
        <span style={{
          display: 'flex', alignItems: 'center', gap: '2px',
          fontSize: '10px', fontWeight: 'var(--font-weight-semibold)',
          color: trendUp ? 'var(--color-green)' : 'var(--color-red)',
          padding: '3px 6px', background: trendUp ? '#D1FAE5' : '#FEE2E2',
          borderRadius: 'var(--radius-full)',
        }}>
          <TrendIcon size={10} /> {delta}
        </span>
      </div>
      <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>{label}</div>
    </div>
  );
}

function heatColor(v: number): string {
  if (v === 0) return 'var(--color-bg-tertiary)';
  if (v === 1) return '#C7D2FE';
  if (v === 2) return '#A5B4FC';
  if (v === 3) return '#818CF8';
  return '#6466E9';
}

function Heatmap({ days }: { days: { date: string; value: number }[] }) {
  // Group into weeks (12 columns of 7 days)
  const weeks: { date: string; value: number }[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div style={{ display: 'flex', gap: '4px', overflowX: 'auto' }}>
      {weeks.map((week, wi) => (
        <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {week.map((day) => (
            <div
              key={day.date}
              title={`${day.date}: ${day.value} sessions`}
              style={{
                width: '14px', height: '14px',
                borderRadius: '3px',
                background: heatColor(day.value),
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function RadarChart({ data }: { data: typeof SKILL_RADAR }) {
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const r = 90;
  const angleStep = (Math.PI * 2) / data.length;

  const points = data.map((d, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const dist = (d.score / 100) * r;
    return {
      x: cx + Math.cos(angle) * dist,
      y: cy + Math.sin(angle) * dist,
    };
  });

  const labelPoints = data.map((_, i) => {
    const angle = i * angleStep - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * (r + 18),
      y: cy + Math.sin(angle) * (r + 18),
    };
  });

  const polyPoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <svg width={size} height={size}>
        {[0.25, 0.5, 0.75, 1].map((scale) => (
          <polygon
            key={scale}
            points={data.map((_, i) => {
              const angle = i * angleStep - Math.PI / 2;
              return `${cx + Math.cos(angle) * r * scale},${cy + Math.sin(angle) * r * scale}`;
            }).join(' ')}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth={1}
          />
        ))}
        {data.map((_, i) => {
          const angle = i * angleStep - Math.PI / 2;
          return (
            <line
              key={i}
              x1={cx} y1={cy}
              x2={cx + Math.cos(angle) * r}
              y2={cy + Math.sin(angle) * r}
              stroke="var(--color-border)"
              strokeWidth={1}
            />
          );
        })}
        <polygon
          points={polyPoints}
          fill="rgba(100, 102, 233, 0.2)"
          stroke="var(--color-primary)"
          strokeWidth={2}
        />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill="var(--color-primary)" />
        ))}
        {labelPoints.map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--color-text-secondary)"
          >
            {data[i].skill}
          </text>
        ))}
      </svg>
    </div>
  );
}

function SkillRow({ skill, cta }: { skill: typeof SKILL_RADAR[0]; cta: string }) {
  const delta = skill.score - skill.prev;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
      padding: 'var(--space-3)', background: 'var(--color-bg-tertiary)',
      borderRadius: 'var(--radius-lg)',
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{skill.skill}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)', color: skill.color }}>{skill.score}%</span>
            {delta !== 0 && (
              <span style={{ fontSize: '10px', color: delta > 0 ? 'var(--color-green)' : 'var(--color-red)' }}>
                {delta > 0 ? '+' : ''}{delta}
              </span>
            )}
          </span>
        </div>
        <div style={{ height: '6px', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${skill.score}%`, background: skill.color, borderRadius: 'var(--radius-full)' }} />
        </div>
      </div>
      <button style={{
        padding: 'var(--space-2) var(--space-3)',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        fontSize: '11px',
        fontWeight: 'var(--font-weight-semibold)',
        color: 'var(--color-text-secondary)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        whiteSpace: 'nowrap',
      }}>
        {cta} <ChevronRight size={11} />
      </button>
    </div>
  );
}

function TimeOfDayChart({ data }: { data: typeof TIME_OF_DAY }) {
  const max = Math.max(...data.map((d) => d.minutes));
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '6px', height: '140px' }}>
      {data.map((d) => {
        const h = (d.minutes / max) * 100;
        const peak = d.minutes === max;
        return (
          <div key={d.hour} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '100%',
              height: `${h}%`,
              background: peak ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
              borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
              minHeight: '4px',
              transition: 'all var(--transition-fast)',
            }} />
            <span style={{ fontSize: '9px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-medium)' }}>{d.hour}</span>
          </div>
        );
      })}
    </div>
  );
}

function LineChart({ data }: { data: number[] }) {
  const w = 480;
  const h = 160;
  const padding = 24;
  const max = 100;
  const min = 50;
  const stepX = (w - padding * 2) / (data.length - 1);

  const points = data.map((v, i) => {
    const x = padding + i * stepX;
    const y = h - padding - ((v - min) / (max - min)) * (h - padding * 2);
    return { x, y, v };
  });

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${path} L ${points[points.length - 1].x} ${h - padding} L ${padding} ${h - padding} Z`;

  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
        {[0, 0.25, 0.5, 0.75, 1].map((s) => (
          <line
            key={s}
            x1={padding} y1={padding + s * (h - padding * 2)}
            x2={w - padding} y2={padding + s * (h - padding * 2)}
            stroke="var(--color-border-subtle)"
            strokeWidth={1}
            strokeDasharray="2 4"
          />
        ))}
        <path d={areaPath} fill="rgba(100, 102, 233, 0.12)" />
        <path d={path} fill="none" stroke="var(--color-primary)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={4} fill="white" stroke="var(--color-primary)" strokeWidth={2} />
          </g>
        ))}
      </svg>
    </div>
  );
}
