'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Plus, Search, Route, Clock, Users, BookOpen, Star, Sparkles, Award } from 'lucide-react';
import NavigationTabs from '@/components/shared/NavigationTabs';
import { MOCK_PATHS, MOCK_ENROLLMENTS, PATH_CATEGORIES } from '@/lib/learning-paths/constants';
import type { LearningPath } from '@/lib/learning-paths/types';

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  draft: { bg: '#FEF3C7', color: 'var(--color-amber)', label: 'Draft' },
  published: { bg: '#D1FAE5', color: 'var(--color-green)', label: 'Published' },
  archived: { bg: 'var(--color-bg-tertiary)', color: 'var(--color-text-tertiary)', label: 'Archived' },
};

const TABS = ['All Paths', 'Enrolled', 'Published', 'Drafts', 'Featured'];

export default function LearningPathListPage() {
  const [activeTab, setActiveTab] = useState('All Paths');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const enrolledPathIds = useMemo(() => new Set(MOCK_ENROLLMENTS.map((e) => e.pathId)), []);

  const filteredPaths = useMemo(() => {
    return MOCK_PATHS.filter((p) => {
      if (activeTab === 'Published' && p.status !== 'published') return false;
      if (activeTab === 'Drafts' && p.status !== 'draft') return false;
      if (activeTab === 'Featured' && !p.isFeatured) return false;
      if (activeTab === 'Enrolled' && !enrolledPathIds.has(p.id)) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!p.title.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q) && !p.tags.some((t) => t.toLowerCase().includes(q))) return false;
      }
      return true;
    });
  }, [activeTab, searchQuery, selectedCategory, enrolledPathIds]);

  const stats = {
    total: MOCK_PATHS.length,
    published: MOCK_PATHS.filter((p) => p.status === 'published').length,
    enrolled: MOCK_ENROLLMENTS.length,
    learners: MOCK_PATHS.reduce((sum, p) => sum + p.enrolledCount, 0),
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
            Learning Paths
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
            Structured journeys that guide learners from beginner to mastery
          </p>
        </div>
        <Link href="/learning-path/create" style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-3) var(--space-5)',
          background: 'var(--color-primary)', color: 'white',
          borderRadius: 'var(--radius-lg)', textDecoration: 'none',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
        }}>
          <Plus size={16} /> Create Learning Path
        </Link>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        {[
          { label: 'Total Paths', value: stats.total, icon: Route, color: 'var(--color-primary)' },
          { label: 'Published', value: stats.published, icon: BookOpen, color: 'var(--color-green)' },
          { label: 'My Enrolled', value: stats.enrolled, icon: Award, color: 'var(--color-magenta)' },
          { label: 'Total Learners', value: stats.learners.toLocaleString(), icon: Users, color: 'var(--color-cyan)' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            }}>
              <Icon size={18} style={{ color: stat.color, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs + Search */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <NavigationTabs tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-2) var(--space-3)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          background: 'var(--color-bg-primary)',
        }}>
          <Search size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          <input
            type="text"
            placeholder="Search paths, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none', outline: 'none', background: 'transparent',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', width: '220px',
            }}
          />
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
        <button
          onClick={() => setSelectedCategory('all')}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: selectedCategory === 'all' ? 'var(--color-primary)' : 'var(--color-bg-primary)',
            color: selectedCategory === 'all' ? 'white' : 'var(--color-text-secondary)',
            border: '1px solid ' + (selectedCategory === 'all' ? 'var(--color-primary)' : 'var(--color-border)'),
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 'var(--font-weight-semibold)',
            cursor: 'pointer',
          }}
        >
          All Categories
        </button>
        {PATH_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            style={{
              padding: 'var(--space-2) var(--space-4)',
              background: selectedCategory === cat.value ? 'var(--color-primary)' : 'var(--color-bg-primary)',
              color: selectedCategory === cat.value ? 'white' : 'var(--color-text-secondary)',
              border: '1px solid ' + (selectedCategory === cat.value ? 'var(--color-primary)' : 'var(--color-border)'),
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-semibold)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>{cat.icon}</span> {cat.label}
          </button>
        ))}
      </div>

      {/* Learning Path Cards */}
      {filteredPaths.length === 0 ? (
        <div style={{
          padding: 'var(--space-10)',
          textAlign: 'center',
          background: 'var(--color-bg-primary)',
          border: '1px dashed var(--color-border)',
          borderRadius: 'var(--radius-xl)',
        }}>
          <Route size={40} style={{ color: 'var(--color-text-tertiary)', margin: '0 auto var(--space-4)' }} />
          <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
            No learning paths found
          </h3>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
            {searchQuery ? 'Try adjusting your search query' : 'Create your first learning path to get started'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
          {filteredPaths.map((path) => (
            <PathCard key={path.id} path={path} isEnrolled={enrolledPathIds.has(path.id)} />
          ))}
        </div>
      )}
    </div>
  );
}

function PathCard({ path, isEnrolled }: { path: LearningPath; isEnrolled: boolean }) {
  const status = STATUS_STYLES[path.status];
  const enrollment = MOCK_ENROLLMENTS.find((e) => e.pathId === path.id);
  const progress = enrollment ? Math.round((enrollment.completedModules.length / path.totalModules) * 100) : 0;

  return (
    <Link
      href={`/learning-path/${path.id}`}
      style={{
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        transition: 'all var(--transition-fast)',
        cursor: 'pointer',
        textDecoration: 'none',
        color: 'inherit',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-primary)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Cover */}
      <div style={{
        height: '110px',
        background: path.coverColor,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: 'var(--space-4)',
      }}>
        <div style={{
          width: '56px',
          height: '56px',
          background: 'rgba(255,255,255,0.2)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '30px',
          backdropFilter: 'blur(8px)',
        }}>
          {path.emoji}
        </div>

        {/* Top right badges */}
        <div style={{
          position: 'absolute',
          top: 'var(--space-3)',
          right: 'var(--space-3)',
          display: 'flex',
          gap: 'var(--space-1)',
          alignItems: 'center',
        }}>
          {path.isAdaptive && (
            <span style={{
              padding: '3px 8px',
              background: 'rgba(255,255,255,0.95)',
              color: 'var(--color-magenta)',
              borderRadius: 'var(--radius-full)',
              fontSize: '10px',
              fontWeight: 'var(--font-weight-semibold)',
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
            }}>
              <Sparkles size={10} /> AI
            </span>
          )}
          {path.isFeatured && (
            <span style={{
              width: '24px', height: '24px',
              background: 'rgba(255,255,255,0.95)',
              borderRadius: 'var(--radius-full)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Star size={12} fill="var(--color-amber)" stroke="var(--color-amber)" />
            </span>
          )}
          <span style={{
            padding: '3px 8px',
            background: status.bg,
            color: status.color,
            borderRadius: 'var(--radius-full)',
            fontSize: '10px',
            fontWeight: 'var(--font-weight-semibold)',
          }}>
            {status.label}
          </span>
        </div>

        {/* Enrollment progress bar */}
        {isEnrolled && (
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'rgba(0,0,0,0.2)',
          }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              background: 'white',
            }} />
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', flex: 1 }}>
        {/* Category + Difficulty */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {path.category}
          </div>
          <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--color-text-tertiary)' }} />
          <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', textTransform: 'capitalize' }}>
            {path.difficulty}
          </div>
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: 'var(--font-size-base)',
          fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-primary)',
          margin: 0,
          lineHeight: 'var(--line-height-snug)',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {path.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: '12px',
          color: 'var(--color-text-secondary)',
          margin: 0,
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1,
        }}>
          {path.shortDescription}
        </p>

        {/* Meta row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
            <Clock size={11} /> {path.estimatedWeeks}w
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
            <BookOpen size={11} /> {path.totalModules} modules
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
            <Users size={11} /> {path.enrolledCount.toLocaleString()}
          </span>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 'var(--space-3)',
          borderTop: '1px solid var(--color-border-subtle)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <div style={{
              width: '24px', height: '24px',
              borderRadius: 'var(--radius-full)',
              background: path.creatorColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white',
              fontSize: '10px',
              fontWeight: 'var(--font-weight-semibold)',
            }}>
              {path.creatorInitials}
            </div>
            <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{path.createdBy}</span>
          </div>
          {path.avgRating > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star size={11} fill="var(--color-amber)" stroke="var(--color-amber)" />
              <span style={{ fontSize: '11px', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{path.avgRating}</span>
              <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)' }}>({path.reviewCount})</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
