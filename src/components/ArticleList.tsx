'use client';

import { articlesList, categories } from '@/data/catalog';
import { BookOpen, ChevronRight } from 'lucide-react';

interface ArticleListProps {
  onSelectArticle: (id: string) => void;
  currentArticleId?: string;
}

export function ArticleList({ onSelectArticle, currentArticleId }: ArticleListProps) {
  return (
    <div className="space-y-8">
      {categories.map((category) => {
        const categoryArticles = articlesList.filter(a => a.category === category.id);
        
        return (
          <div key={category.id}>
            <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span>{category.icon}</span>
              <span>{category.name}</span>
              <span className="text-sm font-normal text-gray-500">({categoryArticles.length}篇)</span>
            </h2>
            
            <div className="grid gap-2">
              {categoryArticles.map((article) => (
                <button
                  key={article.id}
                  onClick={() => onSelectArticle(article.id)}
                  className={`flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                    currentArticleId === article.id
                      ? 'bg-blue-50 border border-blue-200'
                      : 'bg-white border border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className={`w-4 h-4 ${
                      currentArticleId === article.id ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <div>
                      <p className={`font-medium ${
                        currentArticleId === article.id ? 'text-blue-900' : 'text-gray-700'
                      }`}>
                        {article.titleCn}
                      </p>
                      <p className="text-sm text-gray-500">{article.title}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded ${
                      article.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                      article.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {article.difficulty === 'easy' ? '简单' :
                       article.difficulty === 'medium' ? '中等' : '困难'}
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
