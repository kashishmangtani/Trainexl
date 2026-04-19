'use client';

import { useState } from 'react';
import { User, Mail, Globe, Clock, Shield, Bell, Users, CreditCard, HelpCircle, FolderKanban, ExternalLink, Search, Plus } from 'lucide-react';
import { profileData, projectsData } from '@/lib/mock-data';
import Avatar from '@/components/shared/Avatar';
import ToggleSwitch from '@/components/shared/ToggleSwitch';
import Link from 'next/link';

type Tab = 'profile' | 'team' | 'subscription' | 'help' | 'projects';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const user = profileData.user;

  const tabs: { key: Tab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'team', label: 'Team', icon: Users },
    { key: 'subscription', label: 'Subscription', icon: CreditCard },
    { key: 'projects', label: 'Projects', icon: FolderKanban },
    { key: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-6)' }}>
        Account
      </h1>

      <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
        {/* Left sidebar tabs */}
        <div style={{ width: '200px', flexShrink: 0 }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button key={tab.key} type="button" onClick={() => setActiveTab(tab.key)} style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-3)', width: '100%',
                padding: 'var(--space-3) var(--space-4)', border: 'none', borderRadius: 'var(--radius-lg)',
                background: isActive ? 'var(--color-primary-light)' : 'transparent',
                fontSize: 'var(--font-size-sm)', fontWeight: isActive ? 'var(--font-weight-semibold)' : 'var(--font-weight-medium)',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                cursor: 'pointer', textAlign: 'left', marginBottom: 'var(--space-1)',
              }}>
                <Icon size={16} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right content */}
        <div style={{ flex: 1, maxWidth: '640px' }}>
          {activeTab === 'profile' && <ProfileTab />}
          {activeTab === 'team' && <TeamTab />}
          {activeTab === 'subscription' && <SubscriptionTab />}
          {activeTab === 'projects' && <ProjectsTab />}
          {activeTab === 'help' && <HelpTab />}
        </div>
      </div>
    </div>
  );
}

function ProfileTab() {
  const user = profileData.user;
  const [notifications, setNotifications] = useState(profileData.notifications);

  const inputStyle: React.CSSProperties = {
    width: '100%', height: '44px', padding: '0 var(--space-4)',
    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)',
    background: 'var(--color-bg-primary)', outline: 'none',
  };

  return (
    <>
      {/* Avatar + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <Avatar size={64} initials={user.initials} color={user.color} />
        <div>
          <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>{user.name}</div>
          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{user.role}</div>
        </div>
      </div>

      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>Personal Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <div><label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Full Name</label><input type="text" defaultValue={user.name} style={inputStyle} /></div>
          <div><label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Email</label><input type="email" defaultValue={user.email} style={inputStyle} /></div>
          <div><label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Language</label><select defaultValue={user.language} style={{ ...inputStyle, cursor: 'pointer' }}><option>English</option><option>Spanish</option><option>French</option><option>Urdu</option></select></div>
          <div><label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Timezone</label><input type="text" defaultValue={user.timezone} style={inputStyle} readOnly /></div>
        </div>
      </div>

      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>Notifications</h3>
        {Object.entries({ email: 'Email notifications', courseUpdates: 'Course updates', assessmentResults: 'Assessment results', teamActivity: 'Team activity', marketing: 'Marketing emails' }).map(([key, label]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{label}</span>
            <ToggleSwitch checked={notifications[key as keyof typeof notifications]} onChange={() => setNotifications((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))} />
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>Security</h3>
        <button type="button" style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
          Change Password
        </button>
      </div>
    </>
  );
}

function TeamTab() {
  const team = profileData.team;
  const [inviteEmail, setInviteEmail] = useState('');

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
        <div>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-1)' }}>{team.name}</h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>{team.members.length} members</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
        <input type="email" placeholder="Invite by email..." value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} style={{ flex: 1, height: '40px', padding: '0 var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none' }} />
        <button type="button" style={{ height: '40px', padding: '0 var(--space-4)', background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer' }}>Invite</button>
      </div>

      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
        {team.members.map((m, i) => (
          <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4) var(--space-5)', borderBottom: i < team.members.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
            <Avatar size={36} initials={m.initials} color={m.color} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>{m.name}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{m.email}</div>
            </div>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginRight: 'var(--space-3)' }}>Active {m.lastActive}</span>
            <span style={{ padding: '2px 8px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', background: m.role === 'Owner' ? 'var(--color-amber)' : m.role === 'Admin' ? 'var(--color-primary-light)' : 'var(--color-bg-tertiary)', color: m.role === 'Owner' ? 'white' : m.role === 'Admin' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}>
              {m.role}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function SubscriptionTab() {
  const sub = profileData.subscription;

  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', color: 'white', marginBottom: 'var(--space-5)' }}>
        <div style={{ fontSize: 'var(--font-size-sm)', opacity: 0.8, marginBottom: 'var(--space-2)' }}>Current Plan</div>
        <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', marginBottom: 'var(--space-1)' }}>{sub.plan}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-1)' }}>
          <span style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)' }}>{sub.price}</span>
          <span style={{ opacity: 0.8 }}>/{sub.period}</span>
        </div>
        <div style={{ fontSize: 'var(--font-size-xs)', opacity: 0.7, marginTop: 'var(--space-2)' }}>Renews {sub.renewalDate}</div>
      </div>

      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>AI Credits</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
          <div style={{ flex: 1, height: '8px', borderRadius: 'var(--radius-full)', background: 'var(--color-bg-tertiary)' }}>
            <div style={{ width: `${(sub.aiCredits.used / sub.aiCredits.total) * 100}%`, height: '100%', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)' }} />
          </div>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{sub.aiCredits.used} / {sub.aiCredits.total}</span>
        </div>
        <button type="button" style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-primary)', borderRadius: 'var(--radius-lg)', background: 'transparent', fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 'var(--font-weight-medium)' }}>Purchase More Credits</button>
      </div>

      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>Plan Features</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {sub.features.map((f) => (
            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: 'var(--radius-full)', background: 'var(--color-green)', flexShrink: 0 }} />
              {f}
            </div>
          ))}
        </div>
        <button type="button" style={{ marginTop: 'var(--space-5)', width: '100%', height: '44px', background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer' }}>
          Upgrade Plan
        </button>
      </div>
    </>
  );
}

function ProjectsTab() {
  const projects = projectsData.projects;

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
        <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>My Projects</h2>
        <Link href="/projects/create" style={{ textDecoration: 'none' }}>
          <button type="button" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', height: '36px', padding: '0 var(--space-4)', background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-on-primary)', cursor: 'pointer' }}>
            <Plus size={14} /> New Project
          </button>
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {projects.map((p) => (
          <Link key={p.id} href={`/projects/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4)', background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', cursor: 'pointer' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-lg)', background: p.thumbnailColor, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{p.name}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{p.memberCount} members · {p.lastUpdated}</div>
              </div>
              <span style={{ padding: '2px 8px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)', background: p.status === 'Active' ? 'var(--color-green)' : p.status === 'Draft' ? 'var(--color-amber)' : 'var(--color-text-tertiary)', color: 'white' }}>
                {p.status}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

function HelpTab() {
  return (
    <>
      <div style={{ display: 'flex', position: 'relative', marginBottom: 'var(--space-5)' }}>
        <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-tertiary)' }} />
        <input type="text" placeholder="Search knowledge base..." style={{ width: '100%', height: '44px', paddingLeft: '40px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none' }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        {[
          { title: 'Getting Started', desc: 'Learn the basics of using the platform', icon: '🚀' },
          { title: 'Contact Support', desc: 'Get help from our support team', icon: '💬' },
          { title: 'Community Forum', desc: 'Connect with other trainers', icon: '👥' },
          { title: 'Feature Requests', desc: 'Suggest new features for the platform', icon: '💡' },
          { title: 'API Documentation', desc: 'Integrate with external tools', icon: '🔗' },
          { title: 'FAQ', desc: 'Frequently asked questions', icon: '❓' },
        ].map((item) => (
          <div key={item.title} style={{
            display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)',
            padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', cursor: 'pointer',
          }}>
            <span style={{ fontSize: '24px' }}>{item.icon}</span>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: '2px' }}>{item.title}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

