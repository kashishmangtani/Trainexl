'use client';

import { Award, Calendar, Clock, DollarSign, Lock, Users } from 'lucide-react';
import { useCourseDraft } from '@/lib/course-create/context';
import { ACCESS_TYPE_CONFIG } from '@/lib/course-create/types';
import type { AccessType } from '@/lib/course-create/types';
import { StageFooter } from './Stepper';

export default function PricingStage({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const { draft, updatePricing, markStageComplete } = useCourseDraft();
  const { pricing } = draft;

  const canContinue = pricing.accessType && (pricing.accessType !== 'paid' || pricing.priceCents > 0);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-8) var(--space-6)' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
              Pricing & access
            </h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
              Decide how learners will enroll and whether this course is free, paid, or private.
            </p>
          </div>

          {/* Access type cards */}
          <section style={{ marginBottom: 'var(--space-6)' }}>
            <h2 style={sectionTitle}>Access type</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
              {(Object.entries(ACCESS_TYPE_CONFIG) as [AccessType, typeof ACCESS_TYPE_CONFIG[AccessType]][]).map(([key, config]) => {
                const active = pricing.accessType === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => updatePricing({ accessType: key })}
                    style={{
                      padding: 'var(--space-4)',
                      background: active ? 'var(--color-primary)' : 'var(--color-bg-primary)',
                      color: active ? 'white' : 'var(--color-text-primary)',
                      border: `1px solid ${active ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      borderRadius: 'var(--radius-xl)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    <div style={{ fontSize: '28px', marginBottom: 'var(--space-2)' }}>{config.icon}</div>
                    <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', marginBottom: '4px' }}>
                      {config.label}
                    </div>
                    <div style={{ fontSize: '11px', opacity: active ? 0.9 : 0.7, lineHeight: 1.4 }}>
                      {config.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Paid conditional */}
          {pricing.accessType === 'paid' && (
            <section style={sectionBox}>
              <h2 style={sectionTitle}>
                <DollarSign size={15} /> Pricing
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-3)' }}>
                <div>
                  <label style={labelStyle}>Price</label>
                  <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={(pricing.priceCents / 100) || ''}
                    onChange={(e) => updatePricing({ priceCents: Math.round((parseFloat(e.target.value) || 0) * 100) })}
                    placeholder="0.00"
                    style={{ ...inputStyle, marginTop: '6px' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Currency</label>
                  <select
                    value={pricing.currency}
                    onChange={(e) => updatePricing({ currency: e.target.value })}
                    style={{ ...inputStyle, marginTop: '6px' }}
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="INR">INR</option>
                    <option value="CAD">CAD</option>
                    <option value="AUD">AUD</option>
                  </select>
                </div>
              </div>
            </section>
          )}

          {/* Cohort conditional */}
          {pricing.accessType === 'cohort' && (
            <section style={sectionBox}>
              <h2 style={sectionTitle}>
                <Users size={15} /> Cohort schedule
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                <div>
                  <label style={labelStyle}>Start date</label>
                  <input
                    type="date"
                    value={pricing.enrollmentStart}
                    onChange={(e) => updatePricing({ enrollmentStart: e.target.value })}
                    style={{ ...inputStyle, marginTop: '6px' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>End date</label>
                  <input
                    type="date"
                    value={pricing.enrollmentEnd}
                    onChange={(e) => updatePricing({ enrollmentEnd: e.target.value })}
                    style={{ ...inputStyle, marginTop: '6px' }}
                  />
                </div>
              </div>
            </section>
          )}

          {/* Drip schedule */}
          <section style={sectionBox}>
            <h2 style={sectionTitle}>
              <Clock size={15} /> Drip schedule
            </h2>
            <p style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', margin: 0, marginBottom: 'var(--space-3)' }}>
              Control when lessons unlock for enrolled learners.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)' }}>
              {[
                { value: 'none', label: 'No drip', description: 'All content unlocked immediately' },
                { value: 'weekly', label: 'Weekly', description: 'Release one module per week' },
                { value: 'custom', label: 'Custom', description: 'Set per-lesson unlock dates' },
              ].map((opt) => {
                const active = pricing.dripSchedule === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updatePricing({ dripSchedule: opt.value as any })}
                    style={{
                      padding: 'var(--space-3)',
                      background: active ? 'var(--color-primary)' : 'var(--color-bg-primary)',
                      color: active ? 'white' : 'var(--color-text-primary)',
                      border: `1px solid ${active ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)' }}>{opt.label}</div>
                    <div style={{ fontSize: '10px', opacity: 0.8, marginTop: '2px' }}>{opt.description}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Certificate */}
          <section style={sectionBox}>
            <h2 style={sectionTitle}>
              <Award size={15} /> Certificate
            </h2>
            <label style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              padding: 'var(--space-3)',
              background: 'var(--color-bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
            }}>
              <input
                type="checkbox"
                checked={pricing.certificateEnabled}
                onChange={(e) => updatePricing({ certificateEnabled: e.target.checked })}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                  Issue a certificate on completion
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>
                  Learners earn a shareable certificate when they complete the course
                </div>
              </div>
            </label>
            {pricing.certificateEnabled && (
              <div style={{ marginTop: 'var(--space-3)' }}>
                <label style={labelStyle}>Passing score (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={pricing.passingScore}
                  onChange={(e) => updatePricing({ passingScore: parseInt(e.target.value) || 0 })}
                  style={{ ...inputStyle, marginTop: '6px', width: '120px' }}
                />
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>
                  Minimum score on quizzes to qualify for the certificate
                </div>
              </div>
            )}
          </section>

          {/* Summary */}
          <div style={{
            padding: 'var(--space-4)',
            background: 'var(--color-bg-tertiary)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
          }}>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-2)' }}>
              Summary
            </div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
              This course will be <strong>{ACCESS_TYPE_CONFIG[pricing.accessType].label.toLowerCase()}</strong>
              {pricing.accessType === 'paid' && ` at ${pricing.currency} ${(pricing.priceCents / 100).toFixed(2)}`}
              {pricing.dripSchedule !== 'none' && `, with ${pricing.dripSchedule} drip unlock`}
              {pricing.certificateEnabled && `, issuing a certificate on completion (${pricing.passingScore}% passing)`}
              .
            </div>
          </div>
        </div>
      </div>

      <StageFooter
        onBack={onBack}
        onNext={() => { markStageComplete('pricing'); onNext(); }}
        disabled={!canContinue}
        disabledReason={pricing.accessType === 'paid' && pricing.priceCents <= 0 ? 'Set a price for paid courses' : undefined}
      />
    </div>
  );
}

const sectionTitle: React.CSSProperties = {
  fontSize: 'var(--font-size-base)',
  fontWeight: 'var(--font-weight-semibold)',
  color: 'var(--color-text-primary)',
  margin: 0,
  marginBottom: 'var(--space-3)',
  display: 'flex', alignItems: 'center', gap: '6px',
};

const sectionBox: React.CSSProperties = {
  marginBottom: 'var(--space-5)',
  padding: 'var(--space-5)',
  background: 'var(--color-bg-primary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-xl)',
};

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--font-size-xs)',
  fontWeight: 'var(--font-weight-semibold)',
  color: 'var(--color-text-primary)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: 'var(--space-2) var(--space-3)',
  background: 'var(--color-bg-primary)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  fontSize: 'var(--font-size-sm)',
  color: 'var(--color-text-primary)',
  outline: 'none',
};
