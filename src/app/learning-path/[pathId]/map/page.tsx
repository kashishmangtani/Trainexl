'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, CheckCircle2, Lock, Sparkles, Clock, X,
  PlayCircle, Trophy, Flame, MapPin,
} from 'lucide-react';
import { MOCK_PATHS, MOCK_ENROLLMENTS, MODULE_TYPE_CONFIG } from '@/lib/learning-paths/constants';
import type { PathModule } from '@/lib/learning-paths/types';

export default function PathMapPage() {
  const params = useParams();
  const router = useRouter();
  const pathId = params.pathId as string;
  const [selectedModule, setSelectedModule] = useState<PathModule | null>(null);

  const path = useMemo(() => MOCK_PATHS.find((p) => p.id === pathId), [pathId]);
  const enrollment = useMemo(() => MOCK_ENROLLMENTS.find((e) => e.pathId === pathId), [pathId]);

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

  const completedSet = new Set(enrollment?.completedModules || []);
  const currentId = enrollment?.currentModuleId;
  const progressPct = path.totalModules > 0 ? Math.round((completedSet.size / path.totalModules) * 100) : 0;

  // Build modules with status
  const modules = path.modules.length > 0 ? path.modules : generatePlaceholderModules(path.totalModules);

  return (
    <div style={{
      minHeight: 'calc(100vh - var(--space-12))',
      margin: 'calc(-1 * var(--space-6))',
      background: 'var(--color-bg-secondary)',
      backgroundImage: 'radial-gradient(circle, var(--color-border) 1px, transparent 1px)',
      backgroundSize: '24px 24px',
      position: 'relative',
    }}>
      {/* Top bar */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-4) var(--space-6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <button
            onClick={() => router.push(`/learning-path/${pathId}`)}
            style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              fontSize: 'var(--font-size-xs)',
              color: 'var(--color-text-secondary)',
              fontWeight: 'var(--font-weight-semibold)',
            }}
          >
            <ArrowLeft size={12} /> Path Detail
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div style={{
              width: '40px', height: '40px',
              background: path.coverColor,
              borderRadius: 'var(--radius-lg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '22px',
            }}>{path.emoji}</div>
            <div>
              <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>
                {path.title}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
                Path Map · {modules.length} modules
              </div>
            </div>
          </div>
        </div>

        {enrollment && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Flame size={14} style={{ color: 'var(--color-amber)' }} />
              <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {enrollment.streak}-day streak
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', minWidth: '180px' }}>
              <div style={{ flex: 1, height: '6px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progressPct}%`, background: 'var(--color-primary)' }} />
              </div>
              <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>
                {progressPct}%
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Map content */}
      <div style={{ padding: 'var(--space-8) var(--space-6) var(--space-12)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
          {/* Start marker */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
            <div style={{
              padding: 'var(--space-2) var(--space-4)',
              background: 'var(--color-bg-primary)',
              border: '2px dashed var(--color-primary)',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <MapPin size={12} /> Start
            </div>
          </div>

          {/* Modules */}
          {modules.map((module, idx) => {
            const isCompleted = completedSet.has(module.id);
            const isCurrent = module.id === currentId;
            const isLocked = !isCompleted && !isCurrent && idx > 0 && !completedSet.has(modules[idx - 1].id);
            const isLeft = idx % 2 === 0;
            const isMilestone = module.type === 'milestone';

            return (
              <div key={module.id}>
                {/* Connector */}
                {idx > 0 && (
                  <div style={{
                    width: '4px', height: '40px',
                    background: completedSet.has(modules[idx - 1].id) ? 'var(--color-primary)' : 'var(--color-border)',
                    margin: '0 auto',
                    borderRadius: 'var(--radius-full)',
                  }} />
                )}

                {/* Module node */}
                {isMilestone ? (
                  <MilestoneNode module={module} isCompleted={isCompleted} onClick={() => setSelectedModule(module)} />
                ) : (
                  <ModuleNode
                    module={module}
                    idx={idx}
                    isCompleted={isCompleted}
                    isCurrent={isCurrent}
                    isLocked={isLocked}
                    isLeft={isLeft}
                    onClick={() => !isLocked && setSelectedModule(module)}
                  />
                )}
              </div>
            );
          })}

          {/* End marker */}
          <div style={{ width: '4px', height: '40px', background: progressPct === 100 ? 'var(--color-primary)' : 'var(--color-border)', margin: '0 auto', borderRadius: 'var(--radius-full)' }} />
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-2)' }}>
            <div style={{
              padding: 'var(--space-3) var(--space-5)',
              background: progressPct === 100 ? 'linear-gradient(135deg, var(--color-amber), var(--color-red))' : 'var(--color-bg-primary)',
              border: progressPct === 100 ? 'none' : '2px dashed var(--color-border)',
              color: progressPct === 100 ? 'white' : 'var(--color-text-tertiary)',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--font-size-sm)',
              fontWeight: 'var(--font-weight-bold)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
            }}>
              <Trophy size={16} /> {progressPct === 100 ? 'Earn Certificate' : 'Finish Path'}
            </div>
          </div>
        </div>
      </div>

      {/* Module detail drawer */}
      {selectedModule && (
        <ModuleDrawer
          module={selectedModule}
          isCompleted={completedSet.has(selectedModule.id)}
          isCurrent={selectedModule.id === currentId}
          onClose={() => setSelectedModule(null)}
        />
      )}

      {/* Legend (floating bottom-left) */}
      <div style={{
        position: 'fixed',
        bottom: 'var(--space-6)',
        left: 'var(--space-6)',
        padding: 'var(--space-3) var(--space-4)',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(8px)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        gap: 'var(--space-3)',
        alignItems: 'center',
        fontSize: '11px',
        zIndex: 5,
      }}>
        <LegendItem color="var(--color-green)" label="Completed" />
        <LegendItem color="var(--color-primary)" label="In Progress" />
        <LegendItem color="var(--color-bg-tertiary)" label="Locked" />
      </div>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────

function ModuleNode({ module, idx, isCompleted, isCurrent, isLocked, isLeft, onClick }: any) {
  const config = MODULE_TYPE_CONFIG[module.type as keyof typeof MODULE_TYPE_CONFIG];
  const bgColor = isCompleted ? 'var(--color-green)' : isCurrent ? config.color : isLocked ? 'var(--color-bg-tertiary)' : 'var(--color-bg-primary)';
  const borderColor = isCompleted ? 'var(--color-green)' : isCurrent ? config.color : 'var(--color-border)';

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      position: 'relative',
    }}>
      <button
        onClick={onClick}
        disabled={isLocked}
        style={{
          width: '320px',
          padding: 'var(--space-4)',
          background: 'var(--color-bg-primary)',
          border: `2px solid ${borderColor}`,
          borderRadius: 'var(--radius-xl)',
          cursor: isLocked ? 'not-allowed' : 'pointer',
          opacity: isLocked ? 0.55 : 1,
          display: 'flex',
          gap: 'var(--space-3)',
          alignItems: 'center',
          textAlign: 'left',
          boxShadow: isCurrent ? '0 0 0 4px rgba(100, 102, 233, 0.15)' : 'var(--shadow-sm)',
          transition: 'all var(--transition-fast)',
          position: 'relative',
        }}
        onMouseEnter={(e) => {
          if (!isLocked) {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = isCurrent ? '0 0 0 4px rgba(100, 102, 233, 0.15)' : 'var(--shadow-sm)';
        }}
      >
        {/* Status circle */}
        <div style={{
          width: '52px', height: '52px',
          borderRadius: 'var(--radius-full)',
          background: bgColor,
          color: isCompleted || isCurrent ? 'white' : 'var(--color-text-tertiary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '24px',
          flexShrink: 0,
          border: `3px solid white`,
          boxShadow: 'var(--shadow-sm)',
        }}>
          {isCompleted ? <CheckCircle2 size={26} /> : isLocked ? <Lock size={20} /> : config.icon}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: '2px' }}>
            <span style={{ fontSize: '9px', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {idx + 1}. {config.label}
            </span>
            {isCurrent && (
              <span style={{
                fontSize: '9px', padding: '2px 6px',
                background: 'var(--color-primary)', color: 'white',
                borderRadius: 'var(--radius-sm)', fontWeight: 'var(--font-weight-bold)',
                animation: 'pulse 2s ease-in-out infinite',
              }}>
                YOU ARE HERE
              </span>
            )}
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: '4px' }}>
            {module.title}
          </div>
          {module.estimatedMinutes > 0 && (
            <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={11} /> {formatMin(module.estimatedMinutes)}
            </div>
          )}
        </div>

        {!module.isRequired && (
          <span style={{
            position: 'absolute', top: '8px', right: '8px',
            fontSize: '9px',
            padding: '2px 6px',
            background: 'var(--color-bg-tertiary)',
            color: 'var(--color-text-tertiary)',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 'var(--font-weight-semibold)',
          }}>
            OPTIONAL
          </span>
        )}
      </button>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}

function MilestoneNode({ module, isCompleted, onClick }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: 'var(--space-4) 0' }}>
      <button
        onClick={onClick}
        style={{
          padding: 'var(--space-4) var(--space-6)',
          background: isCompleted
            ? 'linear-gradient(135deg, var(--color-amber), var(--color-red))'
            : 'linear-gradient(135deg, var(--color-bg-tertiary), var(--color-bg-secondary))',
          color: isCompleted ? 'white' : 'var(--color-text-tertiary)',
          border: 'none',
          borderRadius: 'var(--radius-2xl)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          boxShadow: isCompleted ? '0 8px 24px rgba(243, 179, 62, 0.3)' : 'var(--shadow-sm)',
          minWidth: '320px',
          justifyContent: 'center',
        }}
      >
        <Trophy size={22} fill={isCompleted ? 'white' : 'none'} />
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.85, fontWeight: 'var(--font-weight-semibold)' }}>
            Milestone
          </div>
          <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)' }}>
            {module.title}
          </div>
        </div>
      </button>
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: color, border: '2px solid white', boxShadow: 'var(--shadow-sm)' }} />
      <span style={{ color: 'var(--color-text-secondary)', fontWeight: 'var(--font-weight-medium)' }}>{label}</span>
    </div>
  );
}

function ModuleDrawer({ module, isCompleted, isCurrent, onClose }: any) {
  const config = MODULE_TYPE_CONFIG[module.type as keyof typeof MODULE_TYPE_CONFIG];
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.4)',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '420px',
          background: 'var(--color-bg-primary)',
          height: '100%',
          overflowY: 'auto',
          padding: 'var(--space-6)',
          boxShadow: '-12px 0 40px rgba(0,0,0,0.15)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-5)' }}>
          <div style={{
            width: '56px', height: '56px',
            borderRadius: 'var(--radius-xl)',
            background: isCompleted ? 'var(--color-green)' : config.color,
            color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '28px',
          }}>
            {isCompleted ? <CheckCircle2 size={28} /> : config.icon}
          </div>
          <button onClick={onClose} style={{
            width: '32px', height: '32px',
            background: 'var(--color-bg-tertiary)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--color-text-secondary)',
          }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: config.color, fontWeight: 'var(--font-weight-bold)', marginBottom: 'var(--space-2)' }}>
          {config.label}
        </div>
        <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0, marginBottom: 'var(--space-3)' }}>
          {module.title}
        </h2>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0, marginBottom: 'var(--space-5)' }}>
          {module.description}
        </p>

        {module.estimatedMinutes > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
            padding: 'var(--space-3)',
            background: 'var(--color-bg-tertiary)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: 'var(--space-4)',
          }}>
            <Clock size={16} style={{ color: 'var(--color-text-secondary)' }} />
            <div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--font-weight-semibold)' }}>Estimated time</div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-semibold)' }}>{formatMin(module.estimatedMinutes)}</div>
            </div>
          </div>
        )}

        {module.unlockCondition?.type === 'quiz_score' && (
          <div style={{
            padding: 'var(--space-3)',
            background: '#FEF3C7',
            border: '1px solid var(--color-amber)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: 'var(--space-4)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
          }}>
            <Sparkles size={14} style={{ color: 'var(--color-amber)' }} />
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)' }}>
              Requires <strong>{module.unlockCondition.thresholdScore}%</strong> on the previous quiz
            </span>
          </div>
        )}

        <button style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
          width: '100%',
          padding: 'var(--space-3)',
          background: isCompleted ? 'var(--color-bg-tertiary)' : 'var(--color-primary)',
          color: isCompleted ? 'var(--color-text-primary)' : 'white',
          border: 'none',
          borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-semibold)',
          cursor: 'pointer',
        }}>
          {isCompleted ? <><CheckCircle2 size={16} /> Review Module</> : isCurrent ? <><PlayCircle size={16} /> Continue</> : <><PlayCircle size={16} /> Start Module</>}
        </button>
      </div>
    </div>
  );
}

function generatePlaceholderModules(count: number): PathModule[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `m-placeholder-${i + 1}`,
    pathId: '',
    type: i === Math.floor(count / 2) ? 'milestone' : 'course',
    title: `Module ${i + 1}`,
    description: 'Module content coming soon',
    order: i + 1,
    isRequired: true,
    estimatedMinutes: 60,
    unlockCondition: { type: i === 0 ? 'always' : 'prev_complete' },
    icon: '📚',
    color: 'var(--color-primary)',
  }));
}

function formatMin(min: number): string {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
