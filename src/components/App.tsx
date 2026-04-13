'use client';

import { useState } from 'react';
import { ArticleList } from './ArticleList';
import { ReaderPage } from './ReaderPage';
import { ProgressPage } from './ProgressPage';
import { VocabBook } from './VocabBook';
import { articlesList } from '@/data/catalog';
import { useProgress } from '@/hooks/useProgress';
import { sampleArticle } from '@/data/articles';
import { ChevronLeft, BookOpen, List, BarChart3, BookMarked } from 'lucide-react';

type ViewType = 'list' | 'reader' | 'progress';

export function App() {
  const [view, setView] = useState<ViewType>('list');
  const [currentArticleId, setCurrentArticleId] = useState<string>('1');
  const [showVocabBook, setShowVocabBook] = useState(false);
  const { progress, removeLearnedWord } = useProgress();

  const handleSelectArticle = (id: string) => {
    setCurrentArticleId(id);
    setView('reader');
  };

  const currentArticle = articlesList.find(a => a.id === currentArticleId);

  // Calculate overall progress
  const totalWords = 4000;
  const learnedCount = progress.learnedWords.length;
  const wordProgress = Math.round((learnedCount / totalWords) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">EnglishReader</h1>
              <p className="text-xs text-gray-500">已掌握 {wordProgress}% 词汇</p>
            </div>
          </div>
          
          <nav className="flex gap-2 items-center">
            <button 
              onClick={() => setView('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                view === 'list' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <List className="w-4 h-4" />
              文章
            </button>
            <button 
              onClick={() => setView('reader')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                view === 'reader' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              阅读
            </button>
            <button 
              onClick={() => setShowVocabBook(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <BookMarked className="w-4 h-4" />
              单词本
              {learnedCount > 0 && (
                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {learnedCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setView('progress')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                view === 'progress' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              进度
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {view === 'list' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">选择文章</h2>
              <p className="text-gray-600">共40篇文章，覆盖8大主题，4000个四级核心词汇</p>
              <div className="mt-4 flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 bg-green-100 rounded"></span>
                  简单
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 bg-yellow-100 rounded"></span>
                  中等
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 bg-red-100 rounded"></span>
                  困难
                </span>
              </div>
            </div>
            <ArticleList 
              onSelectArticle={handleSelectArticle}
              currentArticleId={currentArticleId}
            />
          </div>
        )}

        {view === 'reader' && (
          <div>
            <button
              onClick={() => setView('list')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
            >
              <ChevronLeft className="w-4 h-4" />
              返回列表
            </button>
            
            {currentArticle && (
              <div className="mb-6 bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-600">
                  正在阅读：{currentArticle.titleCn} ({currentArticle.title})
                </p>
                <p className="text-xs text-blue-500 mt-1">
                  {currentArticle.category === 'workplace' && currentArticle.id === '1' 
                    ? '✅ 完整内容' 
                    : '⏳ 内容生成中'}
                </p>
              </div>
            )}
            
            <ReaderPage articleId={currentArticleId} />
          </div>
        )}

        {view === 'progress' && <ProgressPage />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>EnglishReader - 通过语境学习英语四级词汇</p>
          <p className="mt-1">已学习 {progress.studyTime} 分钟 · 掌握 {learnedCount} 个单词</p>
        </div>
      </footer>

      {/* Vocab Book Modal */}
      {showVocabBook && (
        <VocabBook
          learnedWords={progress.learnedWords}
          allVocabulary={sampleArticle.vocabulary}
          onRemoveWord={removeLearnedWord}
          onClose={() => setShowVocabBook(false)}
        />
      )}
    </div>
  );
}
