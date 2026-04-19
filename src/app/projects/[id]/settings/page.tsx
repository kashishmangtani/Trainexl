'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Trash2, Archive } from 'lucide-react';
import { projectsData } from '@/lib/mock-data';
import ToggleSwitch from '@/components/shared/ToggleSwitch';

export default function ProjectSettingsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const project = projectsData.projects.find((p) => p.id === id) || projectsData.projects[0];

  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [visibility, setVisibility] = useState(project.status);
  const [language, setLanguage] = useState('English');
  const [notifyCoursePublish, setNotifyCoursePublish] = useState(true);
  const [notifyAssessment, setNotifyAssessment] = useState(true);
  const [notifyEnrollment, setNotifyEnrollment] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: '100%', height: '44px', padding: '0 var(--space-4)',
    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)',
    background: 'var(--color-bg-primary)', outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
    color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)',
  };

  return (
    <div>
      <Link href={`/projects/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: 'var(--space-4)' }}>
        <ArrowLeft size={14} /> Back to Project
      </Link>

      <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-6)' }}>
        Project Settings
      </h1>

      <div style={{ maxWidth: '600px' }}>
        {/* Metadata */}
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>General</h2>

          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={labelStyle}>Project Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
          </div>

          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={labelStyle}>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ ...inputStyle, height: '80px', padding: 'var(--space-3) var(--space-4)', resize: 'vertical', fontFamily: 'inherit' }} />
          </div>

          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={labelStyle}>Visibility</label>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              {(['Active', 'Draft', 'Archived'] as const).map((s) => (
                <button key={s} type="button" onClick={() => setVisibility(s)} style={{
                  padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-lg)',
                  border: visibility === s ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                  background: visibility === s ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                  fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
                  color: visibility === s ? 'var(--color-primary)' : 'var(--color-text-primary)', cursor: 'pointer',
                }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={labelStyle}>Default Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Urdu</option>
            </select>
          </div>
        </div>

        {/* Notifications */}
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>Notifications</h2>

          {[
            { label: 'Course published', desc: 'Get notified when a course is published in this project', checked: notifyCoursePublish, onChange: setNotifyCoursePublish },
            { label: 'Assessment completed', desc: 'Get notified when learners complete assessments', checked: notifyAssessment, onChange: setNotifyAssessment },
            { label: 'New enrollments', desc: 'Get notified when new learners are enrolled', checked: notifyEnrollment, onChange: setNotifyEnrollment },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <div>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>{item.label}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{item.desc}</div>
              </div>
              <ToggleSwitch checked={item.checked} onChange={() => item.onChange(!item.checked)} />
            </div>
          ))}
        </div>

        {/* Danger zone */}
        <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-red)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)' }}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-red)', margin: '0 0 var(--space-4)' }}>Danger Zone</h2>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button type="button" style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
            }}>
              <Archive size={14} /> Archive Project
            </button>
            <button type="button" style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--color-red)',
              borderRadius: 'var(--radius-lg)', background: 'transparent',
              fontSize: 'var(--font-size-sm)', color: 'var(--color-red)', cursor: 'pointer',
            }}>
              <Trash2 size={14} /> Delete Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
