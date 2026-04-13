'use client';

import { useState, useEffect } from 'react';
import { VocabularyItem } from '@/types';
import { BookOpen, Star, Trash2, X, Volume2 } from 'lucide-react';
import { useTTS } from '@/hooks/useReader';

interface VocabBookProps {
  learnedWords: string[];
  allVocabulary: VocabularyItem[];
  onRemoveWord?: (wordId: string) => void;
  onClose: () => void;
}

export function VocabBook({ learnedWords, allVocabulary, onRemoveWord, onClose }: VocabBookProps) {
  const [filter, setFilter] = useState<'all' | 'learned'>('learned');
  const [searchTerm, setSearchTerm] = useState('');
  const { speak } = useTTS();

  const learnedVocab = allVocabulary.filter(v => learnedWords.includes(v.id));
  
  const displayVocab = filter === 'learned' ? learnedVocab : allVocabulary;
  
  const filteredVocab = searchTerm 
    ? displayVocab.filter(v => 
        v.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.meaning.includes(searchTerm)
      )
    : displayVocab;

  // Group by category
  const groupedByCategory = filteredVocab.reduce((acc, vocab) => {
    if (!acc[vocab.category]) acc[vocab.category] = [];
    acc[vocab.category].push(vocab);
    return acc;
  }, {} as Record<string, VocabularyItem[]>);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-blue-600" />
              单词本
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-4 text-sm mb-4">
            <span className="text-gray-600">
              已掌握: <span className="font-semibold text-green-600">{learnedVocab.length}</span> 词
            </span>
            <span className="text-gray-600">
              总词汇: <span className="font-semibold text-blue-600">{allVocabulary.length}</span> 词
            </span>
          </div>

          {/* Filter & Search */}
          <div className="flex gap-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setFilter('learned')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filter === 'learned' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600'
                }`}
              >
                已学单词
              </button>
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filter === 'all' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600'
                }`}
              >
                全部词汇
              </button>
            </div>
            <input
              type="text"
              placeholder="搜索单词..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Vocab List */}
        <div className="flex-1 overflow-y-auto p-6">
          {Object.entries(groupedByCategory).length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              {searchTerm ? '没有找到匹配的单词' : '还没有学习任何单词'}
            </p>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedByCategory).map(([category, words]) => (
                <div key={category}>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    {category} ({words.length})
                  </h3>
                  <div className="space-y-2">
                    {words.map((vocab) => (
                      <div 
                        key={vocab.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">{vocab.word}</span>
                            <span className="text-blue-600 text-sm">{vocab.phonetic}</span>
                            <button
                              onClick={() => speak(vocab.word)}
                              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-gray-600 text-sm">{vocab.meaning}</p>
                        </div>
                        
                        {filter === 'learned' && onRemoveWord && (
                          <button
                            onClick={() => onRemoveWord(vocab.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            title="从单词本移除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
