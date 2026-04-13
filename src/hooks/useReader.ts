'use client';

import { useState, useCallback } from 'react';
import { Article, VocabularyItem } from '@/types';

export function useTTS() {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = useCallback((text: string, onEnd?: () => void) => {
    if (!window.speechSynthesis) {
      console.warn('Web Speech API not supported');
      return;
    }

    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      onEnd?.();
    };
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }, []);

  return { speak, stop, isSpeaking };
}

export function useVocabulary(article: Article) {
  const [selectedWord, setSelectedWord] = useState<VocabularyItem | null>(null);
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());

  const handleWordClick = useCallback((word: string) => {
    const vocab = article.vocabulary.find(v => 
      v.word.toLowerCase() === word.toLowerCase()
    );
    if (vocab) {
      setSelectedWord(vocab);
    }
  }, [article.vocabulary]);

  const markAsLearned = useCallback((wordId: string) => {
    setLearnedWords(prev => new Set([...prev, wordId]));
  }, []);

  const closePopup = useCallback(() => {
    setSelectedWord(null);
  }, []);

  return {
    selectedWord,
    learnedWords,
    handleWordClick,
    markAsLearned,
    closePopup
  };
}
