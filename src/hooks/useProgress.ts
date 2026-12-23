import { useCallback, useEffect, useState } from 'react';
import type { ProgressState } from '../types/curriculum';

const STORAGE_KEY = 'lineer-rehber-progress-v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedTopics: [],
  solvedTryIt: [],
  solvedPractice: [],
  quizAnswers: {},
  quizWrongIds: [],
};

function readProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      solvedTryIt: Array.isArray(parsed.solvedTryIt) ? parsed.solvedTryIt : [],
      solvedPractice: Array.isArray(parsed.solvedPractice) ? parsed.solvedPractice : [],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      quizWrongIds: Array.isArray(parsed.quizWrongIds) ? parsed.quizWrongIds : [],
      lastVisitedPath: typeof parsed.lastVisitedPath === 'string' ? parsed.lastVisitedPath : undefined,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => readProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or privacy errors
    }
  }, [progress]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setProgress(readProgress());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleTopicCompleted = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      return {
        ...prev,
        completedTopics: exists
          ? prev.completedTopics.filter((id) => id !== topicId)
          : [...prev.completedTopics, topicId],
      };
    });
  }, []);

  const toggleTryItSolved = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.solvedTryIt.includes(questionId);
      return {
        ...prev,
        solvedTryIt: exists
          ? prev.solvedTryIt.filter((id) => id !== questionId)
          : [...prev.solvedTryIt, questionId],
      };
    });
  }, []);

  const togglePracticeSolved = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.solvedPractice.includes(questionId);
      return {
        ...prev,
        solvedPractice: exists
          ? prev.solvedPractice.filter((id) => id !== questionId)
          : [...prev.solvedPractice, questionId],
      };
    });
  }, []);

  const recordQuizAnswer = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      setProgress((prev) => {
        const nextWrong = new Set(prev.quizWrongIds);
        if (isCorrect) {
          nextWrong.delete(questionId);
        } else {
          nextWrong.add(questionId);
        }
        return {
          ...prev,
          quizAnswers: {
            ...prev.quizAnswers,
            [questionId]: selectedIndex,
          },
          quizWrongIds: Array.from(nextWrong),
        };
      });
    },
    [],
  );

  const resetQuizAnswers = useCallback((questionIds?: string[]) => {
    setProgress((prev) => {
      if (!questionIds) {
        return { ...prev, quizAnswers: {}, quizWrongIds: [] };
      }
      const nextAnswers = { ...prev.quizAnswers };
      const idSet = new Set(questionIds);
      for (const id of idSet) {
        delete nextAnswers[id];
      }
      return {
        ...prev,
        quizAnswers: nextAnswers,
        quizWrongIds: prev.quizWrongIds.filter((id) => !idSet.has(id)),
      };
    });
  }, []);

  const setLastVisitedPath = useCallback((path: string) => {
    setProgress((prev) => {
      if (prev.lastVisitedPath === path) return prev;
      return { ...prev, lastVisitedPath: path };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    toggleTopicCompleted,
    toggleTryItSolved,
    togglePracticeSolved,
    recordQuizAnswer,
    resetQuizAnswers,
    setLastVisitedPath,
    resetAllProgress,
  };
}
