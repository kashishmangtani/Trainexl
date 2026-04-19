'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  Search,
  BookOpen,
  BarChart3,
  Plus,
  Zap,
  MessageSquare,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  Check,
  FolderKanban,
  FileText,
  Video,
  Users,
  Route,
  Sparkles,
  TrendingUp,
  Award,
} from 'lucide-react';
import { projectsData } from '@/lib/mock-data';

const NAV_ITEMS = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Search, label: 'Search', path: '/search' },
  { icon: BookOpen, label: 'Content', path: '/content' },
  { icon: Route, label: 'Learning Paths', path: '/learning-path' },
  { icon: Sparkles, label: 'AI Tutor', path: '/assistant' },
  { icon: FileText, label: 'Documents', path: '/documents' },
  { icon: Users, label: 'Mentors', path: '/mentors' },
  { icon: Video, label: 'Peer Review', path: '/peer-review' },
  { icon: TrendingUp, label: 'My Progress', path: '/progress' },
  { icon: Award, label: 'Certificates', path: '/certificates' },
  { icon: BarChart3, label: 'Reports', path: '/reports' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const [currentProjectId, setCurrentProjectId] = useState(projectsData.projects[0]?.id || '');

  const currentProject = projectsData.projects.find((p) => p.id === currentProjectId) || projectsData.projects[0];

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    if (path === '#') return false;
    return pathname.startsWith(path);
  };

  return (
    <aside
      style={{
        width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
        minWidth: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg-primary)',
        borderRight: '1px solid var(--color-border)',
        transition: `width var(--transition-default), min-width var(--transition-default)`,
        overflow: 'hidden',
      }}
    >
      {/* Logo + Collapse */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          padding: collapsed ? 'var(--space-4) 0' : 'var(--space-4) var(--space-4)',
          height: '56px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Link href="/" title="Home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '8px',
              background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--color-text-on-primary)', fontWeight: 'var(--font-weight-bold)', fontSize: '18px',
              flexShrink: 0, fontFamily: 'serif', marginLeft: collapsed ? '0' : 'var(--space-1)',
            }}>
              t.
            </div>
          </Link>
          {!collapsed && (
            <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', whiteSpace: 'nowrap' }}>
              trenning
            </span>
          )}
          <button onClick={onToggle} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} style={{
            background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)',
            display: 'flex', alignItems: 'center', padding: '6px', marginLeft: collapsed ? '0' : 'auto',
          }}>
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>
      </div>

      {/* Project Selector Dropdown */}
      {!collapsed && (
        <div style={{ padding: '0 var(--space-3)', marginBottom: 'var(--space-3)', position: 'relative' }}>
          <button
            type="button"
            onClick={() => setProjectDropdownOpen(!projectDropdownOpen)}
            style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
              padding: 'var(--space-2) var(--space-3)',
              background: 'var(--color-bg-tertiary)', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)', cursor: 'pointer', textAlign: 'left',
            }}
          >
            <div style={{
              width: '20px', height: '20px', borderRadius: 'var(--radius-sm)',
              background: currentProject?.thumbnailColor || 'var(--color-primary)',
              flexShrink: 0,
            }} />
            <span style={{
              fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-primary)', flex: 1, overflow: 'hidden',
              textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {currentProject?.name || 'Select Project'}
            </span>
            <ChevronDown size={14} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0, transform: projectDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform var(--transition-fast)' }} />
          </button>

          {/* Dropdown */}
          {projectDropdownOpen && (
            <div style={{
              position: 'absolute', top: '100%', left: 'var(--space-3)', right: 'var(--space-3)',
              marginTop: 'var(--space-1)', background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-xl)', zIndex: 100, maxHeight: '280px', overflowY: 'auto',
            }}>
              {projectsData.projects.filter((p) => p.status === 'Active').map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => { setCurrentProjectId(project.id); setProjectDropdownOpen(false); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%',
                    padding: 'var(--space-2) var(--space-3)', background: 'none', border: 'none',
                    cursor: 'pointer', textAlign: 'left',
                    borderBottom: '1px solid var(--color-border-subtle)',
                  }}
                >
                  <div style={{ width: '18px', height: '18px', borderRadius: 'var(--radius-sm)', background: project.thumbnailColor, flexShrink: 0 }} />
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {project.name}
                  </span>
                  {project.id === currentProjectId && <Check size={12} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />}
                </button>
              ))}
              {/* Create new project */}
              <Link href="/projects/create" onClick={() => setProjectDropdownOpen(false)} style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-3)', textDecoration: 'none',
                color: 'var(--color-primary)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
              }}>
                <Plus size={12} /> Create New Project
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Collapsed project indicator — clickable to expand sidebar */}
      {collapsed && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-2)' }}>
          <button
            type="button"
            onClick={onToggle}
            title={currentProject?.name || 'Select Project'}
            style={{
              width: '24px', height: '24px', borderRadius: 'var(--radius-sm)',
              background: currentProject?.thumbnailColor || 'var(--color-primary)',
              border: 'none', cursor: 'pointer', padding: 0,
            }}
          />
        </div>
      )}

      {/* Divider */}
      <div style={{ padding: '0 var(--space-3)', marginBottom: 'var(--space-1)' }}>
        <div style={{ height: '1px', background: 'var(--color-border-subtle)' }} />
      </div>

      {/* Main navigation */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', padding: 'var(--space-3) 0', overflowY: 'auto', overflowX: 'hidden' }}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link key={item.label} href={item.path} title={collapsed ? item.label : undefined} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: `var(--space-2) ${collapsed ? '0' : 'var(--space-4)'}`,
              justifyContent: collapsed ? 'center' : 'flex-start',
              color: active ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
              textDecoration: 'none', position: 'relative',
            }}>
              <Icon size={22} strokeWidth={active ? 2.5 : 2} />
              {!collapsed && (
                <span style={{ fontSize: 'var(--font-size-base)', fontWeight: active ? 'var(--font-weight-semibold)' : 'var(--font-weight-medium)', whiteSpace: 'nowrap' }}>
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions — left-aligned when expanded, centered when collapsed */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        alignItems: collapsed ? 'center' : 'flex-start',
        gap: 'var(--space-3)', padding: collapsed ? 'var(--space-4) 0' : 'var(--space-4) var(--space-4)',
        flexShrink: 0,
      }}>
        <Link href="/course/create" title="Create New" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', boxShadow: 'var(--shadow-md)', flexShrink: 0 }}>
            <Plus size={16} strokeWidth={3} />
          </div>
          {!collapsed && <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>Create New</span>}
        </Link>
        <button title="AI Assistant" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-full)', background: 'var(--color-yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: 'var(--shadow-md)' }}>
            <Zap size={14} strokeWidth={2.5} fill="white" style={{ color: 'var(--color-text-primary)' }} />
          </div>
          {!collapsed && <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>AI Assistant</span>}
        </button>
        <button title="Messages" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)', padding: 0 }}>
          <div style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <MessageSquare size={22} strokeWidth={2} />
          </div>
          {!collapsed && <span style={{ fontSize: 'var(--font-size-sm)', whiteSpace: 'nowrap' }}>Messages</span>}
        </button>
        <Link href="/settings" title="Settings" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 'var(--space-3)', color: 'var(--color-text-secondary)' }}>
          <div style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Settings size={22} strokeWidth={2} />
          </div>
          {!collapsed && <span style={{ fontSize: 'var(--font-size-sm)', whiteSpace: 'nowrap' }}>Settings</span>}
        </Link>
      </div>

      {/* User avatar */}
      <Link href="/profile" title="Profile" style={{ textDecoration: 'none' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
          justifyContent: collapsed ? 'center' : 'flex-start',
          padding: collapsed ? 'var(--space-3) 0 var(--space-4)' : 'var(--space-3) var(--space-4) var(--space-4)',
          flexShrink: 0,
        }}>
          <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-full)', background: 'var(--color-yellow)', border: '2px solid var(--color-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-primary)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', boxShadow: 'var(--shadow-sm)', flexShrink: 0 }}>
            RF
          </div>
          {!collapsed && <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>Ricky Fischer</span>}
        </div>
      </Link>
    </aside>
  );
}
