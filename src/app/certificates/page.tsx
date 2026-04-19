'use client';

import { useState } from 'react';
import {
  Award, Download, Share2, Search, Filter, CheckCircle2,
  Clock, Sparkles, Trophy, Target, Flame, Star, BookOpen,
} from 'lucide-react';
import NavigationTabs from '@/components/shared/NavigationTabs';

// ─── Mock data ────────────────────────────────────────────────

interface Certificate {
  id: string;
  title: string;
  pathTitle: string;
  issuedAt: string;
  hours: number;
  credentialId: string;
  category: string;
  emoji: string;
  cover: string;
  issuer: string;
  expiresAt?: string;
}

const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    title: 'AI Literacy for Educators',
    pathTitle: 'Become an AI-Literate Educator',
    issuedAt: '2026-03-22',
    hours: 32,
    credentialId: 'TRX-2026-AIE-00142',
    category: 'AI in Education',
    emoji: '🤖',
    cover: 'linear-gradient(135deg, #6466E9 0%, #CA48A5 100%)',
    issuer: 'Trenning Academy',
  },
  {
    id: 'cert-2',
    title: 'Modern Assessment Design',
    pathTitle: 'Assessment Design Mastery',
    issuedAt: '2026-02-14',
    hours: 18,
    credentialId: 'TRX-2026-MAD-00089',
    category: 'Pedagogy',
    emoji: '📝',
    cover: 'linear-gradient(135deg, #57A9DC 0%, #66C1BC 100%)',
    issuer: 'Trenning Academy',
  },
  {
    id: 'cert-3',
    title: 'GDPR & Data Privacy',
    pathTitle: 'GDPR Compliance Path',
    issuedAt: '2026-01-08',
    hours: 4,
    credentialId: 'TRX-2026-GDPR-04201',
    category: 'Compliance',
    emoji: '⚖️',
    cover: 'linear-gradient(135deg, #DC4838 0%, #F3B33E 100%)',
    issuer: 'Trenning Academy',
    expiresAt: '2027-01-08',
  },
  {
    id: 'cert-4',
    title: 'Classroom Management Essentials',
    pathTitle: 'New Teacher Foundation',
    issuedAt: '2025-11-30',
    hours: 12,
    credentialId: 'TRX-2025-CMG-00321',
    category: 'Pedagogy',
    emoji: '👩‍🏫',
    cover: 'linear-gradient(135deg, #64D990 0%, #57A9DC 100%)',
    issuer: 'Trenning Academy',
  },
];

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  earned: boolean;
  earnedAt?: string;
  category: 'streak' | 'mastery' | 'community' | 'milestone';
}

const BADGES: Badge[] = [
  { id: 'b1', name: 'First Steps', description: 'Complete your first lesson', icon: Star, color: 'var(--color-amber)', earned: true, earnedAt: '2025-11-15', category: 'milestone' },
  { id: 'b2', name: 'Week Warrior', description: '7-day learning streak', icon: Flame, color: 'var(--color-red)', earned: true, earnedAt: '2025-11-22', category: 'streak' },
  { id: 'b3', name: 'Quiz Master', description: 'Score 100% on a quiz', icon: Trophy, color: 'var(--color-amber)', earned: true, earnedAt: '2025-12-03', category: 'mastery' },
  { id: 'b4', name: 'Path Pioneer', description: 'Complete your first learning path', icon: Award, color: 'var(--color-primary)', earned: true, earnedAt: '2025-11-30', category: 'milestone' },
  { id: 'b5', name: 'Night Owl', description: 'Learn 5 lessons after 10 PM', icon: Sparkles, color: 'var(--color-magenta)', earned: true, earnedAt: '2026-01-12', category: 'streak' },
  { id: 'b6', name: 'Century Club', description: 'Spend 100+ hours learning', icon: Clock, color: 'var(--color-cyan)', earned: true, earnedAt: '2026-03-01', category: 'milestone' },
  { id: 'b7', name: 'Mentor Mentee', description: 'Complete 3 mentor sessions', icon: Target, color: 'var(--color-green)', earned: false, category: 'community' },
  { id: 'b8', name: 'Marathon Learner', description: 'Complete 5 paths', icon: Award, color: 'var(--color-primary)', earned: false, category: 'milestone' },
  { id: 'b9', name: 'Helping Hand', description: 'Answer 10 peer questions', icon: CheckCircle2, color: 'var(--color-green)', earned: false, category: 'community' },
  { id: 'b10', name: 'Perfect Month', description: '30-day streak', icon: Flame, color: 'var(--color-red)', earned: false, category: 'streak' },
  { id: 'b11', name: 'Skill Specialist', description: 'Score 90%+ in any skill dimension', icon: Trophy, color: 'var(--color-amber)', earned: false, category: 'mastery' },
  { id: 'b12', name: 'Cohort Champion', description: 'Finish a cohort path top 10%', icon: Star, color: 'var(--color-magenta)', earned: false, category: 'community' },
];

const TABS = ['Certificates', 'Badges', 'Achievements'];
const BADGE_FILTERS = ['All', 'Streak', 'Mastery', 'Community', 'Milestone'];

export default function CertificatesPage() {
  const [activeTab, setActiveTab] = useState('Certificates');
  const [searchQuery, setSearchQuery] = useState('');
  const [badgeFilter, setBadgeFilter] = useState('All');
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);

  const totalHours = CERTIFICATES.reduce((s, c) => s + c.hours, 0);
  const earnedBadges = BADGES.filter((b) => b.earned).length;
  const xp = earnedBadges * 250;
  const level = Math.floor(xp / 500) + 1;
  const xpInLevel = xp % 500;

  const filteredCerts = CERTIFICATES.filter((c) =>
    !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBadges = BADGES.filter((b) => badgeFilter === 'All' || b.category === badgeFilter.toLowerCase());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
          Certificates & Achievements
        </h1>
        <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
          Showcase your earned credentials and track your growth
        </p>
      </div>

      {/* Hero stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)',
      }}>
        <HeroStat icon={Award} label="Certificates" value={CERTIFICATES.length} color="var(--color-primary)" />
        <HeroStat icon={Trophy} label="Badges Earned" value={`${earnedBadges} of ${BADGES.length}`} color="var(--color-amber)" />
        <HeroStat icon={Clock} label="Hours Certified" value={`${totalHours}h`} color="var(--color-cyan)" />
        <HeroStat icon={Sparkles} label="Level" value={`Lv. ${level}`} color="var(--color-magenta)" subtitle={`${xpInLevel}/500 XP`} progress={xpInLevel / 500 * 100} />
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <NavigationTabs tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
        {activeTab === 'Certificates' && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-primary)',
          }}>
            <Search size={14} style={{ color: 'var(--color-text-tertiary)' }} />
            <input
              type="text"
              placeholder="Search certificates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none', outline: 'none', background: 'transparent',
                fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', width: '220px',
              }}
            />
          </div>
        )}
      </div>

      {/* Certificates Tab */}
      {activeTab === 'Certificates' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
          {filteredCerts.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} onClick={() => setPreviewCert(cert)} />
          ))}
        </div>
      )}

      {/* Badges Tab */}
      {activeTab === 'Badges' && (
        <>
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            {BADGE_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setBadgeFilter(f)}
                style={{
                  padding: 'var(--space-2) var(--space-4)',
                  background: badgeFilter === f ? 'var(--color-primary)' : 'var(--color-bg-primary)',
                  color: badgeFilter === f ? 'white' : 'var(--color-text-secondary)',
                  border: '1px solid ' + (badgeFilter === f ? 'var(--color-primary)' : 'var(--color-border)'),
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'var(--font-weight-semibold)',
                  cursor: 'pointer',
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
            {filteredBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </>
      )}

      {/* Achievements Tab */}
      {activeTab === 'Achievements' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {[
            { date: '2026-03-22', title: 'Completed AI Literacy for Educators path', detail: 'Earned certificate · 32 hours invested', icon: Award, color: 'var(--color-primary)' },
            { date: '2026-03-01', title: 'Reached Level 6', detail: '1500 XP earned · 6 badges unlocked', icon: Sparkles, color: 'var(--color-magenta)' },
            { date: '2026-02-14', title: 'Completed Assessment Design Mastery', detail: 'Earned certificate · Average quiz score: 92%', icon: Award, color: 'var(--color-cyan)' },
            { date: '2026-01-12', title: 'Earned Night Owl badge', detail: 'Completed 5 lessons after 10 PM', icon: Trophy, color: 'var(--color-amber)' },
            { date: '2026-01-08', title: 'Completed GDPR Compliance', detail: 'Required training fulfilled', icon: CheckCircle2, color: 'var(--color-green)' },
            { date: '2025-12-03', title: 'Earned Quiz Master badge', detail: 'Scored 100% on the Pedagogy fundamentals quiz', icon: Trophy, color: 'var(--color-amber)' },
            { date: '2025-11-30', title: 'Completed your first learning path', detail: 'New Teacher Foundation · 12 hours invested', icon: Award, color: 'var(--color-primary)' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
                padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: 'var(--radius-lg)',
                  background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={20} style={{ color: item.color }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{item.title}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{item.detail}</div>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', whiteSpace: 'nowrap' }}>
                  {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Preview modal */}
      {previewCert && <CertificatePreviewModal cert={previewCert} onClose={() => setPreviewCert(null)} />}
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────

function HeroStat({ icon: Icon, label, value, color, subtitle, progress }: any) {
  return (
    <div style={{
      padding: 'var(--space-4)', background: 'var(--color-bg-primary)',
      border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: 'var(--radius-lg)',
          background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} style={{ color }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: 1 }}>{value}</div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{label}</div>
        </div>
      </div>
      {subtitle && (
        <>
          <div style={{ height: '4px', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-full)', marginTop: 'var(--space-3)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: color }} />
          </div>
          <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>{subtitle}</div>
        </>
      )}
    </div>
  );
}

function CertificateCard({ cert, onClick }: { cert: Certificate; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        cursor: 'pointer',
        textAlign: 'left',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        transition: 'all var(--transition-fast)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-primary)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Preview */}
      <div style={{
        height: '160px',
        background: cert.cover,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-4)',
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          position: 'relative',
        }}>
          <div style={{ fontSize: '28px' }}>{cert.emoji}</div>
          <div style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)' }}>
            Certificate of Completion
          </div>
          <div style={{ fontSize: '11px', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', textAlign: 'center', maxWidth: '80%' }}>
            {cert.title}
          </div>
          <div style={{ fontSize: '8px', color: 'var(--color-text-tertiary)' }}>
            {cert.issuer}
          </div>
        </div>
        <div style={{
          position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)',
          padding: '3px 8px', background: 'rgba(255,255,255,0.95)',
          borderRadius: 'var(--radius-full)', fontSize: '9px', fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '3px',
        }}>
          <CheckCircle2 size={10} style={{ color: 'var(--color-green)' }} /> Verified
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', flex: 1 }}>
        <div style={{ fontSize: '10px', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {cert.category}
        </div>
        <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>
          {cert.title}
        </h3>
        <div style={{ display: 'flex', gap: 'var(--space-3)', fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-1)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={11} /> {cert.hours}h
          </span>
          <span>{new Date(cert.issuedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>
    </button>
  );
}

function BadgeCard({ badge }: { badge: Badge }) {
  const Icon = badge.icon;
  return (
    <div style={{
      padding: 'var(--space-4)',
      background: 'var(--color-bg-primary)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-xl)',
      textAlign: 'center',
      opacity: badge.earned ? 1 : 0.5,
      filter: badge.earned ? 'none' : 'grayscale(100%)',
      transition: 'all var(--transition-fast)',
    }}>
      <div style={{
        width: '64px', height: '64px',
        borderRadius: 'var(--radius-full)',
        background: badge.earned ? `${badge.color}15` : 'var(--color-bg-tertiary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto var(--space-3)',
        border: `2px solid ${badge.earned ? badge.color : 'var(--color-border)'}`,
      }}>
        <Icon size={28} style={{ color: badge.earned ? badge.color : 'var(--color-text-tertiary)' }} fill={badge.earned ? badge.color : 'none'} />
      </div>
      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: '4px' }}>
        {badge.name}
      </div>
      <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', lineHeight: 1.4 }}>
        {badge.description}
      </div>
      {badge.earned && badge.earnedAt && (
        <div style={{ fontSize: '10px', color: 'var(--color-green)', fontWeight: 'var(--font-weight-semibold)', marginTop: 'var(--space-2)' }}>
          Earned {new Date(badge.earnedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </div>
      )}
    </div>
  );
}

function CertificatePreviewModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, padding: 'var(--space-6)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '760px', width: '100%',
          background: 'var(--color-bg-primary)',
          borderRadius: 'var(--radius-2xl)',
          overflow: 'hidden',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Certificate render */}
        <div style={{
          padding: 'var(--space-8)',
          background: cert.cover,
        }}>
          <div style={{
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-8)',
            textAlign: 'center',
            border: '8px double rgba(0,0,0,0.08)',
          }}>
            <div style={{ fontSize: '48px', marginBottom: 'var(--space-3)' }}>{cert.emoji}</div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-text-tertiary)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-2)' }}>
              Certificate of Completion
            </div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
              This is to certify that
            </div>
            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)', fontFamily: 'serif' }}>
              Ricky Fischer
            </div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
              has successfully completed
            </div>
            <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-5)' }}>
              {cert.title}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 'var(--space-6)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border-subtle)' }}>
              <div>
                <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', letterSpacing: '0.1em' }}>Issued</div>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginTop: '2px' }}>
                  {new Date(cert.issuedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', letterSpacing: '0.1em' }}>Hours</div>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginTop: '2px' }}>{cert.hours} hours</div>
              </div>
              <div>
                <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', letterSpacing: '0.1em' }}>Credential ID</div>
                <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginTop: '2px', fontFamily: 'monospace' }}>{cert.credentialId}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ padding: 'var(--space-5)', display: 'flex', gap: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
          <button style={primaryBtn}>
            <Download size={14} /> Download PDF
          </button>
          <button style={secondaryBtn}>
            <Share2 size={14} /> Share to LinkedIn
          </button>
          <button style={secondaryBtn}>
            <CheckCircle2 size={14} /> Verify
          </button>
          <button style={{ ...secondaryBtn, marginLeft: 'auto' }} onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

const primaryBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
  padding: 'var(--space-3) var(--space-4)',
  background: 'var(--color-primary)', color: 'white',
  border: 'none', borderRadius: 'var(--radius-lg)',
  fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
  cursor: 'pointer',
};

const secondaryBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
  padding: 'var(--space-3) var(--space-4)',
  background: 'var(--color-bg-primary)', color: 'var(--color-text-secondary)',
  border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
  fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
  cursor: 'pointer',
};
