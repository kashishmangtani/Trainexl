'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Search, Filter, ArrowUpDown, LayoutGrid, List } from 'lucide-react';
import { projectsData } from '@/lib/mock-data';
import ProjectCard from '@/components/projects/ProjectCard';

export default function ProjectsHubPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'recent' | 'alpha' | 'active'>('recent');

  const statuses = ['All', 'Active', 'Draft', 'Archived'];

  const filtered = projectsData.projects
    .filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'alpha') return a.name.localeCompare(b.name);
      if (sortBy === 'active') return b.memberCount - a.memberCount;
      return 0; // recent = default order
    });

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1)' }}>
            Projects
          </h1>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
            {projectsData.projects.length} projects
          </p>
        </div>
        <Link href="/projects/create" style={{ textDecoration: 'none' }}>
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
            height: '40px', padding: '0 var(--space-5)',
            background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-on-primary)', cursor: 'pointer',
          }}>
            <Plus size={16} /> Create New Project
          </button>
        </Link>
      </div>

      {/* Filters bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
        {/* Status tabs */}
        <div style={{ display: 'flex', gap: 'var(--space-1)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-lg)', padding: '2px' }}>
          {statuses.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              style={{
                padding: 'var(--space-1) var(--space-3)',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 'var(--font-weight-medium)',
                background: statusFilter === s ? 'var(--color-bg-primary)' : 'transparent',
                color: statusFilter === s ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                cursor: 'pointer',
                boxShadow: statusFilter === s ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: 'relative', width: '240px' }}>
          <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-tertiary)' }} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%', height: '36px', paddingLeft: '34px', paddingRight: 'var(--space-3)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none',
            }}
          />
        </div>

        <div style={{ flex: 1 }} />

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'recent' | 'alpha' | 'active')}
          style={{
            height: '36px', padding: '0 var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', cursor: 'pointer',
          }}
        >
          <option value="recent">Most Recent</option>
          <option value="alpha">Alphabetical</option>
          <option value="active">Most Active</option>
        </select>

        {/* View toggle */}
        <div style={{ display: 'flex', gap: '2px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '2px' }}>
          <button type="button" onClick={() => setViewMode('grid')} style={{ padding: '6px', borderRadius: 'var(--radius-sm)', border: 'none', background: viewMode === 'grid' ? 'var(--color-bg-primary)' : 'transparent', cursor: 'pointer', display: 'flex', color: viewMode === 'grid' ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)' }}>
            <LayoutGrid size={14} />
          </button>
          <button type="button" onClick={() => setViewMode('list')} style={{ padding: '6px', borderRadius: 'var(--radius-sm)', border: 'none', background: viewMode === 'list' ? 'var(--color-bg-primary)' : 'transparent', cursor: 'pointer', display: 'flex', color: viewMode === 'list' ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)' }}>
            <List size={14} />
          </button>
        </div>
      </div>

      {/* Project grid/list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-10)', color: 'var(--color-text-tertiary)' }}>
          <p style={{ fontSize: 'var(--font-size-lg)', margin: '0 0 var(--space-2)' }}>No projects found</p>
          <p style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>Try adjusting your filters or create a new project.</p>
        </div>
      ) : (
        <div style={{
          display: viewMode === 'grid' ? 'grid' : 'flex',
          gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(300px, 1fr))' : undefined,
          flexDirection: viewMode === 'list' ? 'column' : undefined,
          gap: 'var(--space-4)',
        }}>
          {filtered.map((project) => (
            <ProjectCard key={project.id} {...project} view={viewMode} />
          ))}
        </div>
      )}
    </div>
  );
}
