// Learning Path System — TypeScript Interfaces

export type PathType = 'skill' | 'role' | 'personalized' | 'cohort' | 'compliance';
export type PathDifficulty = 'beginner' | 'intermediate' | 'advanced';
export type PathStatus = 'draft' | 'published' | 'archived';
export type ModuleType = 'course' | 'quiz' | 'assignment' | 'resource' | 'mentor' | 'project' | 'milestone';
export type UnlockType = 'always' | 'prev_complete' | 'quiz_score' | 'time_elapsed' | 'mentor_approval';
export type EnrollmentStatus = 'not_started' | 'in_progress' | 'completed' | 'paused';

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: string;
  type: PathType;
  difficulty: PathDifficulty;
  status: PathStatus;

  // Visual
  coverColor: string;
  emoji: string;

  // Time
  estimatedHours: number;
  estimatedWeeks: number;

  // Structure
  modules: PathModule[];
  totalModules: number;
  prerequisites: string[];          // Other path IDs

  // Metadata
  createdBy: string;
  creatorInitials: string;
  creatorColor: string;
  enrolledCount: number;
  completionRate: number;
  avgRating: number;
  reviewCount: number;
  isFeatured: boolean;
  isStarred: boolean;
  tags: string[];

  // Adaptive
  isAdaptive: boolean;

  // Cohort
  isCohortBased: boolean;
  cohortStartDate?: string;
  cohortSeats?: number;

  // Timestamps
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface PathModule {
  id: string;
  pathId: string;
  type: ModuleType;
  title: string;
  description: string;
  contentId?: string;               // Linked course/quiz ID
  order: number;
  isRequired: boolean;
  estimatedMinutes: number;
  unlockCondition: UnlockCondition;
  icon: string;
  color: string;
}

export interface UnlockCondition {
  type: UnlockType;
  thresholdScore?: number;          // For quiz_score (0-100)
  dependsOnModuleId?: string;       // For prev_complete
  delayDays?: number;               // For time_elapsed
}

export interface BranchingRule {
  id: string;
  fromModuleId: string;
  condition: string;                // "quiz_score >= 80"
  trueAction: { type: 'unlock' | 'skip'; targetModuleId: string };
  falseAction?: { type: 'unlock' | 'skip'; targetModuleId: string };
}

export interface PathEnrollment {
  id: string;
  pathId: string;
  learnerId: string;
  status: EnrollmentStatus;
  enrolledAt: string;
  startedAt?: string;
  completedAt?: string;
  currentModuleId: string;
  completedModules: string[];
  totalTimeSpentMinutes: number;
  streak: number;
  lastActivityDate: string;
  skillScores: Record<string, number>;
  predictedCompletionDate?: string;
}

export interface PathReview {
  id: string;
  pathId: string;
  learnerName: string;
  learnerInitials: string;
  learnerColor: string;
  rating: number;
  text: string;
  date: string;
}

export interface PathTemplate {
  id: string;
  name: string;
  description: string;
  emoji: string;
  category: string;
  modulesCount: number;
  estimatedHours: number;
  type: PathType;
  isFeatured: boolean;
}

export interface PathFilters {
  category: string;
  type: PathType | 'all';
  difficulty: PathDifficulty | 'all';
  status: PathStatus | 'all';
}

export interface PathAnalytics {
  pathId: string;
  totalEnrolled: number;
  activeEnrolled: number;
  completed: number;
  avgCompletionDays: number;
  dropOffByModule: { moduleId: string; moduleName: string; dropOffPercent: number }[];
  avgRating: number;
  ratingDistribution: { stars: number; count: number }[];
  enrollmentTrend: { date: string; count: number }[];
}
