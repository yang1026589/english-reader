'use client';

import { Article, Paragraph } from '@/types';
import { Volume2, Play, Pause } from 'lucide-react';
import { useTTS } from '@/hooks/useReader';

interface ArticleReaderProps {
  article: Article;
  onWordClick: (word: string) => void;
  learnedWords: Set<string>;
}

export function ArticleReader({ article, onWordClick, learnedWords }: ArticleReaderProps) {
  const { speak, stop, isSpeaking } = useTTS();

  const handleSentenceClick = (text: string) => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  const isWordLearned = (word: string) => {
    return learnedWords.has(word.toLowerCase());
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-3">
          {article.category}
        </span>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{article.title}</h1>
        <p className="text-xl text-gray-600">{article.titleCn}</p>
        <div className="flex justify-center gap-4 mt-4 text-sm text-gray-500">
          <span>{article.wordCount} 词</span>
          <span>•</span>
          <span>{article.vocabularyCount} 核心词汇</span>
          <span>•</span>
          <span className="capitalize">{article.difficulty}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6 bg-gray-100 rounded-full h-2">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all"
          style={{ width: `${(learnedWords.size / article.vocabularyCount) * 100}%` }}
        />
      </div>
      <p className="text-sm text-gray-500 text-center mb-8">
        已掌握 {learnedWords.size} / {article.vocabularyCount} 词
      </p>

      {/* Content */}
      <div className="space-y-6">
        {article.paragraphs.map((para) => (
          <div 
            key={para.id}
            className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            {/* English */}
            <div className="mb-3">
              <div className="flex items-start gap-3">
                <button
                  onClick={() => handleSentenceClick(para.english)}
                  className="mt-1 p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                >
                  {isSpeaking ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <p className="text-lg leading-relaxed text-gray-800 flex-1">
                  {para.words && para.words.length > 0 ? (
                    para.words.map((word, idx) => (
                      <span
                        key={idx}
                        onClick={() => word.isVocabulary && onWordClick(word.text)}
                        className={`cursor-pointer transition-colors ${
                          word.isVocabulary 
                            ? isWordLearned(word.text)
                              ? 'text-green-600 font-medium hover:text-green-700'
                              : 'text-blue-600 font-medium hover:text-blue-800 hover:underline'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {word.text}
                      </span>
                    ))
                  ) : (
                    para.english.split(' ').map((word, idx) => {
                      const cleanWord = word.replace(/[^a-zA-Z]/g, '');
                      const isVocab = article.vocabulary.some(v => 
                        v.word.toLowerCase() === cleanWord.toLowerCase()
                      );
                      return (
                        <span
                          key={idx}
                          onClick={() => isVocab && onWordClick(cleanWord)}
                          className={`cursor-pointer transition-colors ${
                            isVocab 
                              ? isWordLearned(cleanWord)
                                ? 'text-green-600 font-medium hover:text-green-700'
                                : 'text-blue-600 font-medium hover:text-blue-800 hover:underline'
                              : 'hover:bg-gray-100'
                          }`}
                        >
                          {word}{' '}
                        </span>
                      );
                    })
                  )}
                </p>
              </div>
            </div>

            {/* Chinese */}
            <p className="text-gray-600 pl-11 border-l-2 border-gray-200">
              {para.chinese}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
