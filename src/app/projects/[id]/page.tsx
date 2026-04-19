'use client';

import { use } from 'react';
import Link from 'next/link';
import { Settings, Users, BookOpen, FileText, ClipboardCheck, Headphones, Video, Gamepad2, Route, Plus, ArrowLeft, BarChart3 } from 'lucide-react';
import { projectsData } from '@/lib/mock-data';

const MODULE_TILES = [
  { icon: BookOpen, label: 'Course', color: 'var(--color-primary)', href: '/content' },
  { icon: Route, label: 'Learning Path', color: 'var(--color-magenta)', href: '/learning-path/create' },
  { icon: FileText, label: 'Documents', color: 'var(--color-cyan)', href: '#' },
  { icon: ClipboardCheck, label: 'Assessment', color: 'var(--color-green)', href: '/quiz/create' },
  { icon: Headphones, label: 'Mentors', color: 'var(--color-amber)', href: '#' },
  { icon: Video, label: 'Peer Review', color: 'var(--color-red)', href: '#' },
  { icon: Gamepad2, label: 'Simulations', color: 'var(--color-teal-pink)', href: '#' },
];

export default function ProjectDashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const project = projectsData.projects.find((p) => p.id === id) || projectsData.projects[0];

  return (
    <div>
      {/* Back link */}
      <Link href="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: 'var(--space-4)' }}>
        <ArrowLeft size={14} /> Back to Projects
      </Link>

      {/* Project Header */}
      <div style={{
        background: project.thumbnailColor,
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-6)',
        marginBottom: 'var(--space-6)',
        position: 'relative',
        minHeight: '140px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}>
        <div style={{ position: 'absolute', top: 'var(--space-4)', right: 'var(--space-4)', display: 'flex', gap: 'var(--space-2)' }}>
          <Link href={`/projects/${id}/collaborators`} style={{ textDecoration: 'none' }}>
            <button type="button" style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)', background: 'rgba(255,255,255,0.9)',
              border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              <Users size={12} /> {project.memberCount} Members
            </button>
          </Link>
          <Link href={`/projects/${id}/settings`} style={{ textDecoration: 'none' }}>
            <button type="button" style={{
              display: 'inline-flex', alignItems: 'center', padding: 'var(--space-2)',
              background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: 'var(--radius-lg)',
              color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              <Settings size={14} />
            </button>
          </Link>
        </div>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'white', margin: '0 0 var(--space-1)', textShadow: '0 1px 4px rgba(0,0,0,0.2)' }}>
          {project.name}
        </h1>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'rgba(255,255,255,0.9)', margin: 0, maxWidth: '600px', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
          {project.description}
        </p>
      </div>

      {/* Module Action Cards */}
      <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
        Create New
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
        {MODULE_TILES.map((tile) => {
          const Icon = tile.icon;
          return (
            <Link key={tile.label} href={tile.href} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: 'var(--space-2)', padding: 'var(--space-5) var(--space-3)',
                background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)', cursor: 'pointer',
                transition: 'box-shadow var(--transition-fast)',
              }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: 'var(--radius-lg)',
                  background: tile.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Plus size={18} style={{ color: 'white' }} />
                </div>
                <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', textAlign: 'center' }}>
                  {tile.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Analytics Summary */}
      <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
        Project Overview
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
        {[
          { label: 'Courses', count: project.moduleCounts.courses, icon: BookOpen, color: 'var(--color-primary)' },
          { label: 'Documents', count: project.moduleCounts.docs, icon: FileText, color: 'var(--color-cyan)' },
          { label: 'Assessments', count: project.moduleCounts.assessments, icon: ClipboardCheck, color: 'var(--color-green)' },
          { label: 'Mentors', count: project.moduleCounts.mentors, icon: Headphones, color: 'var(--color-amber)' },
          { label: 'Peer Reviews', count: project.moduleCounts.peerReviews, icon: Video, color: 'var(--color-red)' },
          { label: 'Simulations', count: project.moduleCounts.simulations, icon: Gamepad2, color: 'var(--color-teal-pink)' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            }}>
              <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-lg)', background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={18} style={{ color: stat.color }} />
              </div>
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{stat.count}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
        Recent Activity
      </h2>
      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
        {project.recentActivity.length === 0 ? (
          <div style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
            No recent activity yet. Start by creating content for this project.
          </div>
        ) : (
          project.recentActivity.map((activity, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: i < project.recentActivity.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
            }}>
              <div style={{ width: '8px', height: '8px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                  <strong>{activity.user}</strong> {activity.action} <strong>{activity.item}</strong>
                </span>
              </div>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{activity.time}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
