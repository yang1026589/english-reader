'use client';

import { useProgress } from '@/hooks/useProgress';
import { articlesList } from '@/data/catalog';
import { BookOpen, Clock, Target, Trophy, RotateCcw, TrendingUp, Calendar } from 'lucide-react';
import { useState } from 'react';

export function ProgressPage() {
  const { progress, isLoaded, resetProgress, addStudyTime } = useProgress();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  if (!isLoaded) {
    return <div className="text-center py-12">加载中...</div>;
  }

  const totalWords = 4000;
  const learnedCount = progress.learnedWords.length;
  const completedCount = progress.completedArticles.length;
  const totalArticles = articlesList.length;
  
  const wordProgress = Math.round((learnedCount / totalWords) * 100);
  const articleProgress = Math.round((completedCount / totalArticles) * 100);

  // Calculate study streak (mock data for now)
  const studyStreak = Math.floor(progress.studyTime / 30); // Rough estimate

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">学习进度</h2>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <BookOpen className="w-5 h-5" />
            <span className="text-sm font-medium">已学单词</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{learnedCount}</p>
          <p className="text-sm text-gray-500">/ {totalWords}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <Target className="w-5 h-5" />
            <span className="text-sm font-medium">完成文章</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{completedCount}</p>
          <p className="text-sm text-gray-500">/ {totalArticles}篇</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-amber-600 mb-2">
            <Clock className="w-5 h-5" />
            <span className="text-sm font-medium">学习时长</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{progress.studyTime}</p>
          <p className="text-sm text-gray-500">分钟</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-purple-600 mb-2">
            <Trophy className="w-5 h-5" />
            <span className="text-sm font-medium">连续学习</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{studyStreak}</p>
          <p className="text-sm text-gray-500">天</p>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          详细进度
        </h3>
        
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">词汇掌握</span>
              <span className="font-medium text-gray-900">{wordProgress}%</span>
            </div>
            <div className="bg-gray-100 rounded-full h-3">
              <div 
                className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(wordProgress, 2)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">文章阅读</span>
              <span className="font-medium text-gray-900">{articleProgress}%</span>
            </div>
            <div className="bg-gray-100 rounded-full h-3">
              <div 
                className="bg-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(articleProgress, 2)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Study Plan */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-green-600" />
          学习计划
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600 font-medium">每日目标</p>
            <p className="text-2xl font-bold text-blue-900 mt-1">20</p>
            <p className="text-xs text-blue-500">新单词 / 天</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600 font-medium">预计完成</p>
            <p className="text-2xl font-bold text-green-900 mt-1">
              {Math.ceil((totalWords - learnedCount) / 20)}
            </p>
            <p className="text-xs text-green-500">天 (按当前速度)</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-600 font-medium">已学文章</p>
            <p className="text-2xl font-bold text-purple-900 mt-1">{completedCount}</p>
            <p className="text-xs text-purple-500">篇 / 40篇</p>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      <div className="flex justify-end">
        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            重置进度
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">确定重置所有进度？</span>
            <button
              onClick={() => {
                resetProgress();
                setShowResetConfirm(false);
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              确认
            </button>
            <button
              onClick={() => setShowResetConfirm(false)}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              取消
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
