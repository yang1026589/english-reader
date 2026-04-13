'use client';

import { VocabularyItem } from '@/types';
import { Volume2, BookOpen, X } from 'lucide-react';

interface VocabPopupProps {
  vocab: VocabularyItem;
  onClose: () => void;
  onMarkLearned: () => void;
  isLearned: boolean;
}

export function VocabPopup({ vocab, onClose, onMarkLearned, isLearned }: VocabPopupProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{vocab.word}</h3>
            <p className="text-blue-600 font-medium">{vocab.phonetic}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-gray-700 text-lg">{vocab.meaning}</p>
          </div>

          {vocab.root && (
            <div className="bg-amber-50 p-3 rounded-lg">
              <p className="text-sm text-amber-800">
                <span className="font-semibold">词根：</span>{vocab.root}
              </p>
            </div>
          )}

          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">例句：</span>{vocab.example}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {vocab.category}
            </span>
            
            <button
              onClick={onMarkLearned}
              disabled={isLearned}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                isLearned 
                  ? 'bg-green-100 text-green-700 cursor-default' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isLearned ? '已掌握' : '标记已学'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
