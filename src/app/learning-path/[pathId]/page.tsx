'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, Clock, Users, BookOpen, Star, Sparkles, Award, CheckCircle2,
  Lock, PlayCircle, Calendar, TrendingUp, Share2, Bookmark, ChevronRight, Map,
} from 'lucide-react';
import { MOCK_PATHS, MOCK_ENROLLMENTS, MOCK_PATH_REVIEWS, MODULE_TYPE_CONFIG } from '@/lib/learning-paths/constants';
import type { PathModule } from '@/lib/learning-paths/types';

export default function PathDetailPage() {
  const params = useParams();
  const router = useRouter();
  const pathId = params.pathId as string;
  const [activeTab, setActiveTab] = useState<'curriculum' | 'overview' | 'reviews'>('curriculum');

  const path = useMemo(() => MOCK_PATHS.find((p) => p.id === pathId), [pathId]);
  const enrollment = useMemo(() => MOCK_ENROLLMENTS.find((e) => e.pathId === pathId), [pathId]);
  const reviews = useMemo(() => MOCK_PATH_REVIEWS.filter((r) => r.pathId === pathId), [pathId]);

  if (!path) {
    return (
      <div style={{ padding: 'var(--space-10)', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'var(--font-size-xl)', color: 'var(--color-text-primary)' }}>Learning path not found</h1>
        <Link href="/learning-path" style={{ color: 'var(--color-primary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-4)', display: 'inline-block' }}>
          ← Back to learning paths
        </Link>
      </div>
    );
  }

  const isEnrolled = !!enrollment;
  const completedCount = enrollment?.completedModules.length || 0;
  const progressPercent = path.totalModules > 0 ? Math.round((completedCount / path.totalModules) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Back link */}
      <button
        onClick={() => router.push('/learning-path')}
        style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)',
          padding: 0, alignSelf: 'flex-start',
        }}
      >
        <ArrowLeft size={14} /> Back to Learning Paths
      </button>

      {/* Hero */}
      <div style={{
        background: path.coverColor,
        borderRadius: 'var(--radius-2xl)',
        padding: 'var(--space-8)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'flex-start' }}>
          {/* Emoji */}
          <div style={{
            width: '88px', height: '88px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '44px', flexShrink: 0,
            backdropFilter: 'blur(8px)',
          }}>
            {path.emoji}
          </div>

          {/* Content */}
          <div style={{ flex: 1 }}>
            {/* Badges */}
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-3)', flexWrap: 'wrap' }}>
              <span style={{
                padding: '4px 10px', background: 'rgba(255,255,255,0.2)',
                borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 'var(--font-weight-semibold)',
                textTransform: 'uppercase', letterSpacing: '0.05em',
              }}>{path.category}</span>
              <span style={{
                padding: '4px 10px', background: 'rgba(255,255,255,0.2)',
                borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 'var(--font-weight-semibold)',
                textTransform: 'capitalize',
              }}>{path.difficulty}</span>
              {path.isAdaptive && (
                <span style={{
                  padding: '4px 10px', background: 'rgba(255,255,255,0.95)', color: 'var(--color-magenta)',
                  borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 'var(--font-weight-semibold)',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}><Sparkles size={11} /> AI Adaptive</span>
              )}
              {path.isCohortBased && (
                <span style={{
                  padding: '4px 10px', background: 'rgba(255,255,255,0.95)', color: 'var(--color-primary)',
                  borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 'var(--font-weight-semibold)',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}><Calendar size={11} /> Cohort-Based</span>
              )}
            </div>

            <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', margin: 0, marginBottom: 'var(--space-2)', lineHeight: 1.2 }}>
              {path.title}
            </h1>
            <p style={{ fontSize: 'var(--font-size-base)', opacity: 0.9, margin: 0, marginBottom: 'var(--space-5)', maxWidth: '720px', lineHeight: 1.5 }}>
              {path.description}
            </p>

            {/* Meta */}
            <div style={{ display: 'flex', gap: 'var(--space-5)', alignItems: 'center', flexWrap: 'wrap' }}>
              <Meta icon={Clock} label={`${path.estimatedHours}h • ${path.estimatedWeeks} weeks`} />
              <Meta icon={BookOpen} label={`${path.totalModules} modules`} />
              <Meta icon={Users} label={`${path.enrolledCount.toLocaleString()} enrolled`} />
              {path.avgRating > 0 && (
                <Meta icon={Star} label={`${path.avgRating} (${path.reviewCount})`} fillIcon />
              )}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', flexShrink: 0, minWidth: '200px' }}>
            {isEnrolled ? (
              <>
                <div style={{
                  background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-3)', backdropFilter: 'blur(8px)',
                }}>
                  <div style={{ fontSize: '11px', opacity: 0.8, marginBottom: 'var(--space-1)' }}>YOUR PROGRESS</div>
                  <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)' }}>{progressPercent}%</div>
                  <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '4px' }}>{completedCount} / {path.totalModules} modules</div>
                  <div style={{ height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: 'var(--radius-full)', marginTop: 'var(--space-2)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${progressPercent}%`, background: 'white' }} />
                  </div>
                </div>
                <button style={{
                  padding: 'var(--space-3) var(--space-5)', background: 'white', color: 'var(--color-text-primary)',
                  border: 'none', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
                }}>
                  <PlayCircle size={16} /> Continue Learning
                </button>
              </>
            ) : (
              <button style={{
                padding: 'var(--space-3) var(--space-5)', background: 'white', color: 'var(--color-text-primary)',
                border: 'none', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
              }}>
                <PlayCircle size={16} /> Enroll Now
              </button>
            )}
            <Link href={`/learning-path/${path.id}/map`} style={{
              padding: 'var(--space-2) var(--space-3)',
              background: 'rgba(255,255,255,0.15)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-semibold)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              backdropFilter: 'blur(8px)',
              textDecoration: 'none',
            }}>
              <Map size={13} /> View Path Map
            </Link>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <button style={iconBtnStyle}><Bookmark size={14} /></button>
              <button style={iconBtnStyle}><Share2 size={14} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-6)', borderBottom: '1px solid var(--color-border)' }}>
        {(['curriculum', 'overview', 'reviews'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: 'var(--space-3) 0',
              background: 'transparent', border: 'none', cursor: 'pointer',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: activeTab === tab ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              borderBottom: `2px solid ${activeTab === tab ? 'var(--color-primary)' : 'transparent'}`,
              marginBottom: '-1px', textTransform: 'capitalize',
            }}
          >
            {tab} {tab === 'reviews' && `(${reviews.length})`}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)', alignItems: 'flex-start' }}>
        <div>
          {activeTab === 'curriculum' && (
            <CurriculumView modules={path.modules} enrollment={enrollment} />
          )}
          {activeTab === 'overview' && (
            <OverviewView path={path} />
          )}
          {activeTab === 'reviews' && (
            <ReviewsView reviews={reviews} avgRating={path.avgRating} reviewCount={path.reviewCount} />
          )}
        </div>

        {/* Right Sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', position: 'sticky', top: 'var(--space-6)' }}>
          {/* Creator card */}
          <div style={{
            background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)',
          }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>
              Created By
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: 'var(--radius-full)',
                background: path.creatorColor, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
              }}>
                {path.creatorInitials}
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{path.createdBy}</div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>Senior Instructor</div>
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div style={{
            background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)',
          }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>
              Path Stats
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <StatRow icon={TrendingUp} label="Completion rate" value={`${path.completionRate}%`} />
              <StatRow icon={Users} label="Total enrolled" value={path.enrolledCount.toLocaleString()} />
              <StatRow icon={Award} label="Certificate" value="On completion" />
              <StatRow icon={Clock} label="Total time" value={`${path.estimatedHours}h`} />
            </div>
          </div>

          {/* Tags */}
          <div style={{
            background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)',
          }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>
              Topics
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {path.tags.map((tag) => (
                <span key={tag} style={{
                  padding: '4px 10px', background: 'var(--color-bg-tertiary)',
                  borderRadius: 'var(--radius-full)', fontSize: '11px',
                  color: 'var(--color-text-secondary)', fontWeight: 'var(--font-weight-medium)',
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────

function Meta({ icon: Icon, label, fillIcon }: { icon: any; label: string; fillIcon?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--font-size-sm)' }}>
      <Icon size={14} fill={fillIcon ? 'currentColor' : 'none'} />
      {label}
    </div>
  );
}

const iconBtnStyle: React.CSSProperties = {
  flex: 1,
  padding: 'var(--space-2)',
  background: 'rgba(255,255,255,0.15)',
  color: 'white',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backdropFilter: 'blur(8px)',
};

function StatRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
        <Icon size={13} /> {label}
      </div>
      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{value}</div>
    </div>
  );
}

function CurriculumView({ modules, enrollment }: { modules: PathModule[]; enrollment?: any }) {
  if (modules.length === 0) {
    return (
      <div style={{
        padding: 'var(--space-10)', textAlign: 'center',
        background: 'var(--color-bg-primary)', border: '1px dashed var(--color-border)',
        borderRadius: 'var(--radius-xl)',
      }}>
        <BookOpen size={32} style={{ color: 'var(--color-text-tertiary)', margin: '0 auto var(--space-3)' }} />
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Curriculum is being prepared</p>
      </div>
    );
  }

  const completedSet = new Set(enrollment?.completedModules || []);
  const currentId = enrollment?.currentModuleId;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      {modules.map((module, idx) => {
        const isCompleted = completedSet.has(module.id);
        const isCurrent = module.id === currentId;
        const isLocked = !isCompleted && !isCurrent && idx > 0 && !completedSet.has(modules[idx - 1].id);
        const config = MODULE_TYPE_CONFIG[module.type];

        return (
          <div key={module.id} style={{
            display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start',
            padding: 'var(--space-4)',
            background: 'var(--color-bg-primary)',
            border: `1px solid ${isCurrent ? 'var(--color-primary)' : 'var(--color-border)'}`,
            borderRadius: 'var(--radius-xl)',
            opacity: isLocked ? 0.6 : 1,
            position: 'relative',
            transition: 'all var(--transition-fast)',
          }}>
            {/* Status icon */}
            <div style={{
              width: '44px', height: '44px', borderRadius: 'var(--radius-lg)',
              background: isCompleted ? 'var(--color-green)' : isLocked ? 'var(--color-bg-tertiary)' : config.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '20px', flexShrink: 0,
              color: 'white',
            }}>
              {isCompleted ? <CheckCircle2 size={22} /> : isLocked ? <Lock size={18} /> : config.icon}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: '4px' }}>
                <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Module {idx + 1} • {config.label}
                </span>
                {!module.isRequired && (
                  <span style={{ fontSize: '10px', padding: '2px 6px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-sm)', color: 'var(--color-text-tertiary)' }}>
                    OPTIONAL
                  </span>
                )}
                {isCurrent && (
                  <span style={{ fontSize: '10px', padding: '2px 6px', background: 'var(--color-primary)', color: 'white', borderRadius: 'var(--radius-sm)', fontWeight: 'var(--font-weight-semibold)' }}>
                    IN PROGRESS
                  </span>
                )}
              </div>
              <h4 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: '4px' }}>
                {module.title}
              </h4>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-2)' }}>
                {module.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
                {module.estimatedMinutes > 0 && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={11} /> {formatMinutes(module.estimatedMinutes)}
                  </span>
                )}
                {module.unlockCondition.type === 'quiz_score' && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    🎯 Requires {module.unlockCondition.thresholdScore}% score
                  </span>
                )}
              </div>
            </div>

            {!isLocked && (
              <ChevronRight size={18} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0, marginTop: '12px' }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function OverviewView({ path }: { path: any }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      <Section title="What You'll Learn">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)' }}>
          {[
            'Core principles and best practices',
            'Real-world projects and case studies',
            'Industry-standard tools and workflows',
            'Portfolio-worthy deliverables',
            'Mentor feedback and code reviews',
            'Career-ready skills',
          ].map((item) => (
            <div key={item} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
              <CheckCircle2 size={16} style={{ color: 'var(--color-green)', flexShrink: 0, marginTop: '2px' }} />
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Prerequisites">
        {path.prerequisites.length > 0 ? (
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Complete the following paths first: {path.prerequisites.join(', ')}
          </p>
        ) : (
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            No prerequisites — perfect for {path.difficulty}s
          </p>
        )}
      </Section>

      {path.isCohortBased && (
        <Section title="Cohort Information">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-lg)' }}>
            <Calendar size={18} style={{ color: 'var(--color-primary)' }} />
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                Next cohort starts {new Date(path.cohortStartDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                {path.cohortSeats} seats available
              </div>
            </div>
          </div>
        </Section>
      )}
    </div>
  );
}

function ReviewsView({ reviews, avgRating, reviewCount }: { reviews: any[]; avgRating: number; reviewCount: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
        padding: 'var(--space-5)', background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
      }}>
        <div style={{ fontSize: '48px', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>
          {avgRating.toFixed(1)}
        </div>
        <div>
          <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={16} fill={star <= Math.round(avgRating) ? 'var(--color-amber)' : 'none'} stroke="var(--color-amber)" />
            ))}
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Based on {reviewCount} reviews
          </div>
        </div>
      </div>

      {reviews.map((review) => (
        <div key={review.id} style={{
          padding: 'var(--space-5)', background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
        }}>
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: 'var(--radius-full)',
              background: review.learnerColor, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
            }}>{review.learnerInitials}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {review.learnerName}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', gap: '1px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={11} fill={star <= review.rating ? 'var(--color-amber)' : 'none'} stroke="var(--color-amber)" />
                  ))}
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{review.date}</span>
              </div>
            </div>
          </div>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.5 }}>
            {review.text}
          </p>
        </div>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{
      padding: 'var(--space-5)', background: 'var(--color-bg-primary)',
      border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
    }}>
      <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-3)' }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function formatMinutes(min: number): string {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
