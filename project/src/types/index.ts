export type UserRole = 'student' | 'teacher';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}

export interface StudentProgress {
  id: string;
  studentId: string;
  currentModule: number;
  module1Completed: boolean;
  module2Completed: boolean;
  module3Completed: boolean;
  module4Completed: boolean;
  totalScore: number;
  level: number;
  createdAt: string;
  updatedAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: string;
}

export interface StudentBadge {
  id: string;
  studentId: string;
  badge: Badge;
  earnedAt: string;
}

export interface ProblemSubmission {
  id: string;
  studentId: string;
  problemText: string;
  problemImageUrl?: string;
  problemVoiceUrl?: string;
  aiCorrectedText?: string;
  createdAt: string;
  updatedAt: string;
}

// src/types.ts (CORRECTED)

export interface IdeaSubmission {
  id: string;
  studentId: string;
  // ✅ ADD THIS FIELD
  problemText: string; 
  ideaText: string;
  promptsUsed: string; // Or whatever type you defined for promptsUsed
  createdAt: string;
  updatedAt: string;
}

export interface ValidationResponse {
  id: string;
  studentId: string;
  // ✅ NEW REQUIRED FIELD
  quizResponses: Record<string, boolean>; 
  score: number;
  feedback: string;
  createdAt: string;
}

export interface IdeaPoster {
  id: string;
  studentId: string;
  ideaId: string;
  posterData: {
    problem: string;
    solution: string;
    impact: string;
  };
  posterImageUrl?: string;
  createdAt: string;
}

export interface TeacherFeedback {
  id: string;
  teacherId: string;
  studentId: string;
  submissionType: 'problem' | 'idea' | 'validation' | 'poster';
  submissionId: string;
  feedbackText: string;
  encouragement?: string;
  createdAt: string;
}

export interface Module {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  badge: string;
}
