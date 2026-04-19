// Peer Review — Constants & Mock Data

import type { InterviewSession, InterviewQuestion, ParameterScore, InterviewReport } from './types';

export const INTERVIEW_TYPES = [
  { value: 'behavioral', label: 'Behavioral', description: 'Assess soft skills, teamwork, leadership', icon: '🧠', color: 'var(--color-primary)' },
  { value: 'technical', label: 'Technical', description: 'Evaluate domain expertise and problem-solving', icon: '⚙️', color: 'var(--color-cyan)' },
  { value: 'hr', label: 'HR / Culture Fit', description: 'Values alignment and organizational fit', icon: '🤝', color: 'var(--color-green)' },
  { value: 'sales', label: 'Sales / Pitch', description: 'Persuasion, objection handling, closing', icon: '📊', color: 'var(--color-amber)' },
  { value: 'custom', label: 'Custom', description: 'Build your own evaluation criteria', icon: '✏️', color: 'var(--color-magenta)' },
];

export const DIFFICULTY_LEVELS = [
  { value: 'beginner', label: 'Beginner', description: 'Foundational questions' },
  { value: 'intermediate', label: 'Intermediate', description: 'Moderate complexity' },
  { value: 'advanced', label: 'Advanced', description: 'Expert-level depth' },
  { value: 'adaptive', label: 'Adaptive', description: 'AI adjusts based on responses' },
];

export const UNIVERSAL_PARAMETERS = [
  { name: 'Communication Clarity', icon: '💬', weight: 15, color: 'var(--color-primary)' },
  { name: 'Critical Thinking', icon: '🧠', weight: 15, color: 'var(--color-cyan)' },
  { name: 'Confidence & Composure', icon: '💪', weight: 12, color: 'var(--color-green)' },
  { name: 'Engagement Level', icon: '👁️', weight: 8, color: 'var(--color-amber)' },
  { name: 'Emotional Intelligence', icon: '❤️', weight: 10, color: 'var(--color-red)' },
  { name: 'Adaptability', icon: '🔄', weight: 5, color: 'var(--color-magenta)' },
  { name: 'Time Management', icon: '⏱️', weight: 5, color: 'var(--color-teal-pink)' },
  { name: 'Self-Awareness', icon: '🪞', weight: 5, color: 'var(--color-text-secondary)' },
];

export const ROLE_SPECIFIC_PARAMETERS: Record<string, { name: string; icon: string; weight: number; color: string }[]> = {
  technical: [
    { name: 'Technical Depth', icon: '🔧', weight: 25, color: 'var(--color-cyan)' },
  ],
  behavioral: [
    { name: 'Leadership Indicators', icon: '👑', weight: 10, color: 'var(--color-amber)' },
    { name: 'Answer Relevance', icon: '🎯', weight: 15, color: 'var(--color-primary)' },
  ],
  sales: [
    { name: 'Sales Acumen', icon: '💰', weight: 20, color: 'var(--color-amber)' },
  ],
  hr: [
    { name: 'Cultural Fit', icon: '🌐', weight: 15, color: 'var(--color-green)' },
  ],
  custom: [],
};

export const DURATION_OPTIONS = [
  { value: 15, label: '15 min', description: 'Quick screening' },
  { value: 30, label: '30 min', description: 'Standard interview' },
  { value: 45, label: '45 min', description: 'In-depth session' },
  { value: 60, label: '60 min', description: 'Comprehensive evaluation' },
];

export const EMOTIONS = ['neutral', 'happy', 'surprised', 'confused', 'focused', 'stressed', 'confident'];

// ── Mock Data ────────────────────────────────────────────────

export const MOCK_SESSIONS: InterviewSession[] = [
  {
    id: 'session-1', title: 'UX Design Behavioral Interview', candidateName: 'Annette Black',
    candidateInitials: 'AB', candidateColor: 'var(--color-primary)', mentorName: 'Ricky F.',
    type: 'behavioral', difficulty: 'intermediate', durationMinutes: 30, status: 'completed',
    compositeScore: 82, starRating: 4, parameters: ['Communication Clarity', 'Critical Thinking', 'Confidence & Composure', 'Leadership Indicators'],
    createdAt: '2026-04-01T10:00:00Z', completedAt: '2026-04-01T10:32:00Z', questionCount: 8,
  },
  {
    id: 'session-2', title: 'Frontend Technical Screen', candidateName: 'Devon Ellis',
    candidateInitials: 'DE', candidateColor: 'var(--color-cyan)', mentorName: 'Ricky F.',
    type: 'technical', difficulty: 'advanced', durationMinutes: 45, status: 'completed',
    compositeScore: 71, starRating: 3, parameters: ['Technical Depth', 'Communication Clarity', 'Critical Thinking'],
    createdAt: '2026-03-29T14:00:00Z', completedAt: '2026-03-29T14:48:00Z', questionCount: 12,
  },
  {
    id: 'session-3', title: 'Sales Pitch Mock Interview', candidateName: 'Kathryn Murphy',
    candidateInitials: 'KM', candidateColor: 'var(--color-amber)', mentorName: 'Ricky F.',
    type: 'sales', difficulty: 'adaptive', durationMinutes: 30, status: 'scheduled',
    parameters: ['Sales Acumen', 'Communication Clarity', 'Confidence & Composure'],
    createdAt: '2026-04-03T09:00:00Z', scheduledAt: '2026-04-05T15:00:00Z',
  },
  {
    id: 'session-4', title: 'HR Culture Fit Assessment', candidateName: 'Floyd Miles',
    candidateInitials: 'FM', candidateColor: 'var(--color-green)', mentorName: 'Ricky F.',
    type: 'hr', difficulty: 'beginner', durationMinutes: 15, status: 'in_progress',
    parameters: ['Cultural Fit', 'Communication Clarity', 'Emotional Intelligence'],
    createdAt: '2026-04-03T11:00:00Z', questionCount: 5,
  },
];

export const MOCK_QUESTIONS: InterviewQuestion[] = [
  { id: 'q1', text: 'Tell me about a time when you had to deal with a difficult team member. How did you handle the situation?', type: 'behavioral', difficulty: 3, category: 'Teamwork' },
  { id: 'q2', text: 'Describe a project where you had to learn a new skill quickly. What was your approach?', type: 'situational', difficulty: 2, category: 'Adaptability' },
  { id: 'q3', text: 'How would you prioritize multiple high-priority tasks when everything seems equally urgent?', type: 'situational', difficulty: 3, category: 'Time Management' },
  { id: 'q4', text: 'What do you consider your greatest professional achievement and why?', type: 'open', difficulty: 2, category: 'Self-Awareness' },
  { id: 'q5', text: 'Describe a situation where you received critical feedback. How did you respond?', type: 'behavioral', difficulty: 3, category: 'Emotional Intelligence' },
  { id: 'q6', text: 'Walk me through your decision-making process when facing an ambiguous problem.', type: 'open', difficulty: 4, category: 'Critical Thinking' },
  { id: 'q7', text: 'Tell me about a time you failed at something. What did you learn?', type: 'behavioral', difficulty: 3, category: 'Self-Awareness' },
  { id: 'q8', text: 'How do you approach building trust with a new team?', type: 'situational', difficulty: 2, category: 'Leadership' },
];

export const MOCK_REPORT: InterviewReport = {
  sessionId: 'session-1',
  compositeScore: 82,
  starRating: 4,
  parameterScores: [
    { parameter: 'Communication Clarity', icon: '💬', rawScore: 88, weightedScore: 13.2, weight: 15, starRating: 4, color: 'var(--color-primary)',
      subMetrics: [{ name: 'Vocabulary', score: 90, evidence: 'Used precise terminology throughout' }, { name: 'Structure', score: 85, evidence: 'STAR method in 6/8 answers' }, { name: 'Clarity', score: 89, evidence: 'No ambiguous statements' }],
      aiJustification: 'Candidate demonstrated exceptional verbal communication with structured responses and professional vocabulary.' },
    { parameter: 'Critical Thinking', icon: '🧠', rawScore: 79, weightedScore: 11.85, weight: 15, starRating: 4, color: 'var(--color-cyan)',
      subMetrics: [{ name: 'Logic', score: 82, evidence: 'Clear causal reasoning in Q3, Q6' }, { name: 'Analysis', score: 76, evidence: 'Some surface-level analysis in Q6' }, { name: 'Problem Decomposition', score: 80, evidence: 'Broke down complex scenarios well' }],
      aiJustification: 'Strong analytical skills with room for deeper exploration of root causes.' },
    { parameter: 'Confidence & Composure', icon: '💪', rawScore: 72, weightedScore: 8.64, weight: 12, starRating: 3, color: 'var(--color-green)',
      subMetrics: [{ name: 'Voice Steadiness', score: 68, evidence: 'Slight tremor on Q5 and Q7' }, { name: 'Eye Contact', score: 78, evidence: '78% sustained gaze' }, { name: 'Posture', score: 70, evidence: 'Upright but occasional fidgeting' }],
      aiJustification: 'Generally composed but showed nervousness during questions about failure and feedback.' },
    { parameter: 'Engagement Level', icon: '👁️', rawScore: 91, weightedScore: 7.28, weight: 8, starRating: 5, color: 'var(--color-amber)',
      subMetrics: [{ name: 'Active Listening', score: 93, evidence: 'Consistent head nods, appropriate reactions' }, { name: 'Responsiveness', score: 89, evidence: 'Quick to engage with follow-ups' }],
      aiJustification: 'Highly engaged throughout the interview with excellent active listening signals.' },
    { parameter: 'Emotional Intelligence', icon: '❤️', rawScore: 85, weightedScore: 8.5, weight: 10, starRating: 4, color: 'var(--color-red)',
      subMetrics: [{ name: 'Empathy Language', score: 87, evidence: 'Used perspective-taking phrases in team scenarios' }, { name: 'Self-Regulation', score: 83, evidence: 'Recovered composure after difficult Q5' }],
      aiJustification: 'Strong emotional awareness and empathy, especially in team-related scenarios.' },
    { parameter: 'Leadership Indicators', icon: '👑', rawScore: 76, weightedScore: 7.6, weight: 10, starRating: 4, color: 'var(--color-amber)',
      subMetrics: [{ name: 'Ownership Language', score: 78, evidence: 'Used "I decided" and "I led" in Q1, Q8' }, { name: 'Decision Making', score: 74, evidence: 'Described clear decision frameworks' }],
      aiJustification: 'Shows leadership potential with ownership-oriented language and proactive mindset.' },
  ],
  strengths: [
    'Exceptional verbal communication with structured STAR responses',
    'Highly engaged with excellent active listening throughout',
    'Strong emotional intelligence and empathy in team scenarios',
    'Uses concrete examples and metrics to support claims',
  ],
  weaknesses: [
    'Composure wavers during questions about failure and criticism',
    'Critical thinking could go deeper on root cause analysis',
    'Occasional filler words ("um", "like") during complex questions',
    'Could improve conciseness — some answers exceeded optimal length',
  ],
  improvementPlan: [
    { area: 'Composure', action: 'Practice answering failure/criticism questions with a coach. Use the "Reframe" technique to present growth.', timeline: '30 days' },
    { area: 'Critical Thinking', action: 'Use the "5 Whys" technique when analyzing problems. Practice with case studies.', timeline: '60 days' },
    { area: 'Verbal Fillers', action: 'Record practice answers, count fillers, and use deliberate pauses instead.', timeline: '14 days' },
  ],
  emotionTimeline: [
    { time: 0, emotion: 'neutral', confidence: 0.6 },
    { time: 60, emotion: 'confident', confidence: 0.75 },
    { time: 180, emotion: 'focused', confidence: 0.8 },
    { time: 360, emotion: 'happy', confidence: 0.85 },
    { time: 600, emotion: 'stressed', confidence: 0.55 },
    { time: 720, emotion: 'neutral', confidence: 0.65 },
    { time: 900, emotion: 'confident', confidence: 0.82 },
    { time: 1200, emotion: 'focused', confidence: 0.78 },
    { time: 1500, emotion: 'confident', confidence: 0.88 },
    { time: 1800, emotion: 'happy', confidence: 0.9 },
  ],
  narrativeSummary: 'Annette demonstrated strong communication skills and high engagement throughout the 30-minute behavioral interview. Her responses were well-structured, frequently employing the STAR method with concrete examples. She showed particular strength in emotional intelligence and team collaboration scenarios. The main area for growth is composure under pressure — she showed visible nervousness during questions about failure (Q5) and critical feedback (Q7), though she recovered well. Her critical thinking, while solid, could benefit from deeper root-cause analysis. Overall, she presents as a strong candidate with clear leadership potential and excellent interpersonal skills.',
  peerBenchmark: [
    { parameter: 'Communication', candidateScore: 88, avgScore: 72 },
    { parameter: 'Critical Thinking', candidateScore: 79, avgScore: 68 },
    { parameter: 'Confidence', candidateScore: 72, avgScore: 65 },
    { parameter: 'Engagement', candidateScore: 91, avgScore: 74 },
    { parameter: 'Emotional IQ', candidateScore: 85, avgScore: 62 },
    { parameter: 'Leadership', candidateScore: 76, avgScore: 58 },
  ],
};
