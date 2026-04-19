'use client';

import Link from 'next/link';
import { Star, MessageSquare, Briefcase, Globe, BadgeCheck, Zap } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import type { Mentor } from '@/lib/mentors/types';

export default function MentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <Link href={`/mentors/${mentor.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div
        style={{
          background: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          transition: 'all var(--transition-fast)',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-primary)';
          e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-border)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* Cover */}
        <div style={{ height: '70px', background: mentor.coverColor, position: 'relative' }}>
          {mentor.isAvailableNow && (
            <span style={{
              position: 'absolute', top: 'var(--space-2)', right: 'var(--space-2)',
              padding: '3px 8px', background: 'rgba(255,255,255,0.95)',
              borderRadius: 'var(--radius-full)', fontSize: '10px',
              fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-green)',
              display: 'flex', alignItems: 'center', gap: '4px',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-green)' }} />
              Available
            </span>
          )}
        </div>

        {/* Body */}
        <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', flex: 1, position: 'relative' }}>
          {/* Avatar (overlapping) */}
          <div style={{ position: 'absolute', top: '-30px', left: 'var(--space-4)', border: '3px solid var(--color-bg-primary)', borderRadius: 'var(--radius-full)' }}>
            <Avatar size={56} initials={mentor.initials} color={mentor.avatarColor} />
          </div>

          {/* Spacing for avatar */}
          <div style={{ height: '32px' }} />

          {/* Name + Verified */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {mentor.name}
              </span>
              {mentor.isVerified && <BadgeCheck size={14} style={{ color: 'var(--color-primary)' }} />}
            </div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              {mentor.title}
            </div>
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star size={14} fill="var(--color-amber)" stroke="var(--color-amber)" />
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                {mentor.rating}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>
                ({mentor.reviewCount})
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Briefcase size={12} style={{ color: 'var(--color-text-tertiary)' }} />
              <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{mentor.yearsExperience}y</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MessageSquare size={12} style={{ color: 'var(--color-text-tertiary)' }} />
              <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{mentor.totalSessions}</span>
            </div>
          </div>

          {/* Bio */}
          <p style={{
            fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)',
            margin: 0, lineHeight: 1.5, flex: 1,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {mentor.shortBio}
          </p>

          {/* Skills */}
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {mentor.expertise.slice(0, 3).map((skill) => (
              <span key={skill} style={{
                padding: '2px 8px', background: 'var(--color-bg-tertiary)',
                borderRadius: 'var(--radius-sm)', fontSize: '10px',
                color: 'var(--color-text-secondary)', fontWeight: 'var(--font-weight-medium)',
              }}>
                {skill}
              </span>
            ))}
            {mentor.expertise.length > 3 && (
              <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)' }}>+{mentor.expertise.length - 3}</span>
            )}
          </div>

          {/* Footer */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border-subtle)',
          }}>
            <div>
              <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>
                ${mentor.pricing.deepDive.price}
                <span style={{ fontSize: '11px', fontWeight: 'var(--font-weight-regular)', color: 'var(--color-text-tertiary)' }}>/hr</span>
              </div>
              {mentor.freeIntro && (
                <div style={{ fontSize: '10px', color: 'var(--color-green)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <Zap size={10} /> Free intro
                </div>
              )}
            </div>
            <button
              type="button"
              style={{
                padding: '6px 14px', background: 'var(--color-primary)', color: 'white',
                border: 'none', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
                cursor: 'pointer',
              }}
            >
              View Profile
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
