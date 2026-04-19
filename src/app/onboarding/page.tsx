'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, FileText, Headphones, Video, Gamepad2 } from 'lucide-react';

const ROLES = [
  'I create courses for my company or organization',
  'I evaluate tooling and technology or am the decision-maker for this tool',
  'I am a consultant or freelancer who creates courses for clients',
  'I am a student or recent grad interested in creating courses',
  'Other',
];

const AUDIENCES = [
  'I create courses for the entire company',
  'Human Resources',
  'Sales, Customer Success, Customer Support',
  'Marketing',
  'External partners and vendors',
  'Operations',
  'Engineering, Product, Design',
];

const LEARNER_COUNTS = [
  '300 or less',
  '301 - 1,000',
  '1,001 - 5,000',
  '5,001 - 10,000',
  '10,001+',
];

const MODULES = [
  { id: 'training', label: 'Training Center', desc: 'Courses, Learning Paths, and Assessments', icon: BookOpen, defaultOn: true },
  { id: 'docs', label: 'Documents / Knowledgebase', desc: 'RAG document library with AI chat', icon: FileText, defaultOn: true },
  { id: 'mentors', label: 'Mentors', desc: 'Audio AI agents as mentors', icon: Headphones, defaultOn: false },
  { id: 'peerReview', label: 'Peer Review', desc: 'Vision AI video avatar interviews', icon: Video, defaultOn: false },
  { id: 'simulations', label: 'Simulations', desc: 'AI-generated drills and minigames', icon: Gamepad2, defaultOn: false },
];

const TOTAL_STEPS = 5;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedAudiences, setSelectedAudiences] = useState<Set<string>>(new Set());
  const [selectedCount, setSelectedCount] = useState<string | null>(null);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [enabledModules, setEnabledModules] = useState<Set<string>>(new Set(['training', 'docs']));

  const toggleAudience = (a: string) => {
    setSelectedAudiences((prev) => {
      const next = new Set(prev);
      if (next.has(a)) next.delete(a);
      else next.add(a);
      return next;
    });
  };

  const toggleModule = (id: string) => {
    setEnabledModules((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleContinue = () => {
    if (step < TOTAL_STEPS) setStep(step + 1);
    else router.push('/');
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const btnPrimary: React.CSSProperties = {
    flex: 1, height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
    background: 'var(--color-text-primary)', border: 'none', borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)',
    color: 'var(--color-text-on-primary)', cursor: 'pointer',
  };

  const btnSecondary: React.CSSProperties = {
    flex: 1, height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
    background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
    fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', cursor: 'pointer',
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--color-bg-secondary)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative */}
      <svg style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none', opacity: 0.15 }} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path d="M-50 450 Q200 200 400 350 Q600 500 800 300 Q1000 100 1200 250 Q1400 400 1500 200" fill="none" stroke="var(--color-text-primary)" strokeWidth="2" />
        <circle cx="100" cy="300" r="4" fill="var(--color-text-tertiary)" />
        <circle cx="350" cy="250" r="3" fill="var(--color-text-tertiary)" />
        <rect x="1200" y="350" width="8" height="8" fill="var(--color-primary)" transform="rotate(45 1204 354)" />
        <rect x="1250" y="300" width="12" height="12" rx="2" fill="var(--color-cyan)" transform="rotate(15 1256 306)" />
      </svg>

      {/* Logo */}
      <div style={{ marginTop: 'var(--space-10)', marginBottom: 'var(--space-8)', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-lg)', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-on-primary)', fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-lg)' }}>
            t
          </div>
          <span style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', letterSpacing: '-0.5px' }}>
            trenning
          </span>
        </div>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-5)', zIndex: 1 }}>
        {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((s) => (
          <div key={s} style={{
            width: s <= step ? '32px' : '8px', height: '8px',
            borderRadius: 'var(--radius-full)',
            background: s <= step ? 'var(--color-primary)' : 'var(--color-border)',
            transition: 'all var(--transition-default)',
          }} />
        ))}
      </div>

      {/* Card */}
      <div style={{
        width: step === 5 ? '560px' : '480px', maxWidth: '90vw',
        background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-lg)', padding: 'var(--space-8)', zIndex: 1, marginBottom: 'var(--space-10)',
      }}>
        {/* Step 1: Welcome */}
        {step === 1 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '120px', height: '120px', margin: '0 auto var(--space-6)', borderRadius: 'var(--radius-full)', background: 'var(--color-bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '30px', height: '30px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)' }} />
              </div>
            </div>
            <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-3)' }}>Welcome to Trenning</h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)', margin: '0 0 var(--space-6)' }}>
              You&apos;ve successfully started your free trial! Before diving in, please answer a few questions to help us tailor your experience.
            </p>
            <button type="button" onClick={handleContinue} style={{ ...btnPrimary, width: '100%' }}>Start creating with AI</button>
          </div>
        )}

        {/* Step 2: Role */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>What best describes your role?</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
              {ROLES.map((role) => (
                <label key={role} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', cursor: 'pointer', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-relaxed)' }}>
                  <input type="radio" name="role" checked={selectedRole === role} onChange={() => setSelectedRole(role)} style={{ marginTop: '3px', accentColor: 'var(--color-text-primary)' }} />
                  {role}
                </label>
              ))}
            </div>
            <button type="button" onClick={handleContinue} style={{ ...btnPrimary, width: '100%' }}>Continue <ArrowRight size={16} /></button>
          </div>
        )}

        {/* Step 3: Audience */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>Who do you create courses for?</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
              {AUDIENCES.map((audience) => (
                <label key={audience} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', cursor: 'pointer', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', lineHeight: 'var(--line-height-relaxed)' }}>
                  <input type="checkbox" checked={selectedAudiences.has(audience)} onChange={() => toggleAudience(audience)} style={{ marginTop: '3px', accentColor: 'var(--color-text-primary)' }} />
                  {audience}
                </label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <button type="button" onClick={handleBack} style={btnSecondary}><ArrowLeft size={16} /> Go Back</button>
              <button type="button" onClick={handleContinue} style={btnPrimary}>Continue <ArrowRight size={16} /></button>
            </div>
          </div>
        )}

        {/* Step 4: Learner count */}
        {step === 4 && (
          <div>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-5)' }}>How many potential learners will your company&apos;s courses reach?</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
              {LEARNER_COUNTS.map((count) => (
                <label key={count} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', cursor: 'pointer', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                  <input type="radio" name="learnerCount" checked={selectedCount === count} onChange={() => setSelectedCount(count)} style={{ accentColor: 'var(--color-text-primary)' }} />
                  {count}
                </label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <button type="button" onClick={handleBack} style={btnSecondary}><ArrowLeft size={16} /> Go Back</button>
              <button type="button" onClick={handleContinue} style={btnPrimary}>Continue <ArrowRight size={16} /></button>
            </div>
          </div>
        )}

        {/* Step 5: First Project Setup */}
        {step === 5 && (
          <div>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>Create your first project</h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-5)' }}>
              Projects organize all your training content. You can create more later.
            </p>

            <div style={{ marginBottom: 'var(--space-4)' }}>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Project Name</label>
              <input type="text" placeholder="e.g., Sales Onboarding 2024" value={projectName} onChange={(e) => setProjectName(e.target.value)} style={{
                width: '100%', height: '44px', padding: '0 var(--space-4)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none',
              }} />
            </div>

            <div style={{ marginBottom: 'var(--space-5)' }}>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>Description (optional)</label>
              <textarea placeholder="What is this project about?" value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} style={{
                width: '100%', height: '70px', padding: 'var(--space-3) var(--space-4)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', background: 'var(--color-bg-primary)', outline: 'none', resize: 'vertical', fontFamily: 'inherit',
              }} />
            </div>

            <div style={{ marginBottom: 'var(--space-6)' }}>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>Which modules do you want to enable?</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const isEnabled = enabledModules.has(mod.id);
                  return (
                    <button key={mod.id} type="button" onClick={() => toggleModule(mod.id)} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                      padding: 'var(--space-3) var(--space-4)',
                      background: isEnabled ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                      border: isEnabled ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-lg)', cursor: 'pointer', textAlign: 'left',
                    }}>
                      <Icon size={18} style={{ color: isEnabled ? 'var(--color-primary)' : 'var(--color-text-tertiary)', flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-text-primary)' }}>{mod.label}</div>
                        <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{mod.desc}</div>
                      </div>
                      <div style={{
                        width: '18px', height: '18px', borderRadius: 'var(--radius-sm)',
                        border: isEnabled ? 'none' : '2px solid var(--color-border)',
                        background: isEnabled ? 'var(--color-primary)' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        {isEnabled && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <button type="button" onClick={handleBack} style={btnSecondary}><ArrowLeft size={16} /> Go Back</button>
              <button type="button" onClick={handleContinue} disabled={!projectName.trim()} style={{
                ...btnPrimary,
                background: projectName.trim() ? 'var(--color-primary)' : 'var(--color-border)',
                cursor: projectName.trim() ? 'pointer' : 'not-allowed',
              }}>
                Create Project & Get Started
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ position: 'fixed', bottom: 'var(--space-4)', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', zIndex: 1 }}>
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>© 2024 Trenning Global Inc.</span>
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Terms</span>
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Privacy</span>
      </div>
    </div>
  );
}
