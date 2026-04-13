export interface Article {
  id: string;
  title: string;
  titleCn: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  wordCount: number;
  vocabularyCount: number;
  paragraphs: Paragraph[];
  vocabulary: VocabularyItem[];
}

export interface Paragraph {
  id: number;
  english: string;
  chinese: string;
  words?: WordItem[];
}

export interface WordItem {
  text: string;
  isVocabulary: boolean;
  vocabId?: string;
}

export interface VocabularyItem {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  root?: string;
  example: string;
  category: string;
}

export interface UserProgress {
  articleId: string;
  completed: boolean;
  lastReadAt: string;
  learnedWords: string[];
}
