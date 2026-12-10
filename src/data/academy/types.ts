export type PillarId = 'pilar-1' | 'pilar-2' | 'pilar-3' | 'pilar-4';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyLesson {
  id: string;
  moduleNumber: number;
  title: string;
  estimatedMinutes: number;
  introduction: string;
  detailedExplanation: string[];
  practicalExamples: {
    title: string;
    detail: string;
  }[];
  realSalesSituations: {
    scenario: string;
    dialogueOrAction: string;
  }[];
  commonErrors: string[];
  howToFixErrors: string[];
  practicalExercise: {
    prompt: string;
    guidance: string;
  };
  dailyTask: string;
  quiz: QuizQuestion[];
}

export interface AcademyPillar {
  id: PillarId;
  order: number;
  shortTitle: string;
  title: string;
  objective: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  modules: AcademyLesson[];
}

export interface QuizAttemptRecord {
  selectedAnswers: number[];
  correctCount: number;
  totalQuestions: number;
  pointsEarned: number;
  submittedAt: string;
}

export interface LearningHistoryEntry {
  id: string;
  pillarId: PillarId;
  lessonId: string;
  lessonTitle: string;
  action: 'lesson_opened' | 'lesson_completed' | 'quiz_submitted' | 'exercise_saved';
  detail: string;
  timestamp: string;
}

export interface StudentAcademyProgress {
  completedLessonIds: string[];
  exerciseResponses: Record<string, string>;
  quizAttempts: Record<string, QuizAttemptRecord>;
  totalScore: number;
  lastOpenedRef: {
    pillarId: PillarId;
    lessonId: string;
  } | null;
  history: LearningHistoryEntry[];
  updatedAt: string | null;
}

export function createEmptyAcademyProgress(): StudentAcademyProgress {
  return {
    completedLessonIds: [],
    exerciseResponses: {},
    quizAttempts: {},
    totalScore: 0,
    lastOpenedRef: null,
    history: [],
    updatedAt: null,
  };
}
