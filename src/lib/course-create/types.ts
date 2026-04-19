// Course Create V2 — draft types

export type LessonType = 'video' | 'text' | 'quiz' | 'assignment' | 'resource' | 'live';
export type CourseStatus = 'draft' | 'scheduled' | 'published';
export type AccessType = 'free' | 'private' | 'assigned' | 'paid' | 'cohort';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type StageKey = 'setup' | 'curriculum' | 'content' | 'pricing' | 'preview' | 'publish';

export interface LearningOutcome {
  id: string;
  text: string;
}

export interface ContentBlock {
  id: string;
  kind: 'paragraph' | 'heading' | 'bullet' | 'callout' | 'image' | 'code' | 'divider';
  text?: string;
  url?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  type: 'mcq' | 'multi' | 'short';
  options?: string[];
  correctIndex?: number | number[];
  explanation?: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  type: LessonType;
  title: string;
  description: string;
  durationMinutes: number;
  isFreePreview: boolean;
  order: number;

  // Type-specific content
  videoUrl?: string;
  videoThumbnail?: string;
  transcript?: string;

  textBlocks?: ContentBlock[];

  quizQuestions?: QuizQuestion[];
  quizPassingScore?: number;

  assignmentPrompt?: string;
  assignmentRubric?: string;

  resourceUrl?: string;
  resourceName?: string;

  liveDateTime?: string;
  liveMeetingUrl?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  isCollapsed: boolean;
}

export interface CourseMeta {
  title: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  difficulty: Difficulty;
  estimatedHours: number;
  language: string;
  thumbnailUrl: string;
  thumbnailGradient: string;
  tags: string[];
  outcomes: LearningOutcome[];
  audience: string;
}

export interface CoursePricing {
  accessType: AccessType;
  priceCents: number;
  currency: string;
  certificateEnabled: boolean;
  passingScore: number;
  enrollmentStart: string;
  enrollmentEnd: string;
  dripSchedule: 'none' | 'weekly' | 'custom';
  prerequisites: string[];
}

export interface CourseDraft {
  id: string;
  status: CourseStatus;
  scheduledFor?: string;
  currentStage: StageKey;
  completedStages: StageKey[];
  meta: CourseMeta;
  modules: Module[];
  lessons: Lesson[];
  pricing: CoursePricing;
  lastSavedAt: string;
  isDirty: boolean;
  previewAcknowledged: boolean;
}

// ─── Defaults / Constants ─────────────────────────────────────

export const CATEGORIES = [
  { value: 'design', label: 'Design' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'product', label: 'Product' },
  { value: 'data', label: 'Data Science' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'leadership', label: 'Leadership' },
  { value: 'pedagogy', label: 'Pedagogy' },
  { value: 'ai', label: 'AI in Education' },
  { value: 'compliance', label: 'Compliance' },
  { value: 'language', label: 'Language' },
  { value: 'soft-skills', label: 'Soft Skills' },
  { value: 'other', label: 'Other' },
];

export const DIFFICULTIES: { value: Difficulty; label: string; description: string }[] = [
  { value: 'beginner', label: 'Beginner', description: 'No prior knowledge required' },
  { value: 'intermediate', label: 'Intermediate', description: 'Some foundational skills needed' },
  { value: 'advanced', label: 'Advanced', description: 'For experienced learners' },
];

export const GRADIENT_PRESETS = [
  'linear-gradient(135deg, #6466E9 0%, #584CE1 100%)',
  'linear-gradient(135deg, #57A9DC 0%, #66C1BC 100%)',
  'linear-gradient(135deg, #CA48A5 0%, #6466E9 100%)',
  'linear-gradient(135deg, #64D990 0%, #57A9DC 100%)',
  'linear-gradient(135deg, #F3B33E 0%, #DC4838 100%)',
  'linear-gradient(135deg, #DC4838 0%, #F3B33E 100%)',
  'linear-gradient(135deg, #6466E9 0%, #CA48A5 100%)',
  'linear-gradient(135deg, #66C1BC 0%, #64D990 100%)',
];

export const ACCESS_TYPE_CONFIG: Record<AccessType, { label: string; description: string; icon: string }> = {
  free: { label: 'Free', description: 'Anyone in your organization can enroll', icon: '🎁' },
  private: { label: 'Private', description: 'Only invited learners can access', icon: '🔒' },
  assigned: { label: 'Assigned', description: 'Admins assign to specific learners', icon: '📋' },
  paid: { label: 'Paid', description: 'Learners purchase the course', icon: '💳' },
  cohort: { label: 'Cohort', description: 'Scheduled start with a group', icon: '👥' },
};

export const STAGES: { key: StageKey; label: string; description: string }[] = [
  { key: 'setup',      label: 'Setup',       description: 'Course identity' },
  { key: 'curriculum', label: 'Curriculum',  description: 'Modules & lessons' },
  { key: 'content',    label: 'Content',     description: 'Fill each lesson' },
  { key: 'pricing',    label: 'Pricing',     description: 'Access & pricing' },
  { key: 'preview',    label: 'Preview & QA', description: 'Validate before publishing' },
  { key: 'publish',    label: 'Publish',     description: 'Go live' },
];

export const LESSON_TYPE_CONFIG: Record<LessonType, { label: string; icon: string; color: string; description: string }> = {
  video:      { label: 'Video',      icon: '🎥', color: 'var(--color-primary)', description: 'Upload or embed a video' },
  text:       { label: 'Text',       icon: '📄', color: 'var(--color-cyan)',    description: 'Rich-text lesson with blocks' },
  quiz:       { label: 'Quiz',       icon: '❓', color: 'var(--color-amber)',   description: 'Knowledge check' },
  assignment: { label: 'Assignment', icon: '✍️', color: 'var(--color-green)',   description: 'Applied practice with submission' },
  resource:   { label: 'Resource',   icon: '📎', color: 'var(--color-magenta)', description: 'Downloadable file or link' },
  live:       { label: 'Live',       icon: '📡', color: 'var(--color-red)',     description: 'Scheduled live session' },
};

export function createEmptyDraft(): CourseDraft {
  return {
    id: 'draft-' + Date.now(),
    status: 'draft',
    currentStage: 'setup',
    completedStages: [],
    meta: {
      title: '',
      shortDescription: '',
      longDescription: '',
      category: '',
      difficulty: 'beginner',
      estimatedHours: 0,
      language: 'en',
      thumbnailUrl: '',
      thumbnailGradient: GRADIENT_PRESETS[0],
      tags: [],
      outcomes: [],
      audience: '',
    },
    modules: [],
    lessons: [],
    pricing: {
      accessType: 'free',
      priceCents: 0,
      currency: 'USD',
      certificateEnabled: true,
      passingScore: 70,
      enrollmentStart: '',
      enrollmentEnd: '',
      dripSchedule: 'none',
      prerequisites: [],
    },
    lastSavedAt: new Date().toISOString(),
    isDirty: false,
    previewAcknowledged: false,
  };
}
