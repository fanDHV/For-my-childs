export type GradeId = 'lop-7' | 'lop-9';

export type SubjectId = string;

export type TermId = string;

export type QuizMode = 'practice';

export type QuestionType = 'multiple_choice' | 'true_false' | 'essay';

export type SubjectAccentColor =
  | 'cobalt'
  | 'amber'
  | 'emerald'
  | 'terracotta'
  | 'violet'
  | 'rose';

export interface GradeInfo {
  id: GradeId;
  name: string;
  shortLabel: string;
  ageRange: string;
  description: string;
}

export interface SubjectInfo {
  id: SubjectId;
  gradeId?: GradeId;
  name: string;
  shortDescription: string;
  accentColor: SubjectAccentColor;
  imageUrl?: string;
  imageAlt?: string;
  order?: number;
}

export interface TermInfo {
  id: TermId;
  name: string;
  shortName: string;
  order: number;
}

export interface MultipleChoiceOption {
  id: string;
  label: string;
  text: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  type: 'multiple_choice';
  isSample: boolean;
  sectionLabel?: string;
  prompt: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  options: MultipleChoiceOption[];
  correctOptionId: string | null;
  correctOptionIds?: string[];
  requiresTeacherConfirmation?: boolean;
  reviewNote?: string;
  explanation: string;
}

export interface TrueFalseStatement {
  id: string;
  label: string;
  text: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion {
  id: string;
  type: 'true_false';
  isSample: boolean;
  sectionLabel?: string;
  prompt: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  referenceTable?: EssayTableData;
  statements: TrueFalseStatement[];
  requiresTeacherConfirmation?: boolean;
  reviewNote?: string;
  explanation: string;
}

export interface EssayTableData {
  title?: string;
  headers: string[];
  rows: string[][];
  totalRow?: string[];
  note?: string;
}

export type QuestionDiagramType =
  | 'staircase_circuit'
  | 'board_circuit'
  | 'prism_refraction'
  | 'lens_cases'
  | 'converging_lens_real'
  | 'diverging_lens';

export interface EssayQuestion {
  id: string;
  type: 'essay';
  isSample: boolean;
  sectionLabel?: string;
  prompt: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  sampleAnswer: string;
  keyPoints: string[];
  explanation: string;
  requiresTeacherConfirmation?: boolean;
  reviewNote?: string;
  referenceTable?: EssayTableData;
  solutionTable?: EssayTableData;
  diagramType?: QuestionDiagramType;
}

export type QuizQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | EssayQuestion;

export interface QuizUnit {
  id: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  termId: TermId;
  termName?: string;
  order?: number;
  title: string;
  description: string;
  isSamplePack: boolean;
  questions: QuizQuestion[];
}

export interface SubjectQuestionFile {
  gradeId: GradeId;
  subjectId: SubjectId;
  subjectName?: string;
  shortDescription?: string;
  accentColor?: SubjectAccentColor;
  imageUrl?: string;
  imageAlt?: string;
  subjectOrder?: number;
  units: QuizUnit[];
}

export type EssaySelfRating = 'mastered' | 'review' | null;

export interface QuizAnswersState {
  multipleChoice: Record<string, string>;
  multipleSelect?: Record<string, string[]>;
  trueFalse: Record<string, Record<string, boolean>>;
  essayText: Record<string, string>;
  essaySelfRating: Record<string, EssaySelfRating>;
  checkedQuestions: Record<string, boolean>;
}

export interface QuizGradingSummary {
  correctObjectiveItems: number;
  totalObjectiveItems: number;
  incorrectObjectiveItems: number;
  unansweredObjectiveItems: number;
  pendingReviewCount: number;
  mcCorrectCount: number;
  mcTotalCount: number;
  tfCorrectStatements: number;
  tfTotalStatements: number;
  essayAnsweredCount: number;
  essayTotalCount: number;
  percentage: number;
}

export interface QuizAttemptRecord {
  unitId: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  termId: TermId;
  unitTitle: string;
  mode: QuizMode;
  correctObjectiveItems: number;
  totalObjectiveItems: number;
  essayAnsweredCount: number;
  essayTotalCount: number;
  percentage: number;
  completedAt: string;
}
