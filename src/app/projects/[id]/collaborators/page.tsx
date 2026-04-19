'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, X, Shield, Eye, Edit3, Crown, Mail } from 'lucide-react';
import { projectsData } from '@/lib/mock-data';
import Avatar from '@/components/shared/Avatar';

const ROLE_CONFIG = {
  Owner: { icon: Crown, color: 'var(--color-amber)' },
  Admin: { icon: Shield, color: 'var(--color-primary)' },
  Editor: { icon: Edit3, color: 'var(--color-green)' },
  Viewer: { icon: Eye, color: 'var(--color-text-tertiary)' },
} as const;

type Role = keyof typeof ROLE_CONFIG;

export default function ProjectCollaboratorsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [collaborators, setCollaborators] = useState(projectsData.collaborators);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<Role>('Editor');

  const handleInvite = () => {
    if (!inviteEmail.trim()) return;
    const initials = inviteEmail.substring(0, 2).toUpperCase();
    setCollaborators([...collaborators, {
      id: 'collab-' + Date.now(),
      name: inviteEmail.split('@')[0],
      initials,
      color: 'var(--color-cyan)',
      email: inviteEmail,
      role: inviteRole,
    }]);
    setInviteEmail('');
  };

  const handleRoleChange = (collabId: string, newRole: Role) => {
    setCollaborators(collaborators.map((c) => c.id === collabId ? { ...c, role: newRole } : c));
  };

  const handleRemove = (collabId: string) => {
    setCollaborators(collaborators.filter((c) => c.id !== collabId));
  };

  return (
    <div>
      <Link href={`/projects/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: 'var(--space-4)' }}>
        <ArrowLeft size={14} /> Back to Project
      </Link>

      <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-6)' }}>
        Collaborators
      </h1>

      <div style={{ maxWidth: '700px' }}>
        {/* Invite */}
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
          <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>
            Invite collaborator
          </h3>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Mail size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-tertiary)' }} />
              <input
                type="email"
                placeholder="Email address..."
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleInvite(); }}
                style={{
                  width: '100%', height: '40px', paddingLeft: '34px', paddingRight: 'var(--space-3)',
                  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none',
                }}
              />
            </div>
            <select value={inviteRole} onChange={(e) => setInviteRole(e.target.value as Role)} style={{
              height: '40px', padding: '0 var(--space-3)', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)',
              background: 'var(--color-bg-primary)', cursor: 'pointer',
            }}>
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
            <button type="button" onClick={handleInvite} style={{
              height: '40px', padding: '0 var(--space-4)',
              background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-text-on-primary)', cursor: 'pointer',
            }}>
              Invite
            </button>
          </div>
        </div>

        {/* Members list */}
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
          <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-subtle)' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
              Members ({collaborators.length})
            </span>
          </div>

          {collaborators.map((collab, i) => {
            const RoleIcon = ROLE_CONFIG[collab.role as Role]?.icon || Eye;
            return (
              <div key={collab.id} style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                padding: 'var(--space-4) var(--space-5)',
                borderBottom: i < collaborators.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
              }}>
                <Avatar size={36} initials={collab.initials} color={collab.color} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>{collab.name}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{collab.email}</div>
                </div>
                <select
                  value={collab.role}
                  onChange={(e) => handleRoleChange(collab.id, e.target.value as Role)}
                  disabled={collab.role === 'Owner'}
                  style={{
                    height: '32px', padding: '0 var(--space-3)', border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-primary)',
                    background: 'var(--color-bg-primary)', cursor: collab.role === 'Owner' ? 'not-allowed' : 'pointer',
                  }}
                >
                  <option value="Owner">Owner</option>
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                </select>
                {collab.role !== 'Owner' && (
                  <button type="button" onClick={() => handleRemove(collab.id)} style={{
                    background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)',
                    padding: 'var(--space-1)', display: 'flex',
                  }}>
                    <X size={16} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
