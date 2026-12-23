import type {
  ChapterMeta,
  Language,
  PracticeQuestion,
  QuizQuestion,
  TopicContent,
  TopicMeta,
} from '../types/curriculum';
import { ALL_TOPICS as ALL_TOPICS_TR, CHAPTERS as CHAPTERS_TR } from './curriculum';
import { CHAPTERS_EN } from './en/curriculum';
import { CH01_TOPICS } from './topics/ch01';
import { CH02_TOPICS } from './topics/ch02';
import { CH03_TOPICS } from './topics/ch03';
import { CH04_TOPICS } from './topics/ch04';
import { CH05_TOPICS } from './topics/ch05';
import { CH06_TOPICS } from './topics/ch06';
import { CH07_TOPICS } from './topics/ch07';
import { CH01_PRACTICE } from './practice/ch01';
import { CH02_PRACTICE } from './practice/ch02';
import { CH03_PRACTICE } from './practice/ch03';
import { CH04_PRACTICE } from './practice/ch04';
import { CH05_PRACTICE } from './practice/ch05';
import { CH06_PRACTICE } from './practice/ch06';
import { CH07_PRACTICE } from './practice/ch07';
import { GENERAL_QUIZ } from './quiz/generalQuiz';
import { CH01_TOPICS_EN } from './en/topics/ch01';
import { CH02_TOPICS_EN } from './en/topics/ch02';
import { CH03_TOPICS_EN } from './en/topics/ch03';
import { CH04_TOPICS_EN } from './en/topics/ch04';
import { CH05_TOPICS_EN } from './en/topics/ch05';
import { CH06_TOPICS_EN } from './en/topics/ch06';
import { CH07_TOPICS_EN } from './en/topics/ch07';
import { CH01_PRACTICE_EN } from './en/practice/ch01';
import { CH02_PRACTICE_EN } from './en/practice/ch02';
import { CH03_PRACTICE_EN } from './en/practice/ch03';
import { CH04_PRACTICE_EN } from './en/practice/ch04';
import { CH05_PRACTICE_EN } from './en/practice/ch05';
import { CH06_PRACTICE_EN } from './en/practice/ch06';
import { CH07_PRACTICE_EN } from './en/practice/ch07';
import { GENERAL_QUIZ_EN } from './en/quiz/generalQuiz';

const ALL_TOPICS_EN: TopicMeta[] = CHAPTERS_EN.flatMap((c) => c.topics);

export const ALL_TOPIC_CONTENTS: TopicContent[] = [
  ...CH01_TOPICS,
  ...CH02_TOPICS,
  ...CH03_TOPICS,
  ...CH04_TOPICS,
  ...CH05_TOPICS,
  ...CH06_TOPICS,
  ...CH07_TOPICS,
];

export const ALL_TOPIC_CONTENTS_EN: TopicContent[] = [
  ...CH01_TOPICS_EN,
  ...CH02_TOPICS_EN,
  ...CH03_TOPICS_EN,
  ...CH04_TOPICS_EN,
  ...CH05_TOPICS_EN,
  ...CH06_TOPICS_EN,
  ...CH07_TOPICS_EN,
];

const TOPIC_MAP_TR = new Map<string, TopicContent>(
  ALL_TOPIC_CONTENTS.map((topic) => [topic.id, topic]),
);
const TOPIC_MAP_EN = new Map<string, TopicContent>(
  ALL_TOPIC_CONTENTS_EN.map((topic) => [topic.id, topic]),
);

export const PRACTICE_BY_CHAPTER: Record<string, PracticeQuestion[]> = {
  ch1: CH01_PRACTICE,
  ch2: CH02_PRACTICE,
  ch3: CH03_PRACTICE,
  ch4: CH04_PRACTICE,
  ch5: CH05_PRACTICE,
  ch6: CH06_PRACTICE,
  ch7: CH07_PRACTICE,
};

export const PRACTICE_BY_CHAPTER_EN: Record<string, PracticeQuestion[]> = {
  ch1: CH01_PRACTICE_EN,
  ch2: CH02_PRACTICE_EN,
  ch3: CH03_PRACTICE_EN,
  ch4: CH04_PRACTICE_EN,
  ch5: CH05_PRACTICE_EN,
  ch6: CH06_PRACTICE_EN,
  ch7: CH07_PRACTICE_EN,
};

export const ALL_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  ...CH01_PRACTICE,
  ...CH02_PRACTICE,
  ...CH03_PRACTICE,
  ...CH04_PRACTICE,
  ...CH05_PRACTICE,
  ...CH06_PRACTICE,
  ...CH07_PRACTICE,
];

export const ALL_PRACTICE_QUESTIONS_EN: PracticeQuestion[] = [
  ...CH01_PRACTICE_EN,
  ...CH02_PRACTICE_EN,
  ...CH03_PRACTICE_EN,
  ...CH04_PRACTICE_EN,
  ...CH05_PRACTICE_EN,
  ...CH06_PRACTICE_EN,
  ...CH07_PRACTICE_EN,
];

export const GENERAL_QUIZ_QUESTIONS: QuizQuestion[] = GENERAL_QUIZ;
export const GENERAL_QUIZ_QUESTIONS_EN: QuizQuestion[] = GENERAL_QUIZ_EN;

export function getChapters(lang: Language): ChapterMeta[] {
  return lang === 'en' ? CHAPTERS_EN : CHAPTERS_TR;
}

export function getAllTopics(lang: Language): TopicMeta[] {
  return lang === 'en' ? ALL_TOPICS_EN : ALL_TOPICS_TR;
}

export function getChapterMeta(chapterId: string, lang: Language = 'tr'): ChapterMeta | undefined {
  return getChapters(lang).find((c) => c.id === chapterId);
}

export function getTopicContent(topicId: string, lang: Language = 'tr'): TopicContent | undefined {
  return (lang === 'en' ? TOPIC_MAP_EN : TOPIC_MAP_TR).get(topicId);
}

export function getPracticeQuestionsForChapter(
  chapterId: string,
  lang: Language = 'tr',
): PracticeQuestion[] {
  const map = lang === 'en' ? PRACTICE_BY_CHAPTER_EN : PRACTICE_BY_CHAPTER;
  return map[chapterId] ?? [];
}

export function getAllPracticeQuestions(lang: Language = 'tr'): PracticeQuestion[] {
  return lang === 'en' ? ALL_PRACTICE_QUESTIONS_EN : ALL_PRACTICE_QUESTIONS;
}

export function getGeneralQuizQuestions(lang: Language = 'tr'): QuizQuestion[] {
  return lang === 'en' ? GENERAL_QUIZ_QUESTIONS_EN : GENERAL_QUIZ_QUESTIONS;
}
