'use client';

import { useState } from 'react';
import { Award, RefreshCw, Trophy, MessageCircle } from 'lucide-react';
import ToggleSwitch from '@/components/shared/ToggleSwitch';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Award, RefreshCw, Trophy, MessageCircle,
};

interface CompletionCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  expandable: boolean;
}

interface CertificateField {
  label: string;
  placeholder: string;
}

interface CompletionStepProps {
  cards: CompletionCard[];
  certificateFields: CertificateField[];
}

export default function CompletionStep({ cards, certificateFields }: CompletionStepProps) {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  const [certValues, setCertValues] = useState<Record<string, string>>({});
  const [reEnrollDays, setReEnrollDays] = useState('');
  const [reEnrollTiming, setReEnrollTiming] = useState<'after' | 'before'>('after');
  const [reEnrollReason, setReEnrollReason] = useState('');
  const [reEnrollPoints, setReEnrollPoints] = useState('');
  const [gamificationPoints, setGamificationPoints] = useState('');

  const toggle = (id: string) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', height: '40px', padding: '0 var(--space-3)',
    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
    color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)',
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: 'var(--space-6)' }}>
      <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>
        Completion
      </h2>
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-6)' }}>
        Completion involves earning certificates, the possibility of re-enrollment, using gamification elements, and submitting course reviews.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {cards.map((card) => {
          const Icon = ICON_MAP[card.icon];
          const isEnabled = !!enabled[card.id];
          return (
            <div key={card.id}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-4)',
                  padding: 'var(--space-5)',
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: isEnabled && card.expandable ? 'var(--radius-xl) var(--radius-xl) 0 0' : 'var(--radius-xl)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div style={{
                  width: '44px', height: '44px', borderRadius: 'var(--radius-xl)',
                  background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {Icon && <Icon size={22} style={{ color: 'var(--color-primary)' }} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                    {card.title}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
                    {card.description}
                  </div>
                </div>
                <ToggleSwitch checked={isEnabled} onChange={() => toggle(card.id)} />
              </div>

              {/* Certificate expanded */}
              {isEnabled && card.expandable && card.id === 'certificate' && (
                <div style={{
                  padding: 'var(--space-5)',
                  border: '1px solid var(--color-border)',
                  borderTop: 'none',
                  borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
                  background: 'var(--color-bg-primary)',
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                    {certificateFields.map((field) => (
                      <div key={field.label}>
                        <label style={labelStyle}>{field.label}</label>
                        <input
                          type="text"
                          placeholder={field.placeholder}
                          value={certValues[field.label] || ''}
                          onChange={(e) => setCertValues((prev) => ({ ...prev, [field.label]: e.target.value }))}
                          style={inputStyle}
                        />
                      </div>
                    ))}
                  </div>

                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', margin: 'var(--space-3) 0' }}>
                    You can customize the certificate
                  </p>

                  <button
                    type="button"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-4)',
                      background: 'transparent',
                      border: '2px solid var(--color-primary)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                      color: 'var(--color-primary)', cursor: 'pointer',
                    }}
                  >
                    Preview Certificate
                  </button>
                </div>
              )}

              {/* Re-enrollment expanded */}
              {isEnabled && card.expandable && card.id === 're-enrollment' && (
                <div style={{
                  padding: 'var(--space-5)',
                  border: '1px solid var(--color-border)',
                  borderTop: 'none',
                  borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
                  background: 'var(--color-bg-primary)',
                }}>
                  {/* Days + timing */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
                    <input
                      type="number"
                      placeholder="Days"
                      value={reEnrollDays}
                      onChange={(e) => setReEnrollDays(e.target.value)}
                      style={{ ...inputStyle, width: '80px' }}
                    />

                    {/* Radio: after completion */}
                    <button
                      type="button"
                      onClick={() => setReEnrollTiming('after')}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                      }}
                    >
                      <div style={{
                        width: '18px', height: '18px', borderRadius: 'var(--radius-full)',
                        border: `2px solid ${reEnrollTiming === 'after' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {reEnrollTiming === 'after' && (
                          <div style={{ width: '10px', height: '10px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)' }} />
                        )}
                      </div>
                      <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>after completion</span>
                    </button>

                    {/* Radio: before */}
                    <button
                      type="button"
                      onClick={() => setReEnrollTiming('before')}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                      }}
                    >
                      <div style={{
                        width: '18px', height: '18px', borderRadius: 'var(--radius-full)',
                        border: `2px solid ${reEnrollTiming === 'before' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {reEnrollTiming === 'before' && (
                          <div style={{ width: '10px', height: '10px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)' }} />
                        )}
                      </div>
                      <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>before the certificate expires</span>
                    </button>
                  </div>

                  {/* Reason */}
                  <div style={{ marginBottom: 'var(--space-4)' }}>
                    <label style={labelStyle}>Reason</label>
                    <textarea
                      placeholder="Reason for the learning track completion"
                      value={reEnrollReason}
                      onChange={(e) => setReEnrollReason(e.target.value)}
                      style={{
                        ...inputStyle,
                        height: '60px',
                        padding: 'var(--space-2) var(--space-3)',
                        resize: 'vertical',
                        fontFamily: 'inherit',
                      }}
                    />
                  </div>

                  {/* Points */}
                  <div>
                    <label style={labelStyle}>Point(s)</label>
                    <input
                      type="number"
                      placeholder="Point(s)"
                      value={reEnrollPoints}
                      onChange={(e) => setReEnrollPoints(e.target.value)}
                      style={{ ...inputStyle, width: '120px' }}
                    />
                  </div>
                </div>
              )}

              {/* Gamification expanded */}
              {isEnabled && card.expandable && card.id === 'gamification' && (
                <div style={{
                  padding: 'var(--space-5)',
                  border: '1px solid var(--color-border)',
                  borderTop: 'none',
                  borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
                  background: 'var(--color-bg-primary)',
                }}>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>
                    Provide incentive points to encourage active learner participation in the learning path.
                  </p>
                  <div>
                    <label style={labelStyle}>Point(s)</label>
                    <input
                      type="number"
                      placeholder="Point(s)"
                      value={gamificationPoints}
                      onChange={(e) => setGamificationPoints(e.target.value)}
                      style={{ ...inputStyle, width: '120px' }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
