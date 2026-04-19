'use client';

import { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import type {
  CourseDraft, Module, Lesson, LessonType, StageKey, CourseMeta, CoursePricing, ContentBlock, QuizQuestion,
} from './types';
import { createEmptyDraft, LESSON_TYPE_CONFIG } from './types';

// ─── Actions ────────────────────────────────────────────────

type Action =
  | { type: 'UPDATE_META'; meta: Partial<CourseMeta> }
  | { type: 'UPDATE_PRICING'; pricing: Partial<CoursePricing> }
  | { type: 'SET_STAGE'; stage: StageKey }
  | { type: 'MARK_STAGE_COMPLETE'; stage: StageKey }
  | { type: 'ADD_MODULE'; title?: string }
  | { type: 'UPDATE_MODULE'; moduleId: string; patch: Partial<Module> }
  | { type: 'REMOVE_MODULE'; moduleId: string }
  | { type: 'REORDER_MODULES'; moduleIds: string[] }
  | { type: 'ADD_LESSON'; moduleId: string; lessonType: LessonType; title?: string }
  | { type: 'UPDATE_LESSON'; lessonId: string; patch: Partial<Lesson> }
  | { type: 'REMOVE_LESSON'; lessonId: string }
  | { type: 'REORDER_LESSONS'; moduleId: string; lessonIds: string[] }
  | { type: 'MOVE_LESSON_TO_MODULE'; lessonId: string; newModuleId: string; newIndex: number }
  | { type: 'UPDATE_LESSON_BLOCKS'; lessonId: string; blocks: ContentBlock[] }
  | { type: 'UPDATE_QUIZ_QUESTIONS'; lessonId: string; questions: QuizQuestion[] }
  | { type: 'SET_PREVIEW_ACK'; ack: boolean }
  | { type: 'PUBLISH' }
  | { type: 'SCHEDULE_PUBLISH'; when: string }
  | { type: 'SAVE_DRAFT' }
  | { type: 'MARK_CLEAN' }
  | { type: 'HYDRATE'; draft: CourseDraft };

function reducer(state: CourseDraft, action: Action): CourseDraft {
  switch (action.type) {
    case 'HYDRATE':
      return action.draft;

    case 'UPDATE_META':
      return { ...state, meta: { ...state.meta, ...action.meta }, isDirty: true };

    case 'UPDATE_PRICING':
      return { ...state, pricing: { ...state.pricing, ...action.pricing }, isDirty: true };

    case 'SET_STAGE':
      return { ...state, currentStage: action.stage };

    case 'MARK_STAGE_COMPLETE':
      return {
        ...state,
        completedStages: state.completedStages.includes(action.stage)
          ? state.completedStages
          : [...state.completedStages, action.stage],
      };

    case 'ADD_MODULE': {
      const newModule: Module = {
        id: 'mod-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        title: action.title || `Module ${state.modules.length + 1}`,
        description: '',
        order: state.modules.length,
        isCollapsed: false,
      };
      return { ...state, modules: [...state.modules, newModule], isDirty: true };
    }

    case 'UPDATE_MODULE':
      return {
        ...state,
        modules: state.modules.map((m) => m.id === action.moduleId ? { ...m, ...action.patch } : m),
        isDirty: true,
      };

    case 'REMOVE_MODULE':
      return {
        ...state,
        modules: state.modules.filter((m) => m.id !== action.moduleId),
        lessons: state.lessons.filter((l) => l.moduleId !== action.moduleId),
        isDirty: true,
      };

    case 'REORDER_MODULES': {
      const order = new Map(action.moduleIds.map((id, i) => [id, i]));
      return {
        ...state,
        modules: [...state.modules].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0)).map((m, i) => ({ ...m, order: i })),
        isDirty: true,
      };
    }

    case 'ADD_LESSON': {
      const moduleLessons = state.lessons.filter((l) => l.moduleId === action.moduleId);
      const newLesson: Lesson = {
        id: 'lsn-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        moduleId: action.moduleId,
        type: action.lessonType,
        title: action.title || `New ${LESSON_TYPE_CONFIG[action.lessonType].label}`,
        description: '',
        durationMinutes: 0,
        isFreePreview: false,
        order: moduleLessons.length,
        textBlocks: action.lessonType === 'text' ? [] : undefined,
        quizQuestions: action.lessonType === 'quiz' ? [] : undefined,
        quizPassingScore: action.lessonType === 'quiz' ? 70 : undefined,
      };
      return { ...state, lessons: [...state.lessons, newLesson], isDirty: true };
    }

    case 'UPDATE_LESSON':
      return {
        ...state,
        lessons: state.lessons.map((l) => l.id === action.lessonId ? { ...l, ...action.patch } : l),
        isDirty: true,
      };

    case 'UPDATE_LESSON_BLOCKS':
      return {
        ...state,
        lessons: state.lessons.map((l) => l.id === action.lessonId ? { ...l, textBlocks: action.blocks } : l),
        isDirty: true,
      };

    case 'UPDATE_QUIZ_QUESTIONS':
      return {
        ...state,
        lessons: state.lessons.map((l) => l.id === action.lessonId ? { ...l, quizQuestions: action.questions } : l),
        isDirty: true,
      };

    case 'REMOVE_LESSON':
      return {
        ...state,
        lessons: state.lessons.filter((l) => l.id !== action.lessonId),
        isDirty: true,
      };

    case 'REORDER_LESSONS': {
      const order = new Map(action.lessonIds.map((id, i) => [id, i]));
      return {
        ...state,
        lessons: state.lessons.map((l) => {
          if (l.moduleId !== action.moduleId) return l;
          return { ...l, order: order.get(l.id) ?? l.order };
        }),
        isDirty: true,
      };
    }

    case 'MOVE_LESSON_TO_MODULE': {
      const updated = state.lessons.map((l) => l.id === action.lessonId ? { ...l, moduleId: action.newModuleId, order: action.newIndex } : l);
      return { ...state, lessons: updated, isDirty: true };
    }

    case 'SET_PREVIEW_ACK':
      return { ...state, previewAcknowledged: action.ack, isDirty: true };

    case 'PUBLISH':
      return { ...state, status: 'published', lastSavedAt: new Date().toISOString(), isDirty: false };

    case 'SCHEDULE_PUBLISH':
      return { ...state, status: 'scheduled', scheduledFor: action.when, lastSavedAt: new Date().toISOString(), isDirty: false };

    case 'SAVE_DRAFT':
      return { ...state, lastSavedAt: new Date().toISOString(), isDirty: false };

    case 'MARK_CLEAN':
      return { ...state, isDirty: false };

    default:
      return state;
  }
}

// ─── Context ────────────────────────────────────────────────

interface CourseDraftContextValue {
  draft: CourseDraft;
  dispatch: React.Dispatch<Action>;

  // Convenience API
  updateMeta: (patch: Partial<CourseMeta>) => void;
  updatePricing: (patch: Partial<CoursePricing>) => void;
  setStage: (stage: StageKey) => void;
  markStageComplete: (stage: StageKey) => void;
  addModule: (title?: string) => void;
  updateModule: (moduleId: string, patch: Partial<Module>) => void;
  removeModule: (moduleId: string) => void;
  reorderModules: (moduleIds: string[]) => void;
  addLesson: (moduleId: string, type: LessonType, title?: string) => void;
  updateLesson: (lessonId: string, patch: Partial<Lesson>) => void;
  removeLesson: (lessonId: string) => void;
  reorderLessons: (moduleId: string, lessonIds: string[]) => void;
  moveLessonToModule: (lessonId: string, newModuleId: string, newIndex: number) => void;
  updateLessonBlocks: (lessonId: string, blocks: ContentBlock[]) => void;
  updateQuizQuestions: (lessonId: string, questions: QuizQuestion[]) => void;
  setPreviewAck: (ack: boolean) => void;
  saveDraft: () => void;
  publish: () => void;
  schedulePublish: (when: string) => void;

  // Helpers
  getLessonsForModule: (moduleId: string) => Lesson[];
  getSortedModules: () => Module[];
  savingLabel: string;
}

const CourseDraftContext = createContext<CourseDraftContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────

const STORAGE_KEY = 'trenning.course-create.draft';

export function CourseDraftProvider({ children, initialDraft }: { children: React.ReactNode; initialDraft?: CourseDraft }) {
  const [draft, dispatch] = useReducer(reducer, initialDraft || createEmptyDraft());
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate from localStorage once
  useEffect(() => {
    try {
      const stored = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (stored) {
        const parsed = JSON.parse(stored) as CourseDraft;
        dispatch({ type: 'HYDRATE', draft: parsed });
      }
    } catch {
      // ignore
    }
  }, []);

  // Autosave to localStorage
  useEffect(() => {
    if (!draft.isDirty) return;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...draft, lastSavedAt: new Date().toISOString(), isDirty: false }));
        dispatch({ type: 'MARK_CLEAN' });
      } catch {
        // ignore
      }
    }, 800);
    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    };
  }, [draft]);

  const updateMeta = useCallback((patch: Partial<CourseMeta>) => dispatch({ type: 'UPDATE_META', meta: patch }), []);
  const updatePricing = useCallback((patch: Partial<CoursePricing>) => dispatch({ type: 'UPDATE_PRICING', pricing: patch }), []);
  const setStage = useCallback((stage: StageKey) => dispatch({ type: 'SET_STAGE', stage }), []);
  const markStageComplete = useCallback((stage: StageKey) => dispatch({ type: 'MARK_STAGE_COMPLETE', stage }), []);
  const addModule = useCallback((title?: string) => dispatch({ type: 'ADD_MODULE', title }), []);
  const updateModule = useCallback((moduleId: string, patch: Partial<Module>) => dispatch({ type: 'UPDATE_MODULE', moduleId, patch }), []);
  const removeModule = useCallback((moduleId: string) => dispatch({ type: 'REMOVE_MODULE', moduleId }), []);
  const reorderModules = useCallback((moduleIds: string[]) => dispatch({ type: 'REORDER_MODULES', moduleIds }), []);
  const addLesson = useCallback((moduleId: string, type: LessonType, title?: string) => dispatch({ type: 'ADD_LESSON', moduleId, lessonType: type, title }), []);
  const updateLesson = useCallback((lessonId: string, patch: Partial<Lesson>) => dispatch({ type: 'UPDATE_LESSON', lessonId, patch }), []);
  const removeLesson = useCallback((lessonId: string) => dispatch({ type: 'REMOVE_LESSON', lessonId }), []);
  const reorderLessons = useCallback((moduleId: string, lessonIds: string[]) => dispatch({ type: 'REORDER_LESSONS', moduleId, lessonIds }), []);
  const moveLessonToModule = useCallback((lessonId: string, newModuleId: string, newIndex: number) => dispatch({ type: 'MOVE_LESSON_TO_MODULE', lessonId, newModuleId, newIndex }), []);
  const updateLessonBlocks = useCallback((lessonId: string, blocks: ContentBlock[]) => dispatch({ type: 'UPDATE_LESSON_BLOCKS', lessonId, blocks }), []);
  const updateQuizQuestions = useCallback((lessonId: string, questions: QuizQuestion[]) => dispatch({ type: 'UPDATE_QUIZ_QUESTIONS', lessonId, questions }), []);
  const setPreviewAck = useCallback((ack: boolean) => dispatch({ type: 'SET_PREVIEW_ACK', ack }), []);
  const saveDraft = useCallback(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...draft, lastSavedAt: new Date().toISOString(), isDirty: false })); } catch {}
    dispatch({ type: 'SAVE_DRAFT' });
  }, [draft]);
  const publish = useCallback(() => dispatch({ type: 'PUBLISH' }), []);
  const schedulePublish = useCallback((when: string) => dispatch({ type: 'SCHEDULE_PUBLISH', when }), []);

  const getSortedModules = useCallback(() => [...draft.modules].sort((a, b) => a.order - b.order), [draft.modules]);
  const getLessonsForModule = useCallback((moduleId: string) => draft.lessons.filter((l) => l.moduleId === moduleId).sort((a, b) => a.order - b.order), [draft.lessons]);

  const savingLabel = draft.isDirty ? 'Saving...' : `Saved ${timeAgo(draft.lastSavedAt)}`;

  return (
    <CourseDraftContext.Provider value={{
      draft, dispatch, updateMeta, updatePricing, setStage, markStageComplete,
      addModule, updateModule, removeModule, reorderModules,
      addLesson, updateLesson, removeLesson, reorderLessons, moveLessonToModule,
      updateLessonBlocks, updateQuizQuestions,
      setPreviewAck, saveDraft, publish, schedulePublish,
      getLessonsForModule, getSortedModules, savingLabel,
    }}>
      {children}
    </CourseDraftContext.Provider>
  );
}

export function useCourseDraft() {
  const ctx = useContext(CourseDraftContext);
  if (!ctx) throw new Error('useCourseDraft must be used within CourseDraftProvider');
  return ctx;
}

// ─── Validation ────────────────────────────────────────────────

export interface ValidationIssue {
  id: string;
  level: 'error' | 'warning' | 'info';
  stage: StageKey;
  message: string;
  action?: string;
}

export function validateDraft(draft: CourseDraft): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  // Setup — P0
  if (!draft.meta.title.trim()) issues.push({ id: 'no-title', level: 'error', stage: 'setup', message: 'Course needs a title', action: 'Add title' });
  else if (draft.meta.title.length < 10) issues.push({ id: 'title-short', level: 'warning', stage: 'setup', message: 'Title is very short (recommended 10+ chars)' });
  if (!draft.meta.shortDescription.trim()) issues.push({ id: 'no-short-desc', level: 'error', stage: 'setup', message: 'Short description is required' });
  else if (draft.meta.shortDescription.length < 20) issues.push({ id: 'short-desc-brief', level: 'warning', stage: 'setup', message: 'Short description should be at least 20 characters' });
  if (!draft.meta.category) issues.push({ id: 'no-category', level: 'error', stage: 'setup', message: 'Pick a category' });
  if (!draft.meta.thumbnailUrl && !draft.meta.thumbnailGradient) issues.push({ id: 'no-thumb', level: 'warning', stage: 'setup', message: 'Cover image is recommended' });
  if (draft.meta.outcomes.length === 0) issues.push({ id: 'no-outcomes', level: 'warning', stage: 'setup', message: 'Add at least one learning outcome' });

  // Curriculum — P0
  if (draft.modules.length === 0) issues.push({ id: 'no-modules', level: 'error', stage: 'curriculum', message: 'Add at least one module' });
  draft.modules.forEach((m) => {
    const lessons = draft.lessons.filter((l) => l.moduleId === m.id);
    if (lessons.length === 0) issues.push({ id: `empty-mod-${m.id}`, level: 'error', stage: 'curriculum', message: `Module "${m.title || 'Untitled'}" has no lessons` });
  });
  draft.lessons.forEach((l) => {
    if (!l.title.trim()) issues.push({ id: `no-title-${l.id}`, level: 'error', stage: 'curriculum', message: 'A lesson is missing a title' });
  });

  // Content — mixed
  const lessonsWithContent = draft.lessons.filter((l) => {
    if (l.type === 'text') return (l.textBlocks?.length || 0) > 0;
    if (l.type === 'video') return !!l.videoUrl;
    if (l.type === 'quiz') return (l.quizQuestions?.length || 0) > 0;
    if (l.type === 'assignment') return !!l.assignmentPrompt;
    if (l.type === 'resource') return !!l.resourceUrl;
    if (l.type === 'live') return !!l.liveDateTime;
    return false;
  });
  if (draft.lessons.length > 0 && lessonsWithContent.length === 0) {
    issues.push({ id: 'no-content', level: 'error', stage: 'content', message: 'At least one lesson must have content' });
  } else if (draft.lessons.length > 0 && lessonsWithContent.length < draft.lessons.length) {
    issues.push({ id: 'some-empty', level: 'warning', stage: 'content', message: `${draft.lessons.length - lessonsWithContent.length} lesson(s) have no content` });
  }

  // Pricing — P1
  if (draft.pricing.accessType === 'paid' && draft.pricing.priceCents <= 0) {
    issues.push({ id: 'no-price', level: 'error', stage: 'pricing', message: 'Set a price for paid courses' });
  }

  // Preview — P1
  if (!draft.previewAcknowledged) {
    issues.push({ id: 'no-preview', level: 'warning', stage: 'preview', message: 'Preview your course before publishing' });
  }

  return issues;
}

export function canPublish(draft: CourseDraft): boolean {
  const issues = validateDraft(draft);
  return !issues.some((i) => i.level === 'error');
}

export function stageProgress(draft: CourseDraft, stage: StageKey): number {
  const stageIssues = validateDraft(draft).filter((i) => i.stage === stage);
  const errors = stageIssues.filter((i) => i.level === 'error').length;
  const warnings = stageIssues.filter((i) => i.level === 'warning').length;

  switch (stage) {
    case 'setup': {
      const fields = [draft.meta.title, draft.meta.shortDescription, draft.meta.category, draft.meta.thumbnailGradient || draft.meta.thumbnailUrl];
      const filled = fields.filter((f) => f && String(f).trim()).length;
      return Math.round((filled / fields.length) * 100);
    }
    case 'curriculum':
      if (draft.modules.length === 0) return 0;
      if (errors > 0) return 40;
      return warnings > 0 ? 80 : 100;
    case 'content': {
      if (draft.lessons.length === 0) return 0;
      const withContent = draft.lessons.filter((l) => {
        if (l.type === 'text') return (l.textBlocks?.length || 0) > 0;
        if (l.type === 'video') return !!l.videoUrl;
        if (l.type === 'quiz') return (l.quizQuestions?.length || 0) > 0;
        if (l.type === 'assignment') return !!l.assignmentPrompt;
        if (l.type === 'resource') return !!l.resourceUrl;
        if (l.type === 'live') return !!l.liveDateTime;
        return false;
      }).length;
      return Math.round((withContent / draft.lessons.length) * 100);
    }
    case 'pricing':
      return draft.pricing.accessType ? (errors > 0 ? 50 : 100) : 0;
    case 'preview':
      return draft.previewAcknowledged ? 100 : 0;
    case 'publish':
      return draft.status === 'published' ? 100 : draft.status === 'scheduled' ? 90 : 0;
    default:
      return 0;
  }
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 5000) return 'just now';
  if (diff < 60000) return `${Math.floor(diff / 1000)}s ago`;
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return new Date(iso).toLocaleTimeString();
}
