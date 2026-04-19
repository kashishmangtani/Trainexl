// Peer Review / AI Interview — TypeScript Interfaces

export type InterviewType = 'technical' | 'behavioral' | 'hr' | 'sales' | 'custom';
export type InterviewStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'adaptive';
export type QuestionType = 'open' | 'situational' | 'technical' | 'follow_up' | 'behavioral';

export interface InterviewSession {
  id: string;
  title: string;
  candidateName: string;
  candidateInitials: string;
  candidateColor: string;
  mentorName: string;
  type: InterviewType;
  difficulty: Difficulty;
  durationMinutes: number;
  status: InterviewStatus;
  compositeScore?: number;
  starRating?: number;
  parameters: string[];
  createdAt: string;
  scheduledAt?: string;
  completedAt?: string;
  questionCount?: number;
}

export interface InterviewQuestion {
  id: string;
  text: string;
  type: QuestionType;
  difficulty: number; // 1-5
  category: string;
  timeLimit?: number; // seconds
}

export interface CandidateAnswer {
  questionId: string;
  transcription: string;
  durationMs: number;
  responseLatencyMs: number;
  relevanceScore: number;
  depthScore: number;
  structureScore: number;
  aiFeedback: string;
}

export interface BehavioralSegment {
  timestampStart: number;
  timestampEnd: number;
  dominantEmotion: string;
  emotionScores: Record<string, number>;
  eyeContactRatio: number;
  postureScore: number;
  confidenceScore: number;
  engagementScore: number;
  speechRateWpm: number;
  fillerWordCount: number;
}

export interface ParameterScore {
  parameter: string;
  icon: string;
  rawScore: number;
  weightedScore: number;
  weight: number;
  starRating: number;
  color: string;
  subMetrics: {
    name: string;
    score: number;
    evidence: string;
  }[];
  aiJustification: string;
  mentorOverride?: number;
  mentorNotes?: string;
}

export interface InterviewReport {
  sessionId: string;
  compositeScore: number;
  starRating: number;
  parameterScores: ParameterScore[];
  strengths: string[];
  weaknesses: string[];
  improvementPlan: { area: string; action: string; timeline: string }[];
  emotionTimeline: { time: number; emotion: string; confidence: number }[];
  narrativeSummary: string;
  peerBenchmark: { parameter: string; candidateScore: number; avgScore: number }[];
}

export interface MentorNote {
  id: string;
  sessionId: string;
  timestampRef?: number;
  text: string;
  type: 'observation' | 'feedback' | 'override_reason';
  createdAt: string;
}

// Room state
export interface InterviewRoomState {
  status: 'setup' | 'calibrating' | 'active' | 'paused' | 'ended';
  currentQuestionIndex: number;
  questions: InterviewQuestion[];
  answers: CandidateAnswer[];
  behavioralSegments: BehavioralSegment[];
  elapsedSeconds: number;
  totalDurationSeconds: number;
  isRecording: boolean;
  isMuted: boolean;
  currentEmotion: string;
  confidenceLevel: number;
  engagementLevel: number;
}
