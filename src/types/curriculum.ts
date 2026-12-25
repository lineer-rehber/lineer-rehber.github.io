export type Language = 'tr' | 'en';

export type Difficulty = 'Temel' | 'Orta' | 'İleri';

export type StudyBlockKind = 'definition' | 'theorem' | 'rule' | 'note' | 'warning';

export type DiagramId =
  | 'matrix-mul-row-col'
  | 'vector-addition-norm'
  | 'system-2d-three-cases'
  | 'echelon-pivots-free'
  | 'det-area-orientation'
  | 'subspace-origin-plane'
  | 'span-vs-independence'
  | 'basis-coordinate-grid'
  | 'inner-product-angle'
  | 'gram-schmidt-step'
  | 'linear-map-grid-transform'
  | 'kernel-image-rank-nullity'
  | 'change-of-basis-commutative'
  | 'eigenvector-invariant-line';

export type LessonBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'formula'; latex: string; caption?: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'callout'; kind: StudyBlockKind; title: string; body: string[]; latex?: string }
  | { type: 'table'; headers: string[]; rows: string[][]; caption?: string }
  | { type: 'diagram'; diagramId: DiagramId; caption?: string };

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
}

export interface TryItQuestion {
  id: string;
  difficulty: Difficulty;
  prompt: string;
  hint?: string;
  answer: string;
  steps: string[];
}

export interface TopicContent {
  id: string;
  chapterId: string;
  number: string;
  title: string;
  shortSummary: string;
  pdfPages: string;
  blocks: LessonBlock[];
  workedExamples: WorkedExample[];
  tryIt: TryItQuestion[];
}

export interface PracticeQuestion {
  id: string;
  chapterId: string;
  topicRef: string;
  difficulty: Difficulty;
  prompt: string;
  hint?: string;
  answer: string;
  steps: string[];
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  topicId: string;
  topicLabel: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface VideoResource {
  id: string;
  title: string;
  channel: string;
  url: string;
  language: 'TR' | 'EN' | 'EN (TR Altyazı)';
  note?: string;
  noteEn?: string;
}

export interface TopicMeta {
  id: string;
  chapterId: string;
  number: string;
  title: string;
  shortSummary: string;
}

export interface ChapterMeta {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  pdfPages: string;
  topics: TopicMeta[];
}

export interface ProgressState {
  completedTopics: string[];
  solvedTryIt: string[];
  solvedPractice: string[];
  quizAnswers: Record<string, number>;
  quizWrongIds: string[];
  lastVisitedPath?: string;
}
