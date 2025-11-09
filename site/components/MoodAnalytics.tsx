/**
 * Mood Analytics Dashboard
 * Comprehensive mood tracking and analysis component
 */

'use client';

import { useState, useEffect } from 'react';
import { MoodPrediction, aggregateMoodScores, getMoodCategory } from '@/lib/moodPrediction';

interface MoodEntry {
  id: string;
  timestamp: number;
  prediction: MoodPrediction;
  type: 'journal' | 'chat';
  text?: string;
}

interface MoodAnalyticsProps {
  className?: string;
  timeRange?: 'week' | 'month' | 'all';
}

export default function MoodAnalytics({ className = '', timeRange = 'week' }: MoodAnalyticsProps) {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null);

  // Load mood data from localStorage
  useEffect(() => {
    const loadMoodData = () => {
      try {
        // Load journal entries with mood data
        const journalEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
        // Load chat mood history (if available)
        const chatMoodHistory = JSON.parse(localStorage.getItem('moodPredictions') || '[]');
        
        const entries: MoodEntry[] = [];
        
        // Process journal entries
        journalEntries.forEach((entry: any) => {
          if (entry.mood) {
            entries.push({
              id: entry.id?.toString() || Date.now().toString(),
              timestamp: new Date(entry.timestamp).getTime(),
              prediction: entry.mood,
              type: 'journal',
              text: entry.text
            });
          }
        });
        
        // Process chat mood history
        chatMoodHistory.forEach((entry: any) => {
          entries.push({
            id: entry.timestamp.toString(),
            timestamp: entry.timestamp,
            prediction: entry.prediction,
            type: 'chat'
          });
        });
        
        // Sort by timestamp (newest first)
        entries.sort((a, b) => b.timestamp - a.timestamp);
        
        setMoodEntries(entries);
      } catch (error) {
        console.error('Failed to load mood data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMoodData();
    
    // Listen for new mood data
    const handleMoodUpdate = () => {
      loadMoodData();
    };
    
    window.addEventListener('mm_activity', handleMoodUpdate);
    return () => window.removeEventListener('mm_activity', handleMoodUpdate);
  }, []);

  // Filter entries based on time range
  const filteredEntries = moodEntries.filter(entry => {
    const now = Date.now();
    const entryDate = new Date(entry.timestamp);
    
    switch (timeRange) {
      case 'week':
        return now - entry.timestamp <= 7 * 24 * 60 * 60 * 1000;
      case 'month':
        return now - entry.timestamp <= 30 * 24 * 60 * 60 * 1000;
      case 'all':
      default:
        return true;
    }
  });

  // Calculate analytics
  const analytics = {
    average: 0,
    trend: 'stable' as 'improving' | 'declining' | 'stable',
    volatility: 0,
    bestDay: null as MoodEntry | null,
    worstDay: null as MoodEntry | null,
    primaryEmotion: 'calm' as string,
    emotionBreakdown: {} as Record<string, number>
  };

  if (filteredEntries.length > 0) {
    const scores = filteredEntries.map(e => e.prediction.score);
    analytics.average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    
    // Calculate trend
    const recent = scores.slice(0, Math.min(7, scores.length));
    const older = scores.slice(Math.min(7, scores.length), Math.min(14, scores.length));
    
    const recentAvg = recent.length > 0 ? recent.reduce((a, b) => a + b, 0) / recent.length : analytics.average;
    const olderAvg = older.length > 0 ? older.reduce((a, b) => a + b, 0) / older.length : analytics.average;
    
    if (recentAvg > olderAvg + 0.1) analytics.trend = 'improving';
    else if (recentAvg < olderAvg - 0.1) analytics.trend = 'declining';
    
    // Calculate volatility
    const variance = scores.reduce((sum, score) => sum + Math.pow(score - analytics.average, 2), 0) / scores.length;
    analytics.volatility = Math.sqrt(variance);
    
    // Find best and worst days
    analytics.bestDay = filteredEntries.reduce((best, current) => 
      current.prediction.score > best.prediction.score ? current : best
    );
    analytics.worstDay = filteredEntries.reduce((worst, current) => 
      current.prediction.score < worst.prediction.score ? current : worst
    );
    
    // Emotion breakdown
    const emotionCounts: Record<string, number> = {};
    filteredEntries.forEach(entry => {
      const emotion = entry.prediction.primaryEmotion;
      emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
    });
    
    analytics.primaryEmotion = Object.keys(emotionCounts).reduce((a, b) => 
      emotionCounts[a] > emotionCounts[b] ? a : b
    ) as keyof typeof emotionCounts;
    analytics.emotionBreakdown = emotionCounts;
  }

  if (loading) {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-4 bg-slate-200 rounded w-1/4 mb-4"></div>
          <div className="h-32 bg-slate-200 rounded mb-4"></div>
          <div className="grid grid-cols-3 gap-4">
            <div className="h-20 bg-slate-200 rounded"></div>
            <div className="h-20 bg-slate-200 rounded"></div>
            <div className="h-20 bg-slate-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (filteredEntries.length === 0) {
    return (
      <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 ${className}`}>
        <h3 className="text-xl font-semibold text-slate-900 mb-4">Mood Analytics</h3>
        <div className="text-center py-8">
          <div className="text-4xl mb-4">📊</div>
          <p className="text-slate-600 mb-2">No mood data available yet</p>
          <p className="text-sm text-slate-500">
            Start journaling or chatting to see your mood analysis
          </p>
        </div>
      </div>
    );
  }

  const currentMood = getMoodCategory(analytics.average);

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-slate-900">Mood Analytics</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">Period:</span>
          <select 
            value={timeRange} 
            onChange={(e) => window.location.href = `?range=${e.target.value}`}
            className="text-sm border border-slate-300 rounded px-2 py-1"
          >
            <option value="week">Last 7 days</option>
            <option value="month">Last 30 days</option>
            <option value="all">All time</option>
          </select>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-teal-50 to-mint-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Average Mood</span>
            <span className="text-2xl">{currentMood.emoji}</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {Math.round(analytics.average * 100)}%
          </div>
          <div className="text-sm text-slate-600">{currentMood.category}</div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Trend</span>
            <span className="text-2xl">
              {analytics.trend === 'improving' ? '📈' : 
               analytics.trend === 'declining' ? '📉' : '➡️'}
            </span>
          </div>
          <div className="text-lg font-semibold text-slate-900 capitalize">
            {analytics.trend}
          </div>
          <div className="text-sm text-slate-600">
            {analytics.trend === 'improving' ? 'Getting better' :
             analytics.trend === 'declining' ? 'Needs attention' : 'Stable'}
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Volatility</span>
            <span className="text-2xl">📊</span>
          </div>
          <div className="text-lg font-semibold text-slate-900">
            {Math.round(analytics.volatility * 100)}%
          </div>
          <div className="text-sm text-slate-600">
            {analytics.volatility < 0.2 ? 'Consistent' :
             analytics.volatility < 0.4 ? 'Moderate' : 'Variable'}
          </div>
        </div>
      </div>

      {/* Mood Timeline */}
      <div className="mb-6">
        <h4 className="text-lg font-medium text-slate-900 mb-4">Mood Timeline</h4>
        <div className="bg-slate-50 rounded-lg p-4">
          <div className="flex items-end justify-between gap-1 h-32">
            {filteredEntries.slice(0, 14).reverse().map((entry, index) => {
              const mood = getMoodCategory(entry.prediction.score);
              const date = new Date(entry.timestamp);
              return (
                <div key={entry.id} className="flex flex-col items-center gap-1 flex-1">
                  <div 
                    className={`w-full rounded-t cursor-pointer transition-all hover:opacity-80 ${
                      entry.prediction.score >= 0.6 ? 'bg-green-500' :
                      entry.prediction.score >= 0.4 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ height: `${entry.prediction.score * 100}%` }}
                    onClick={() => setSelectedEntry(entry)}
                    title={`${date.toLocaleDateString()}: ${Math.round(entry.prediction.score * 100)}% - ${mood.category}`}
                  />
                  <div className="text-xs text-slate-500 rotate-45 origin-center">
                    {date.getDate()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Emotion Breakdown */}
      <div className="mb-6">
        <h4 className="text-lg font-medium text-slate-900 mb-4">Emotion Breakdown</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(analytics.emotionBreakdown).map(([emotion, count]) => {
            const percentage = (count / filteredEntries.length) * 100;
            return (
              <div key={emotion} className="bg-slate-50 rounded-lg p-3">
                <div className="text-sm font-medium text-slate-900 capitalize mb-1">
                  {emotion}
                </div>
                <div className="text-2xl font-bold text-slate-700">
                  {Math.round(percentage)}%
                </div>
                <div className="text-xs text-slate-600">
                  {count} {count === 1 ? 'entry' : 'entries'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Entry Details */}
      {selectedEntry && (
        <div className="bg-slate-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-lg font-medium text-slate-900">Entry Details</h4>
            <button 
              onClick={() => setSelectedEntry(null)}
              className="text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Date</p>
              <p className="font-medium">
                {new Date(selectedEntry.timestamp).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Type</p>
              <p className="font-medium capitalize">{selectedEntry.type}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Mood Score</p>
              <p className="font-medium">
                {Math.round(selectedEntry.prediction.score * 100)}%
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Primary Emotion</p>
              <p className="font-medium capitalize">
                {selectedEntry.prediction.primaryEmotion}
              </p>
            </div>
          </div>
          {selectedEntry.text && (
            <div className="mt-4">
              <p className="text-sm text-slate-600 mb-1">Content</p>
              <p className="text-sm text-slate-800 bg-white rounded p-3">
                {selectedEntry.text.length > 200 
                  ? selectedEntry.text.substring(0, 200) + '...' 
                  : selectedEntry.text}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-mint-50 rounded-lg">
        <h4 className="text-lg font-medium text-slate-900 mb-2">Summary</h4>
        <p className="text-slate-700">
          Based on {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'}, 
          your mood has been {currentMood.category.toLowerCase()} overall. 
          {analytics.trend === 'improving' && 'Great job! Your mood is trending upward.'}
          {analytics.trend === 'declining' && 'Consider reaching out for support or trying some mood-boosting activities.'}
          {analytics.trend === 'stable' && 'Your mood has been relatively stable.'}
        </p>
      </div>
    </div>
  );
}