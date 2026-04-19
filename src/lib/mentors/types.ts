// Mentor Section — TypeScript Interfaces

export type MentorStatus = 'pending_approval' | 'active' | 'paused' | 'suspended';
export type SessionType = 'quick_chat' | 'deep_dive' | 'subscription';
export type SessionStatus = 'requested' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
export type RelationshipStatus = 'active' | 'paused' | 'ended';

export interface Mentor {
  id: string;
  userId: string;
  name: string;
  initials: string;
  avatarColor: string;
  title: string;
  company?: string;
  location: string;
  timezone: string;
  languages: string[];
  bio: string;
  shortBio: string;
  yearsExperience: number;
  expertise: string[];
  categories: string[];
  pricing: MentorPricing;
  rating: number;
  reviewCount: number;
  totalSessions: number;
  responseTimeHours: number;
  completionRate: number;
  isFeatured: boolean;
  isAvailableNow: boolean;
  isVerified: boolean;
  status: MentorStatus;
  experience: WorkExperience[];
  reviews: Review[];
  resources: RecommendedResource[];
  coverColor: string;
  freeIntro: boolean;
}

export interface MentorPricing {
  quickChat: { duration: number; price: number };
  deepDive: { duration: number; price: number };
  subscription?: { monthlyPrice: number; sessionsPerMonth: number };
}

export interface WorkExperience {
  company: string;
  role: string;
  startYear: number;
  endYear?: number;
  isCurrent: boolean;
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  reviewerColor: string;
  rating: number;
  text: string;
  sessionType: SessionType;
  date: string;
}

export interface RecommendedResource {
  type: 'course' | 'book' | 'video' | 'article';
  title: string;
  icon: string;
}

export interface MentorshipSession {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorInitials: string;
  mentorColor: string;
  menteeId: string;
  menteeName: string;
  menteeInitials: string;
  menteeColor: string;
  type: SessionType;
  status: SessionStatus;
  scheduledStart: string;
  durationMinutes: number;
  topic: string;
  menteeContext?: string;
  amountCharged: number;
  createdAt: string;
}

export interface MentorshipRelationship {
  id: string;
  mentor: Mentor;
  menteeId: string;
  status: RelationshipStatus;
  startedAt: string;
  totalSessions: number;
  upcomingSession?: MentorshipSession;
  lastSessionDate?: string;
  goalsCompleted: number;
  goalsTotal: number;
  lastNote?: string;
}

export interface MentorFilters {
  category: string;
  skills: string[];
  minPrice: number;
  maxPrice: number;
  language: string;
  availability: 'any' | 'today' | 'this_week';
}
