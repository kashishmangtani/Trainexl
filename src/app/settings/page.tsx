'use client';

import { useState } from 'react';
import { Globe, Clock, Shield, Key, Palette, Link2, Save } from 'lucide-react';
import ToggleSwitch from '@/components/shared/ToggleSwitch';

export default function SettingsPage() {
  const [companyName, setCompanyName] = useState('Trenning Academy');
  const [timezone, setTimezone] = useState('GMT +5:00 (Asia/Karachi)');
  const [boostScore, setBoostScore] = useState(true);
  const [customDomain, setCustomDomain] = useState('');
  const [ssoEnabled, setSsoEnabled] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: '100%', height: '44px', padding: '0 var(--space-4)',
    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)',
    background: 'var(--color-bg-primary)', outline: 'none',
  };

  const sectionStyle: React.CSSProperties = {
    background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-5)',
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
          Platform Settings
        </h1>
        <button type="button" style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
          height: '40px', padding: '0 var(--space-5)',
          background: 'var(--color-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-on-primary)', cursor: 'pointer',
        }}>
          <Save size={14} /> Save Settings
        </button>
      </div>

      <div style={{ maxWidth: '640px' }}>
        {/* General */}
        <div style={sectionStyle}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>General</h2>
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Company Name</label>
            <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Timezone</label>
            <select value={timezone} onChange={(e) => setTimezone(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
              <option>GMT +5:00 (Asia/Karachi)</option>
              <option>GMT +0:00 (UTC)</option>
              <option>GMT -5:00 (US/Eastern)</option>
              <option>GMT -8:00 (US/Pacific)</option>
              <option>GMT +1:00 (Europe/London)</option>
              <option>GMT +5:30 (Asia/Kolkata)</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>Boost Score Configuration</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Enable gamification boost scoring for assessments</div>
            </div>
            <ToggleSwitch checked={boostScore} onChange={() => setBoostScore(!boostScore)} />
          </div>
        </div>

        {/* Certificates */}
        <div style={sectionStyle}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>Certificates</h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
            Create and manage custom certificates for course completion.
          </p>
          <button type="button" style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-4)', border: '2px solid var(--color-primary)',
            borderRadius: 'var(--radius-lg)', background: 'transparent',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-primary)', cursor: 'pointer',
          }}>
            <Palette size={14} /> Create Certificate
          </button>
        </div>

        {/* Domain & Integration */}
        <div style={sectionStyle}>
          <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>Domain & Integration</h2>
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Custom Domain</label>
            <input type="text" placeholder="e.g., training.yourcompany.com" value={customDomain} onChange={(e) => setCustomDomain(e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>API Key</label>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <input type="text" value="sk-••••••••••••••••" readOnly style={{ ...inputStyle, flex: 1, color: 'var(--color-text-tertiary)' }} />
              <button type="button" style={{ height: '44px', padding: '0 var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-primary)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
                Regenerate
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>SSO Configuration</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Enable Single Sign-On for your organization</div>
            </div>
            <ToggleSwitch checked={ssoEnabled} onChange={() => setSsoEnabled(!ssoEnabled)} />
          </div>
        </div>
      </div>
    </div>
  );
}
