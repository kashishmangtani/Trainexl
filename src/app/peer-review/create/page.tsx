'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Clock, Users, Sparkles } from 'lucide-react';
import { INTERVIEW_TYPES, DIFFICULTY_LEVELS, DURATION_OPTIONS, UNIVERSAL_PARAMETERS, ROLE_SPECIFIC_PARAMETERS } from '@/lib/peer-review/constants';

type Step = 'type' | 'parameters' | 'config' | 'review';
const STEPS: { key: Step; label: string }[] = [
  { key: 'type', label: 'Interview Type' },
  { key: 'parameters', label: 'Parameters' },
  { key: 'config', label: 'Configuration' },
  { key: 'review', label: 'Review & Start' },
];

export default function CreateInterviewPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('type');
  const [selectedType, setSelectedType] = useState('');
  const [selectedParams, setSelectedParams] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState('adaptive');
  const [duration, setDuration] = useState(30);
  const [title, setTitle] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [context, setContext] = useState('');

  const stepIndex = STEPS.findIndex((s) => s.key === step);
  const canProceed = step === 'type' ? !!selectedType : step === 'parameters' ? selectedParams.length > 0 : step === 'config' ? !!title && !!candidateName : true;

  const handleNext = () => {
    const nextIdx = stepIndex + 1;
    if (nextIdx < STEPS.length) {
      setStep(STEPS[nextIdx].key);
      if (STEPS[nextIdx].key === 'parameters' && selectedParams.length === 0) {
        setSelectedParams(UNIVERSAL_PARAMETERS.map((p) => p.name));
      }
    }
  };

  const handleBack = () => {
    const prevIdx = stepIndex - 1;
    if (prevIdx >= 0) setStep(STEPS[prevIdx].key);
    else router.push('/peer-review');
  };

  const handleCreate = () => {
    router.push('/peer-review/session-4');
  };

  const toggleParam = (name: string) => {
    setSelectedParams((prev) => prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]);
  };

  const roleParams = ROLE_SPECIFIC_PARAMETERS[selectedType] || [];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <button type="button" onClick={handleBack} style={{
          background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)',
          display: 'flex', padding: 'var(--space-2)',
        }}>
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
          Create AI Interview
        </h1>
      </div>

      {/* Step Indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-8)' }}>
        {STEPS.map((s, i) => (
          <div key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: 'var(--radius-full)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              background: i <= stepIndex ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
              color: i <= stepIndex ? 'white' : 'var(--color-text-tertiary)',
              transition: 'all var(--transition-fast)',
            }}>
              {i < stepIndex ? <Check size={16} /> : i + 1}
            </div>
            <span style={{ fontSize: 'var(--font-size-sm)', color: i <= stepIndex ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)', fontWeight: i === stepIndex ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)', whiteSpace: 'nowrap' }}>
              {s.label}
            </span>
            {i < STEPS.length - 1 && (
              <div style={{ flex: 1, height: '2px', background: i < stepIndex ? 'var(--color-primary)' : 'var(--color-border)', marginLeft: 'var(--space-2)', transition: 'background var(--transition-fast)' }} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)' }}>

        {/* Step 1: Interview Type */}
        {step === 'type' && (
          <div>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>Select Interview Type</h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-5)' }}>Choose the type of interview to conduct</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)' }}>
              {INTERVIEW_TYPES.map((t) => (
                <button key={t.value} type="button" onClick={() => setSelectedType(t.value)} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)',
                  padding: 'var(--space-4)', textAlign: 'left',
                  background: selectedType === t.value ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                  border: `2px solid ${selectedType === t.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-xl)', cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}>
                  <span style={{ fontSize: '28px' }}>{t.icon}</span>
                  <div>
                    <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{t.label}</div>
                    <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{t.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Parameters */}
        {step === 'parameters' && (
          <div>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-2)' }}>Evaluation Parameters</h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-5)' }}>Select which parameters the AI should evaluate</p>

            <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-3)' }}>Universal Parameters</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
              {UNIVERSAL_PARAMETERS.map((p) => (
                <button key={p.name} type="button" onClick={() => toggleParam(p.name)} style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                  padding: 'var(--space-2) var(--space-3)',
                  background: selectedParams.includes(p.name) ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                  border: `1px solid ${selectedParams.includes(p.name) ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-full)', cursor: 'pointer',
                  fontSize: 'var(--font-size-sm)', color: selectedParams.includes(p.name) ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  fontWeight: selectedParams.includes(p.name) ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
                  transition: 'all var(--transition-fast)',
                }}>
                  <span>{p.icon}</span> {p.name}
                </button>
              ))}
            </div>

            {roleParams.length > 0 && (
              <>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-3)' }}>
                  {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}-Specific
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  {roleParams.map((p) => (
                    <button key={p.name} type="button" onClick={() => toggleParam(p.name)} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-3)',
                      background: selectedParams.includes(p.name) ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                      border: `1px solid ${selectedParams.includes(p.name) ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      borderRadius: 'var(--radius-full)', cursor: 'pointer',
                      fontSize: 'var(--font-size-sm)', color: selectedParams.includes(p.name) ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      fontWeight: selectedParams.includes(p.name) ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
                    }}>
                      <span>{p.icon}</span> {p.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Step 3: Configuration */}
        {step === 'config' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 0 }}>Interview Configuration</h2>

            <div>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', display: 'block', marginBottom: 'var(--space-2)' }}>Interview Title</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., UX Design Behavioral Interview"
                style={{ width: '100%', padding: 'var(--space-3) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', outline: 'none', background: 'var(--color-bg-primary)' }} />
            </div>

            <div>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', display: 'block', marginBottom: 'var(--space-2)' }}>Candidate Name</label>
              <input type="text" value={candidateName} onChange={(e) => setCandidateName(e.target.value)} placeholder="e.g., Annette Black"
                style={{ width: '100%', padding: 'var(--space-3) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', outline: 'none', background: 'var(--color-bg-primary)' }} />
            </div>

            <div>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', display: 'block', marginBottom: 'var(--space-2)' }}>Difficulty</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)' }}>
                {DIFFICULTY_LEVELS.map((d) => (
                  <button key={d.value} type="button" onClick={() => setDifficulty(d.value)} style={{
                    padding: 'var(--space-3)', textAlign: 'center',
                    background: difficulty === d.value ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    border: `1px solid ${difficulty === d.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    borderRadius: 'var(--radius-lg)', cursor: 'pointer',
                    fontSize: 'var(--font-size-sm)', color: difficulty === d.value ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    fontWeight: difficulty === d.value ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
                  }}>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', display: 'block', marginBottom: 'var(--space-2)' }}>Duration</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)' }}>
                {DURATION_OPTIONS.map((d) => (
                  <button key={d.value} type="button" onClick={() => setDuration(d.value)} style={{
                    padding: 'var(--space-3)', textAlign: 'center',
                    background: duration === d.value ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    border: `1px solid ${duration === d.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    borderRadius: 'var(--radius-lg)', cursor: 'pointer',
                    fontSize: 'var(--font-size-sm)', color: duration === d.value ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    fontWeight: duration === d.value ? 'var(--font-weight-semibold)' : 'var(--font-weight-regular)',
                  }}>
                    <div>{d.label}</div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{d.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)', display: 'block', marginBottom: 'var(--space-2)' }}>Context (Optional)</label>
              <textarea value={context} onChange={(e) => setContext(e.target.value)} placeholder="Paste job description, course material, or specific topics to focus on..."
                rows={4} style={{ width: '100%', padding: 'var(--space-3) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', outline: 'none', background: 'var(--color-bg-primary)', resize: 'vertical', fontFamily: 'var(--font-family)' }} />
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 'review' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 0 }}>Review & Start</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              {[
                { label: 'Title', value: title },
                { label: 'Candidate', value: candidateName },
                { label: 'Type', value: INTERVIEW_TYPES.find((t) => t.value === selectedType)?.label || selectedType },
                { label: 'Difficulty', value: difficulty.charAt(0).toUpperCase() + difficulty.slice(1) },
                { label: 'Duration', value: `${duration} minutes` },
                { label: 'Parameters', value: `${selectedParams.length} selected` },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: '4px' }}>{item.label}</div>
                  <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-2)' }}>Selected Parameters</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                {selectedParams.map((p) => (
                  <span key={p} style={{ padding: '4px 12px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)' }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ padding: 'var(--space-4)', background: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-xl)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <Sparkles size={20} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                The AI will generate <strong>{Math.ceil(duration / 4)}</strong> questions based on the selected type and parameters. Questions will adapt in real-time based on responses.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'var(--space-5)' }}>
        <button type="button" onClick={handleBack} style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: 'var(--space-3) var(--space-5)',
          background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)',
          border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', cursor: 'pointer',
        }}>
          <ArrowLeft size={16} /> Back
        </button>

        {step === 'review' ? (
          <button type="button" onClick={handleCreate} style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-3) var(--space-6)',
            background: 'var(--color-primary)', color: 'white',
            border: 'none', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', cursor: 'pointer',
          }}>
            <Sparkles size={16} /> Start Interview
          </button>
        ) : (
          <button type="button" onClick={handleNext} disabled={!canProceed} style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-3) var(--space-5)',
            background: canProceed ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
            color: canProceed ? 'white' : 'var(--color-text-tertiary)',
            border: 'none', borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
            cursor: canProceed ? 'pointer' : 'default',
          }}>
            Next <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
