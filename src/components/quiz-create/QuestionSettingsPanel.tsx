'use client';

import { useState } from 'react';
import ToggleSwitch from '@/components/shared/ToggleSwitch';
import { ChevronDown } from 'lucide-react';

interface Settings {
  questionMode: string;
  score: number;
  skipQuestions: boolean;
  externalLinks: boolean;
  threshold: number;
  timerEnabled: boolean;
  timerMinutes: number;
  reviewAfterActivity: boolean;
}

interface QuestionSettingsPanelProps {
  settings: Settings;
}

export default function QuestionSettingsPanel({ settings: initial }: QuestionSettingsPanelProps) {
  const [s, setS] = useState(initial);

  const update = (key: keyof Settings, value: unknown) => {
    setS((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div
      style={{
        width: '300px',
        minWidth: '300px',
        borderLeft: '1px solid var(--color-border)',
        background: 'var(--color-bg-primary)',
        padding: 'var(--space-5)',
        overflowY: 'auto',
      }}
    >
      <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-4)' }}>
        Question Settings
      </h3>

      {/* Question mode */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
          Question:
        </label>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: 'var(--space-2) var(--space-3)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', cursor: 'pointer',
        }}>
          {s.questionMode} <ChevronDown size={14} style={{ color: 'var(--color-text-tertiary)' }} />
        </div>
      </div>

      {/* Score */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
          Improved test score:
        </label>
        <input
          type="number"
          value={s.score}
          onChange={(e) => update('score', Number(e.target.value))}
          style={{
            width: '100%', height: '36px', padding: '0 var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none',
          }}
        />
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'var(--color-border-subtle)', margin: 'var(--space-4) 0' }} />

      {/* Toggle settings */}
      {[
        { key: 'skipQuestions' as const, label: 'Skip Questions & External Links' },
        { key: 'timerEnabled' as const, label: 'Timer' },
        { key: 'reviewAfterActivity' as const, label: 'Review answer after activity' },
      ].map((item) => (
        <div key={item.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', flex: 1 }}>
            {item.label}
          </span>
          <ToggleSwitch checked={!!s[item.key]} onChange={(v) => update(item.key, v)} />
        </div>
      ))}

      {/* Threshold */}
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
          Threshold (%)
        </label>
        <input
          type="number"
          value={s.threshold}
          onChange={(e) => update('threshold', Number(e.target.value))}
          style={{
            width: '100%', height: '36px', padding: '0 var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none',
          }}
        />
      </div>
    </div>
  );
}
