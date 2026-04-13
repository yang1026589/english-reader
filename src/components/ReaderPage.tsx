'use client';

import { useState, useEffect } from 'react';
import { ArticleReader } from '@/components/ArticleReader';
import { VocabPopup } from '@/components/VocabPopup';
import { useVocabulary } from '@/hooks/useReader';
import { useProgress } from '@/hooks/useProgress';
import { allArticles, sampleArticle } from '@/data/articles';
import { Article } from '@/types';

interface ReaderPageProps {
  articleId?: string;
}

export function ReaderPage({ articleId = '1' }: ReaderPageProps) {
  const [article, setArticle] = useState<Article>(sampleArticle);
  const [isLoading, setIsLoading] = useState(true);

  const {
    selectedWord,
    learnedWords,
    handleWordClick,
    markAsLearned: markVocabLearned,
    closePopup
  } = useVocabulary(article);

  const { addLearnedWord, setLastReadArticle } = useProgress();

  // Load article data
  useEffect(() => {
    setIsLoading(true);
    const loadedArticle = allArticles[articleId] || sampleArticle;
    setArticle(loadedArticle);
    setLastReadArticle(articleId);
    setIsLoading(false);
  }, [articleId, setLastReadArticle]);

  // Sync local vocab state with global progress
  const handleMarkLearned = (wordId: string) => {
    markVocabLearned(wordId);
    addLearnedWord(wordId);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Check if this is a placeholder article (only has first paragraph)
  const isPlaceholder = article.paragraphs.length <= 1;

  return (
    <>
      {isPlaceholder && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-amber-800 font-medium">⚠️ 文章内容待完善</p>
          <p className="text-amber-600 text-sm mt-1">
            当前文章为占位符，完整内容正在生成中。您可以先体验功能流程。
          </p>
        </div>
      )}

      <ArticleReader 
        article={article}
        onWordClick={handleWordClick}
        learnedWords={learnedWords}
      />

      {selectedWord && (
        <VocabPopup
          vocab={selectedWord}
          onClose={closePopup}
          onMarkLearned={() => handleMarkLearned(selectedWord.id)}
          isLearned={learnedWords.has(selectedWord.id)}
        />
      )}
    </>
  );
}
