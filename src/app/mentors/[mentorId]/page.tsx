'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Star, Briefcase, MessageSquare, Globe, MapPin, Clock, BadgeCheck, Heart, Send, Zap, Calendar, Check } from 'lucide-react';
import Avatar from '@/components/shared/Avatar';
import Modal from '@/components/shared/Modal';
import { MOCK_MENTORS } from '@/lib/mentors/constants';
import type { SessionType } from '@/lib/mentors/types';

export default function MentorProfilePage({ params }: { params: Promise<{ mentorId: string }> }) {
  const { mentorId } = use(params);
  const mentor = MOCK_MENTORS.find((m) => m.id === mentorId) || MOCK_MENTORS[0];
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [sessionType, setSessionType] = useState<SessionType | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [contextText, setContextText] = useState('');

  const slots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];
  const dates = ['Mon Apr 7', 'Tue Apr 8', 'Wed Apr 9', 'Thu Apr 10'];

  const handleBookingNext = () => {
    if (bookingStep < 3) setBookingStep(bookingStep + 1);
    else {
      // Confirm
      alert('Session booked successfully!');
      setBookingOpen(false);
      setBookingStep(1);
      setSessionType(null);
      setSelectedSlot(null);
      setContextText('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Back Link */}
      <Link href="/mentors" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: 'var(--font-size-sm)' }}>
        <ArrowLeft size={16} /> Back to mentors
      </Link>

      {/* Hero Section */}
      <div style={{
        background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)', overflow: 'hidden',
      }}>
        {/* Cover */}
        <div style={{ height: '120px', background: mentor.coverColor }} />

        {/* Body */}
        <div style={{ padding: 'var(--space-5)', display: 'flex', alignItems: 'flex-start', gap: 'var(--space-5)', position: 'relative' }}>
          {/* Avatar */}
          <div style={{ marginTop: '-60px', border: '4px solid var(--color-bg-primary)', borderRadius: 'var(--radius-full)', flexShrink: 0 }}>
            <Avatar size={100} initials={mentor.initials} color={mentor.avatarColor} />
          </div>

          {/* Info */}
          <div style={{ flex: 1, paddingTop: 'var(--space-2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', margin: 0 }}>
                {mentor.name}
              </h1>
              {mentor.isVerified && <BadgeCheck size={20} style={{ color: 'var(--color-primary)' }} />}
            </div>
            <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', margin: 0, marginTop: 'var(--space-1)' }}>
              {mentor.title}
            </p>

            {/* Quick stats */}
            <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-3)', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <Star size={14} fill="var(--color-amber)" stroke="var(--color-amber)" />
                <strong>{mentor.rating}</strong> ({mentor.reviewCount} reviews)
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <Briefcase size={14} /> {mentor.yearsExperience} years
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <MessageSquare size={14} /> {mentor.totalSessions} sessions
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <MapPin size={14} /> {mentor.location}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                <Clock size={14} /> Replies in {mentor.responseTimeHours}h
              </span>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-4)' }}>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                  padding: 'var(--space-3) var(--space-5)',
                  background: 'var(--color-primary)', color: 'white',
                  border: 'none', borderRadius: 'var(--radius-lg)',
                  fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
                  cursor: 'pointer',
                }}
              >
                <Calendar size={16} /> Book Session
              </button>
              <button type="button" style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-3) var(--space-5)',
                background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)',
                cursor: 'pointer',
              }}>
                <Send size={16} /> Message
              </button>
              <button type="button" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '40px', height: '40px',
                background: 'var(--color-bg-primary)', color: 'var(--color-text-secondary)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
              }}>
                <Heart size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)', alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* About */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>About</h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
              {mentor.bio}
            </p>
          </div>

          {/* Expertise */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>Expertise</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {mentor.expertise.map((skill) => (
                <span key={skill} style={{
                  padding: '4px 12px', background: 'var(--color-primary-light)',
                  color: 'var(--color-primary)', borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)' }}>Experience</h3>
            {mentor.experience.map((exp, i) => (
              <div key={i} style={{
                display: 'flex', gap: 'var(--space-3)',
                paddingBottom: 'var(--space-3)',
                borderBottom: i < mentor.experience.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                marginBottom: i < mentor.experience.length - 1 ? 'var(--space-3)' : 0,
              }}>
                <div style={{
                  width: '40px', height: '40px',
                  background: 'var(--color-bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Briefcase size={18} style={{ color: 'var(--color-text-secondary)' }} />
                </div>
                <div>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                    {exp.role}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                    {exp.company}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>
                    {exp.startYear} - {exp.isCurrent ? 'Present' : exp.endYear}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Reviews */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', margin: 0 }}>
                Reviews ({mentor.reviewCount})
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={16} fill="var(--color-amber)" stroke="var(--color-amber)" />
                <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)' }}>{mentor.rating}</span>
              </div>
            </div>
            {mentor.reviews.length > 0 ? mentor.reviews.map((review, i) => (
              <div key={review.id} style={{
                display: 'flex', gap: 'var(--space-3)',
                paddingBottom: 'var(--space-4)',
                borderBottom: i < mentor.reviews.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                marginBottom: i < mentor.reviews.length - 1 ? 'var(--space-4)' : 0,
              }}>
                <Avatar size={36} initials={review.reviewerInitials} color={review.reviewerColor} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>
                      {review.reviewerName}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{review.date}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '2px', marginTop: '2px' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill={s <= review.rating ? 'var(--color-amber)' : 'none'} stroke={s <= review.rating ? 'var(--color-amber)' : 'var(--color-border)'} />
                    ))}
                  </div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 'var(--space-2) 0 0', lineHeight: 1.5 }}>
                    {review.text}
                  </p>
                </div>
              </div>
            )) : (
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', margin: 0 }}>No reviews yet</p>
            )}
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', position: 'sticky', top: 'var(--space-6)' }}>
          {/* Pricing */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>Pricing</h3>

            {mentor.freeIntro && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                padding: 'var(--space-3)', marginBottom: 'var(--space-3)',
                background: '#D1FAE5', borderRadius: 'var(--radius-lg)',
              }}>
                <Zap size={16} style={{ color: 'var(--color-green)' }} />
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-green)' }}>
                  Free 15-min intro session
                </span>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div style={{
                padding: 'var(--space-3)', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Quick Chat (30 min)</span>
                  <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)' }}>${mentor.pricing.quickChat.price}</span>
                </div>
              </div>
              <div style={{
                padding: 'var(--space-3)', border: '2px solid var(--color-primary)',
                background: 'var(--color-primary-light)', borderRadius: 'var(--radius-lg)',
                position: 'relative',
              }}>
                <span style={{
                  position: 'absolute', top: '-8px', right: '12px',
                  background: 'var(--color-primary)', color: 'white',
                  fontSize: '10px', fontWeight: 'var(--font-weight-bold)',
                  padding: '2px 8px', borderRadius: 'var(--radius-full)',
                }}>POPULAR</span>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Deep Dive (60 min)</span>
                  <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>${mentor.pricing.deepDive.price}</span>
                </div>
              </div>
              {mentor.pricing.subscription && (
                <div style={{
                  padding: 'var(--space-3)', border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Monthly Plan</span>
                    <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)' }}>${mentor.pricing.subscription.monthlyPrice}/mo</span>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>
                    {mentor.pricing.subscription.sessionsPerMonth} sessions/month
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Languages */}
          <div style={{ background: 'var(--color-bg-primary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)' }}>Languages</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {mentor.languages.map((lang) => (
                <div key={lang} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <Globe size={14} style={{ color: 'var(--color-text-tertiary)' }} />
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{lang}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal open={bookingOpen} onClose={() => { setBookingOpen(false); setBookingStep(1); }} title={`Book a session with ${mentor.name}`} width="540px">
        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: s < 3 ? 1 : 'none', gap: 'var(--space-2)' }}>
              <div style={{
                width: '28px', height: '28px',
                borderRadius: 'var(--radius-full)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: s <= bookingStep ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                color: s <= bookingStep ? 'white' : 'var(--color-text-tertiary)',
                fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)',
              }}>
                {s < bookingStep ? <Check size={14} /> : s}
              </div>
              {s < 3 && <div style={{ flex: 1, height: '2px', background: s < bookingStep ? 'var(--color-primary)' : 'var(--color-border)' }} />}
            </div>
          ))}
        </div>

        {/* Step 1: Type */}
        {bookingStep === 1 && (
          <div>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>Select session type</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {[
                { value: 'quick_chat' as SessionType, label: 'Quick Chat', duration: 30, price: mentor.pricing.quickChat.price, desc: 'Quick advice on a single topic' },
                { value: 'deep_dive' as SessionType, label: 'Deep Dive', duration: 60, price: mentor.pricing.deepDive.price, desc: 'Comprehensive coaching session', popular: true },
              ].map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setSessionType(type.value)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'var(--space-4)',
                    background: sessionType === type.value ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    border: '2px solid', borderColor: sessionType === type.value ? 'var(--color-primary)' : 'var(--color-border)',
                    borderRadius: 'var(--radius-lg)', cursor: 'pointer', textAlign: 'left',
                    position: 'relative',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-primary)' }}>{type.label}</div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{type.duration} min · {type.desc}</div>
                  </div>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>${type.price}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Date/Time */}
        {bookingStep === 2 && (
          <div>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>Select date & time</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              {dates.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedSlot(d)}
                  style={{
                    padding: 'var(--space-3)', textAlign: 'center',
                    background: selectedSlot === d ? 'var(--color-primary-light)' : 'var(--color-bg-primary)',
                    border: '1px solid', borderColor: selectedSlot === d ? 'var(--color-primary)' : 'var(--color-border)',
                    borderRadius: 'var(--radius-lg)', cursor: 'pointer',
                    fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-medium)',
                    color: selectedSlot === d ? 'var(--color-primary)' : 'var(--color-text-primary)',
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)' }}>
              {slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  style={{
                    padding: 'var(--space-2)', textAlign: 'center',
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)', cursor: 'pointer',
                    fontSize: 'var(--font-size-xs)',
                  }}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Context */}
        {bookingStep === 3 && (
          <div>
            <h3 style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>Tell {mentor.name} about your goals</h3>
            <textarea
              value={contextText}
              onChange={(e) => setContextText(e.target.value)}
              placeholder="What would you like to discuss? Share any context that will help your mentor prepare..."
              rows={6}
              style={{
                width: '100%', padding: 'var(--space-3)',
                border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--font-size-sm)', fontFamily: 'var(--font-family)',
                resize: 'vertical', outline: 'none',
              }}
            />
          </div>
        )}

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-5)' }}>
          <button
            type="button"
            onClick={() => bookingStep > 1 ? setBookingStep(bookingStep - 1) : setBookingOpen(false)}
            style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', cursor: 'pointer',
            }}
          >
            {bookingStep === 1 ? 'Cancel' : 'Back'}
          </button>
          <button
            type="button"
            onClick={handleBookingNext}
            disabled={(bookingStep === 1 && !sessionType) || (bookingStep === 2 && !selectedSlot)}
            style={{
              padding: 'var(--space-3) var(--space-5)',
              background: ((bookingStep === 1 && !sessionType) || (bookingStep === 2 && !selectedSlot)) ? 'var(--color-bg-tertiary)' : 'var(--color-primary)',
              color: ((bookingStep === 1 && !sessionType) || (bookingStep === 2 && !selectedSlot)) ? 'var(--color-text-tertiary)' : 'white',
              border: 'none', borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)',
              cursor: 'pointer',
            }}
          >
            {bookingStep === 3 ? 'Confirm Booking' : 'Continue'}
          </button>
        </div>
      </Modal>
    </div>
  );
}
