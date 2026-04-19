// Mentor Section — Constants & Mock Data

import type { Mentor, MentorshipSession, MentorshipRelationship } from './types';

export const MENTOR_CATEGORIES = [
  { value: 'design', label: 'Design', icon: '🎨' },
  { value: 'engineering', label: 'Engineering', icon: '⚙️' },
  { value: 'product', label: 'Product', icon: '📦' },
  { value: 'data', label: 'Data Science', icon: '📊' },
  { value: 'marketing', label: 'Marketing', icon: '📣' },
  { value: 'leadership', label: 'Leadership', icon: '👑' },
  { value: 'career', label: 'Career', icon: '🚀' },
  { value: 'sales', label: 'Sales', icon: '💼' },
];

export const MENTOR_SKILLS = [
  'UX Design', 'UI Design', 'Figma', 'Prototyping', 'User Research',
  'React', 'TypeScript', 'Next.js', 'Node.js', 'Python',
  'Product Strategy', 'Roadmapping', 'A/B Testing',
  'SQL', 'Machine Learning', 'Data Visualization',
  'Career Pivot', 'Interview Prep', 'Portfolio Review',
];

export const SESSION_TYPES = [
  { value: 'quick_chat', label: 'Quick Chat', duration: 30, description: 'Quick advice or single question' },
  { value: 'deep_dive', label: 'Deep Dive', duration: 60, description: 'Comprehensive coaching session' },
  { value: 'subscription', label: 'Monthly Plan', duration: 60, description: 'Recurring monthly mentorship' },
];

// ── MOCK MENTORS ────────────────────────────────────────────

export const MOCK_MENTORS: Mentor[] = [
  {
    id: 'm1', userId: 'u-sarah',
    name: 'Sarah Chen', initials: 'SC', avatarColor: 'var(--color-primary)',
    title: 'Senior UX Designer at Meta', company: 'Meta',
    location: 'San Francisco, CA', timezone: 'PST',
    languages: ['English', 'Mandarin'],
    bio: 'I\'m a Senior UX Designer at Meta with 8+ years designing consumer products used by billions. I specialize in helping designers level up their portfolios, prep for FAANG interviews, and navigate career transitions. My approach is practical, hands-on, and tailored to your specific goals.',
    shortBio: 'Helping designers level up portfolios & ace FAANG interviews',
    yearsExperience: 8,
    expertise: ['UX Design', 'Portfolio Review', 'Interview Prep', 'Figma', 'User Research'],
    categories: ['design', 'career'],
    pricing: {
      quickChat: { duration: 30, price: 25 },
      deepDive: { duration: 60, price: 50 },
      subscription: { monthlyPrice: 200, sessionsPerMonth: 4 },
    },
    rating: 4.9, reviewCount: 142, totalSessions: 287,
    responseTimeHours: 2, completionRate: 98,
    isFeatured: true, isAvailableNow: true, isVerified: true, status: 'active',
    coverColor: 'linear-gradient(135deg, #6466E9 0%, #584CE1 100%)',
    freeIntro: true,
    experience: [
      { company: 'Meta', role: 'Senior UX Designer', startYear: 2020, isCurrent: true },
      { company: 'Spotify', role: 'Product Designer', startYear: 2017, endYear: 2020, isCurrent: false },
      { company: 'Adobe', role: 'UX Designer', startYear: 2015, endYear: 2017, isCurrent: false },
    ],
    reviews: [
      { id: 'r1', reviewerName: 'Annette Black', reviewerInitials: 'AB', reviewerColor: 'var(--color-cyan)', rating: 5, text: 'Sarah completely transformed my portfolio. Got 3 interview offers within 2 weeks!', sessionType: 'deep_dive', date: '2 weeks ago' },
      { id: 'r2', reviewerName: 'Devon Ellis', reviewerInitials: 'DE', reviewerColor: 'var(--color-amber)', rating: 5, text: 'Best mentor I\'ve worked with. Practical, honest, and incredibly knowledgeable.', sessionType: 'subscription', date: '1 month ago' },
      { id: 'r3', reviewerName: 'Floyd Miles', reviewerInitials: 'FM', reviewerColor: 'var(--color-green)', rating: 5, text: 'Got my dream job at Google after just 4 sessions with Sarah!', sessionType: 'deep_dive', date: '2 months ago' },
    ],
    resources: [
      { type: 'course', title: 'Portfolio Mastery', icon: '📚' },
      { type: 'book', title: 'Don\'t Make Me Think', icon: '📖' },
      { type: 'video', title: 'Design Better Podcast', icon: '🎬' },
    ],
  },
  {
    id: 'm2', userId: 'u-marcus',
    name: 'Marcus Lee', initials: 'ML', avatarColor: 'var(--color-cyan)',
    title: 'Engineering Manager at Google', company: 'Google',
    location: 'Mountain View, CA', timezone: 'PST',
    languages: ['English', 'Korean'],
    bio: 'Engineering Manager at Google with 12 years of experience. I help engineers transition to leadership roles and prepare for system design interviews.',
    shortBio: 'Engineering leadership coach & system design expert',
    yearsExperience: 12,
    expertise: ['React', 'Node.js', 'System Design', 'Leadership', 'Career Pivot'],
    categories: ['engineering', 'leadership'],
    pricing: {
      quickChat: { duration: 30, price: 40 },
      deepDive: { duration: 60, price: 80 },
    },
    rating: 4.8, reviewCount: 89, totalSessions: 156,
    responseTimeHours: 4, completionRate: 95,
    isFeatured: true, isAvailableNow: false, isVerified: true, status: 'active',
    coverColor: 'linear-gradient(135deg, #57A9DC 0%, #66C1BC 100%)',
    freeIntro: true,
    experience: [
      { company: 'Google', role: 'Engineering Manager', startYear: 2019, isCurrent: true },
      { company: 'Uber', role: 'Senior SWE', startYear: 2016, endYear: 2019, isCurrent: false },
    ],
    reviews: [
      { id: 'r4', reviewerName: 'Kathryn Murphy', reviewerInitials: 'KM', reviewerColor: 'var(--color-magenta)', rating: 5, text: 'Marcus helped me crack the Google interview. His system design framework is gold.', sessionType: 'deep_dive', date: '3 weeks ago' },
    ],
    resources: [
      { type: 'book', title: 'Designing Data-Intensive Apps', icon: '📖' },
      { type: 'course', title: 'System Design Primer', icon: '📚' },
    ],
  },
  {
    id: 'm3', userId: 'u-priya',
    name: 'Priya Sharma', initials: 'PS', avatarColor: 'var(--color-magenta)',
    title: 'Product Manager at Stripe', company: 'Stripe',
    location: 'New York, NY', timezone: 'EST',
    languages: ['English', 'Hindi'],
    bio: 'PM at Stripe focused on developer products. I coach aspiring PMs through case interviews and product strategy.',
    shortBio: 'PM coach for case interviews & product strategy',
    yearsExperience: 6,
    expertise: ['Product Strategy', 'A/B Testing', 'Roadmapping', 'Interview Prep'],
    categories: ['product', 'career'],
    pricing: {
      quickChat: { duration: 30, price: 30 },
      deepDive: { duration: 60, price: 60 },
    },
    rating: 4.9, reviewCount: 67, totalSessions: 124,
    responseTimeHours: 3, completionRate: 99,
    isFeatured: true, isAvailableNow: true, isVerified: true, status: 'active',
    coverColor: 'linear-gradient(135deg, #CA48A5 0%, #6466E9 100%)',
    freeIntro: false,
    experience: [
      { company: 'Stripe', role: 'Product Manager', startYear: 2021, isCurrent: true },
      { company: 'Airbnb', role: 'APM', startYear: 2018, endYear: 2021, isCurrent: false },
    ],
    reviews: [],
    resources: [
      { type: 'book', title: 'Inspired by Marty Cagan', icon: '📖' },
    ],
  },
  {
    id: 'm4', userId: 'u-james',
    name: 'James Rodriguez', initials: 'JR', avatarColor: 'var(--color-green)',
    title: 'Lead Data Scientist at Netflix', company: 'Netflix',
    location: 'Los Angeles, CA', timezone: 'PST',
    languages: ['English', 'Spanish'],
    bio: 'Lead Data Scientist at Netflix specializing in recommendation systems and ML.',
    shortBio: 'ML & recommendation systems expert from Netflix',
    yearsExperience: 10,
    expertise: ['Machine Learning', 'Python', 'SQL', 'Data Visualization'],
    categories: ['data', 'engineering'],
    pricing: {
      quickChat: { duration: 30, price: 50 },
      deepDive: { duration: 60, price: 100 },
    },
    rating: 4.7, reviewCount: 45, totalSessions: 78,
    responseTimeHours: 6, completionRate: 92,
    isFeatured: false, isAvailableNow: false, isVerified: true, status: 'active',
    coverColor: 'linear-gradient(135deg, #64D990 0%, #57A9DC 100%)',
    freeIntro: true,
    experience: [
      { company: 'Netflix', role: 'Lead Data Scientist', startYear: 2018, isCurrent: true },
    ],
    reviews: [],
    resources: [],
  },
  {
    id: 'm5', userId: 'u-emma',
    name: 'Emma Watson', initials: 'EW', avatarColor: 'var(--color-amber)',
    title: 'Marketing Director at HubSpot', company: 'HubSpot',
    location: 'Boston, MA', timezone: 'EST',
    languages: ['English'],
    bio: 'Marketing Director with 9 years scaling B2B SaaS brands. I help marketers level up their growth strategies.',
    shortBio: 'B2B SaaS growth marketing strategist',
    yearsExperience: 9,
    expertise: ['Content Marketing', 'SEO', 'Growth Strategy', 'Brand'],
    categories: ['marketing'],
    pricing: {
      quickChat: { duration: 30, price: 35 },
      deepDive: { duration: 60, price: 70 },
    },
    rating: 4.8, reviewCount: 56, totalSessions: 98,
    responseTimeHours: 3, completionRate: 96,
    isFeatured: false, isAvailableNow: true, isVerified: true, status: 'active',
    coverColor: 'linear-gradient(135deg, #F3B33E 0%, #DC4838 100%)',
    freeIntro: true,
    experience: [
      { company: 'HubSpot', role: 'Marketing Director', startYear: 2020, isCurrent: true },
    ],
    reviews: [],
    resources: [],
  },
  {
    id: 'm6', userId: 'u-david',
    name: 'David Kim', initials: 'DK', avatarColor: 'var(--color-red)',
    title: 'Sales VP at Salesforce', company: 'Salesforce',
    location: 'Austin, TX', timezone: 'CST',
    languages: ['English'],
    bio: 'Sales VP with 15 years closing enterprise deals. I coach sales reps and aspiring leaders.',
    shortBio: 'Enterprise sales coach & negotiation expert',
    yearsExperience: 15,
    expertise: ['B2B Sales', 'Negotiation', 'Pitch Decks', 'Closing'],
    categories: ['sales', 'leadership'],
    pricing: {
      quickChat: { duration: 30, price: 45 },
      deepDive: { duration: 60, price: 90 },
    },
    rating: 4.9, reviewCount: 78, totalSessions: 134,
    responseTimeHours: 2, completionRate: 97,
    isFeatured: false, isAvailableNow: true, isVerified: true, status: 'active',
    coverColor: 'linear-gradient(135deg, #DC4838 0%, #F3B33E 100%)',
    freeIntro: false,
    experience: [
      { company: 'Salesforce', role: 'VP Sales', startYear: 2019, isCurrent: true },
    ],
    reviews: [],
    resources: [],
  },
];

// ── MOCK SESSIONS ──────────────────────────────────────────

export const MOCK_SESSIONS: MentorshipSession[] = [
  {
    id: 's1', mentorId: 'm1', mentorName: 'Sarah Chen', mentorInitials: 'SC', mentorColor: 'var(--color-primary)',
    menteeId: 'u-annette', menteeName: 'Annette Black', menteeInitials: 'AB', menteeColor: 'var(--color-cyan)',
    type: 'deep_dive', status: 'confirmed',
    scheduledStart: new Date(Date.now() + 2 * 3600 * 1000).toISOString(),
    durationMinutes: 60, topic: 'Portfolio Review',
    menteeContext: 'Looking for feedback on 3 case studies before applying to Meta',
    amountCharged: 50, createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 's2', mentorId: 'm1', mentorName: 'Sarah Chen', mentorInitials: 'SC', mentorColor: 'var(--color-primary)',
    menteeId: 'u-devon', menteeName: 'Devon Ellis', menteeInitials: 'DE', menteeColor: 'var(--color-amber)',
    type: 'quick_chat', status: 'confirmed',
    scheduledStart: new Date(Date.now() + 5 * 3600 * 1000).toISOString(),
    durationMinutes: 30, topic: 'Career Pivot',
    menteeContext: 'Thinking about moving from dev to design',
    amountCharged: 25, createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 's3', mentorId: 'm1', mentorName: 'Sarah Chen', mentorInitials: 'SC', mentorColor: 'var(--color-primary)',
    menteeId: 'u-kathryn', menteeName: 'Kathryn Murphy', menteeInitials: 'KM', menteeColor: 'var(--color-magenta)',
    type: 'deep_dive', status: 'requested',
    scheduledStart: new Date(Date.now() + 2 * 86400000).toISOString(),
    durationMinutes: 60, topic: 'Design Systems',
    menteeContext: 'Want to learn how to build a design system from scratch',
    amountCharged: 50, createdAt: new Date().toISOString(),
  },
];

// ── MOCK RELATIONSHIPS ─────────────────────────────────────

export const MOCK_RELATIONSHIPS: MentorshipRelationship[] = [
  {
    id: 'rel1',
    mentor: MOCK_MENTORS[0],
    menteeId: 'u-current',
    status: 'active',
    startedAt: '2026-02-15T00:00:00Z',
    totalSessions: 5,
    upcomingSession: {
      id: 's-up1', mentorId: 'm1', mentorName: 'Sarah Chen', mentorInitials: 'SC', mentorColor: 'var(--color-primary)',
      menteeId: 'u-current', menteeName: 'Ricky F.', menteeInitials: 'RF', menteeColor: 'var(--color-primary)',
      type: 'deep_dive', status: 'confirmed',
      scheduledStart: new Date(Date.now() + 86400000).toISOString(),
      durationMinutes: 60, topic: 'Final Portfolio Review',
      amountCharged: 50, createdAt: new Date().toISOString(),
    },
    lastSessionDate: '2026-03-25T14:00:00Z',
    goalsCompleted: 3,
    goalsTotal: 5,
    lastNote: 'Practice 5 interview questions before next session',
  },
  {
    id: 'rel2',
    mentor: MOCK_MENTORS[1],
    menteeId: 'u-current',
    status: 'active',
    startedAt: '2026-03-01T00:00:00Z',
    totalSessions: 2,
    lastSessionDate: '2026-03-20T10:00:00Z',
    goalsCompleted: 2,
    goalsTotal: 4,
    lastNote: 'Focus on system design fundamentals',
  },
];
