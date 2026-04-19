'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import {
  Clock, BookOpen, Flame, TrendingUp, Award, ChevronRight, PlayCircle,
  Calendar, Target, Sparkles,
} from 'lucide-react';
import { MOCK_PATHS, MOCK_ENROLLMENTS } from '@/lib/learning-paths/constants';

export default function MyPathsPage() {
  const enrolledPaths = useMemo(() => {
    return MOCK_ENROLLMENTS.map((enrollment) => {
      const path = MOCK_PATHS.find((p) => p.id === enrollment.pathId);
      return path ? { path, enrollment } : null;
    }).filter(Boolean) as { path: typeof MOCK_PATHS[0]; enrollment: typeof MOCK_ENROLLMENTS[0] }[];
  }, []);

  const totalMinutes = enrolledPaths.reduce((sum, e) => sum + e.enrollment.totalTimeSpentMinutes, 0);
  const totalCompleted = enrolledPaths.reduce((sum, e) => sum + e.enrollment.completedModules.length, 0);
  const longestStreak = Math.max(...enrolledPaths.map((e) => e.enrollment.streak), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
          My Learning Paths
        </h1>
        <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
          Continue your enrolled journeys and track your growth
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        <StatCard icon={BookOpen} label="Active Paths" value={enrolledPaths.length} color="var(--color-primary)" />
        <StatCard icon={TrendingUp} label="Modules Completed" value={totalCompleted} color="var(--color-green)" />
        <StatCard icon={Clock} label="Time Invested" value={`${Math.round(totalMinutes / 60)}h`} color="var(--color-cyan)" />
        <StatCard icon={Flame} label="Longest Streak" value={`${longestStreak} days`} color="var(--color-amber)" />
      </div>

      {enrolledPaths.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* In Progress Section */}
          <section>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)' }}>
              Continue Where You Left Off
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {enrolledPaths.map(({ path, enrollment }) => {
                const progressPercent = Math.round((enrollment.completedModules.length / path.totalModules) * 100);
                const currentModule = path.modules.find((m) => m.id === enrollment.currentModuleId);

                return (
                  <Link
                    key={path.id}
                    href={`/learning-path/${path.id}`}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '160px 1fr auto',
                      gap: 'var(--space-5)',
                      padding: 'var(--space-5)',
                      background: 'var(--color-bg-primary)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-xl)',
                      textDecoration: 'none',
                      color: 'inherit',
                      transition: 'all var(--transition-fast)',
                      alignItems: 'center',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-primary)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-border)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {/* Cover */}
                    <div style={{
                      height: '120px',
                      background: path.coverColor,
                      borderRadius: 'var(--radius-lg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '52px',
                      position: 'relative',
                      overflow: 'hidden',
                    }}>
                      {path.emoji}
                      {path.isAdaptive && (
                        <span style={{
                          position: 'absolute', top: '8px', right: '8px',
                          padding: '3px 8px', background: 'rgba(255,255,255,0.95)',
                          color: 'var(--color-magenta)', borderRadius: 'var(--radius-full)',
                          fontSize: '10px', fontWeight: 'var(--font-weight-semibold)',
                          display: 'flex', alignItems: 'center', gap: '3px',
                        }}>
                          <Sparkles size={10} /> AI
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', minWidth: 0 }}>
                      <div style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {path.category} • {path.difficulty}
                      </div>
                      <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>
                        {path.title}
                      </h3>

                      {currentModule && (
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                          padding: 'var(--space-2) var(--space-3)',
                          background: 'var(--color-bg-tertiary)',
                          borderRadius: 'var(--radius-md)',
                          maxWidth: 'fit-content',
                        }}>
                          <Target size={12} style={{ color: 'var(--color-primary)' }} />
                          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                            Up next: <strong style={{ color: 'var(--color-text-primary)' }}>{currentModule.title}</strong>
                          </span>
                        </div>
                      )}

                      {/* Progress bar */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                        <div style={{ flex: 1, height: '6px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${progressPercent}%`, background: 'var(--color-primary)', borderRadius: 'var(--radius-full)' }} />
                        </div>
                        <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                          {progressPercent}%
                        </span>
                      </div>

                      <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-1)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <BookOpen size={11} /> {enrollment.completedModules.length}/{path.totalModules} modules
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={11} /> {Math.round(enrollment.totalTimeSpentMinutes / 60)}h spent
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Flame size={11} style={{ color: 'var(--color-amber)' }} /> {enrollment.streak}-day streak
                        </span>
                        {enrollment.predictedCompletionDate && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Calendar size={11} /> Est. {new Date(enrollment.predictedCompletionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* CTA */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-2)' }}>
                      <button style={{
                        display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                        padding: 'var(--space-3) var(--space-5)',
                        background: 'var(--color-primary)', color: 'white',
                        border: 'none', borderRadius: 'var(--radius-lg)',
                        fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                        cursor: 'pointer',
                      }}>
                        <PlayCircle size={16} /> Continue
                      </button>
                      <ChevronRight size={16} style={{ color: 'var(--color-text-tertiary)' }} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Skill Progress */}
          <section>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)' }}>
              Skill Mastery
            </h2>
            <div style={{
              padding: 'var(--space-5)',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 'var(--space-5)',
            }}>
              {enrolledPaths.flatMap(({ enrollment }) =>
                Object.entries(enrollment.skillScores).map(([skill, score]) => (
                  <div key={skill}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{skill}</span>
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)', color: skillColor(score) }}>{score}%</span>
                    </div>
                    <div style={{ height: '8px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${score}%`, background: skillColor(score), borderRadius: 'var(--radius-full)' }} />
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>
                      {skillLabel(score)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string | number; color: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
      padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
      border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
    }}>
      <div style={{
        width: '40px', height: '40px', borderRadius: 'var(--radius-lg)',
        background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon size={18} style={{ color }} />
      </div>
      <div>
        <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{label}</div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{
      padding: 'var(--space-10)', textAlign: 'center',
      background: 'var(--color-bg-primary)', border: '1px dashed var(--color-border)',
      borderRadius: 'var(--radius-xl)',
    }}>
      <Award size={40} style={{ color: 'var(--color-text-tertiary)', margin: '0 auto var(--space-4)' }} />
      <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
        You haven't enrolled in any paths yet
      </h3>
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
        Browse the catalog and start your first learning journey
      </p>
      <Link href="/learning-path" style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
        padding: 'var(--space-3) var(--space-5)',
        background: 'var(--color-primary)', color: 'white',
        borderRadius: 'var(--radius-lg)', textDecoration: 'none',
        fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
      }}>
        Explore Learning Paths
      </Link>
    </div>
  );
}

function skillColor(score: number): string {
  if (score >= 80) return 'var(--color-green)';
  if (score >= 60) return 'var(--color-cyan)';
  if (score >= 40) return 'var(--color-amber)';
  return 'var(--color-red)';
}

function skillLabel(score: number): string {
  if (score >= 80) return 'Advanced';
  if (score >= 60) return 'Intermediate';
  if (score >= 40) return 'Developing';
  return 'Beginner';
}
