'use client';

import { useState, useEffect, useCallback } from 'react';

interface Progress {
  learnedWords: string[];
  completedArticles: string[];
  lastReadArticleId: string;
  studyTime: number; // minutes
}

const STORAGE_KEY = 'english-reader-progress';

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({
    learnedWords: [],
    completedArticles: [],
    lastReadArticleId: '1',
    studyTime: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setProgress(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load progress:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress, isLoaded]);

  const addLearnedWord = useCallback((wordId: string) => {
    setProgress(prev => ({
      ...prev,
      learnedWords: [...new Set([...prev.learnedWords, wordId])],
    }));
  }, []);

  const markArticleComplete = useCallback((articleId: string) => {
    setProgress(prev => ({
      ...prev,
      completedArticles: [...new Set([...prev.completedArticles, articleId])],
    }));
  }, []);

  const setLastReadArticle = useCallback((articleId: string) => {
    setProgress(prev => ({
      ...prev,
      lastReadArticleId: articleId,
    }));
  }, []);

  const addStudyTime = useCallback((minutes: number) => {
    setProgress(prev => ({
      ...prev,
      studyTime: prev.studyTime + minutes,
    }));
  }, []);

  const removeLearnedWord = useCallback((wordId: string) => {
    setProgress(prev => ({
      ...prev,
      learnedWords: prev.learnedWords.filter(id => id !== wordId),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({
      learnedWords: [],
      completedArticles: [],
      lastReadArticleId: '1',
      studyTime: 0,
    });
  }, []);

  return {
    progress,
    isLoaded,
    addLearnedWord,
    removeLearnedWord,
    markArticleComplete,
    setLastReadArticle,
    addStudyTime,
    resetProgress,
  };
}
