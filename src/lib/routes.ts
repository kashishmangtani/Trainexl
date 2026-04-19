// All route constants

export const ROUTES = {
  // Dashboard
  DASHBOARD: '/',

  // Projects
  PROJECTS: '/projects',
  PROJECT_CREATE: '/projects/create',
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  PROJECT_SETTINGS: (id: string) => `/projects/${id}/settings`,
  PROJECT_COLLABORATORS: (id: string) => `/projects/${id}/collaborators`,

  // Course Creation
  COURSE_CREATE: '/course/create',

  // Content (within project context)
  CONTENT: '/content',
  COURSE_DETAIL: (id: string) => `/content/${id}`,
  COURSE_EDIT: (id: string) => `/content/${id}/edit`,
  COURSE_ASSIGNEES: (id: string) => `/content/${id}/assignees`,

  // Learning Path
  LEARNING_PATHS: '/learning-path',
  LEARNING_PATH_DETAIL: (id: string) => `/learning-path/${id}`,
  LEARNING_PATH_MAP: (id: string) => `/learning-path/${id}/map`,
  LEARNING_PATH_CREATE: '/learning-path/create',
  MY_LEARNING_PATHS: '/my-paths',

  // Progress & achievements
  PROGRESS: '/progress',
  CERTIFICATES: '/certificates',

  // AI Assistant
  ASSISTANT: '/assistant',

  // Assessment / Quiz
  QUIZ_CREATE: '/quiz/create',
  QUIZ_EDIT: (id: string) => `/quiz/${id}/edit`,

  // Reports
  REPORTS: '/reports',
  REPORTS_QUIZ: (id: string) => `/reports/quiz/${id}`,
  REPORTS_QUIZ_LEARNER: (quizId: string, learnerId: string) =>
    `/reports/quiz/${quizId}/learner/${learnerId}`,

  // Profile & Settings
  PROFILE: '/profile',
  SETTINGS: '/settings',

  // Learner Portal
  LEARNER_HOME: '/learner',
  LEARNER_COURSE: (id: string) => `/learner/course/${id}`,
  LEARNER_COURSE_LEARN: (id: string) => `/learner/course/${id}/learn`,
  LEARNER_COURSE_COMPLETE: (id: string) => `/learner/course/${id}/complete`,
  LEARNER_QUIZ: (id: string) => `/learner/quiz/${id}`,
  LEARNER_QUIZ_RESULT: (id: string) => `/learner/quiz/${id}/result`,
  LEARNER_QUIZ_REVIEW: (id: string) => `/learner/quiz/${id}/review`,

  // Documents
  DOCUMENTS: '/documents',

  // Peer Review
  PEER_REVIEW: '/peer-review',
  PEER_REVIEW_CREATE: '/peer-review/create',
  PEER_REVIEW_SESSION: (id: string) => `/peer-review/${id}`,
  PEER_REVIEW_REPORT: (id: string) => `/peer-review/${id}/report`,
  PEER_REVIEW_MENTOR_REVIEW: (id: string) => `/peer-review/${id}/review`,

  // Search & Onboarding
  SEARCH: '/search',
  ONBOARDING: '/onboarding',
} as const;
