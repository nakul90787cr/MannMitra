'use client';

import { useEffect, useState } from 'react';

interface Insight {
  type: 'positive' | 'neutral' | 'warning';
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export default function RealInsights() {
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    const generateInsights = () => {
      const insights: Insight[] = [];
      
      // Load data
      const moodEntries = JSON.parse(localStorage.getItem('mm_mood_entries') || '[]');
      const journalEntries = JSON.parse(localStorage.getItem('mm_journal_entries') || '[]');
      const streakData = JSON.parse(localStorage.getItem('mm_streak_data') || '{}');

      // Mood trend insight
      if (moodEntries.length >= 2) {
        const recentWeek = moodEntries.slice(-7);
        const previousWeek = moodEntries.slice(-14, -7);
        
        if (recentWeek.length > 0 && previousWeek.length > 0) {
          const recentAvg = recentWeek.reduce((sum: number, entry: any) => sum + (entry.mood || entry.rating || 5), 0) / recentWeek.length;
          const previousAvg = previousWeek.reduce((sum: number, entry: any) => sum + (entry.mood || entry.rating || 5), 0) / previousWeek.length;
          
          const improvement = Math.round((recentAvg - previousAvg) * 10) / 10;
          
          if (improvement > 0) {
            insights.push({
              type: 'positive',
              title: '📈 Mood Improvement',
              description: `Your mood has improved by ${improvement.toFixed(1)} points this week!`,
              icon: '📈',
              gradient: 'from-teal-50 to-mint-50'
            });
          } else if (improvement < -0.5) {
            insights.push({
              type: 'warning',
              title: '📉 Mood Decline',
              description: 'Your mood has declined slightly. Consider reaching out for support.',
              icon: '📉',
              gradient: 'from-orange-50 to-yellow-50'
            });
          }
        }
      }

      // Streak insight
      const streak = streakData.currentStreak || 0;
      if (streak >= 7) {
        insights.push({
          type: 'positive',
          title: '🔥 Great Consistency!',
          description: `You've maintained a ${streak}-day streak! Keep it up!`,
          icon: '🔥',
          gradient: 'from-orange-50 to-yellow-50'
        });
      } else if (streak > 0) {
        insights.push({
          type: 'neutral',
          title: '💪 Building Habits',
          description: `You're on a ${streak}-day streak. Every day counts!`,
          icon: '💪',
          gradient: 'from-blue-50 to-cyan-50'
        });
      }

      // Journal insight
      if (journalEntries.length >= 5) {
        const recentEntries = journalEntries.slice(-7);
        insights.push({
          type: 'positive',
          title: '📝 Active Journaling',
          description: `You've written ${recentEntries.length} journal entries this week. Great self-reflection!`,
          icon: '📝',
          gradient: 'from-purple-50 to-pink-50'
        });
      }

      // Activity insight
      const totalEntries = moodEntries.length + journalEntries.length;
      if (totalEntries >= 10) {
        insights.push({
          type: 'positive',
          title: '🎯 Great Engagement',
          description: 'You\'ve been actively using the app. Keep prioritizing your mental health!',
          icon: '🎯',
          gradient: 'from-green-50 to-emerald-50'
        });
      }

      // Default insights if no data
      if (insights.length === 0) {
        insights.push(
          {
            type: 'neutral',
            title: '🌱 Welcome!',
            description: 'Start tracking your mood and journaling to get personalized insights.',
            icon: '🌱',
            gradient: 'from-green-50 to-emerald-50'
          },
          {
            type: 'neutral',
            title: '💡 Tip',
            description: 'Try to log your mood at least once a day for better insights.',
            icon: '💡',
            gradient: 'from-blue-50 to-cyan-50'
          }
        );
      }

      setInsights(insights.slice(0, 3)); // Show max 3 insights
    };

    generateInsights();
    
    // Listen for updates
    const handleUpdate = () => generateInsights();
    window.addEventListener('mm_activity', handleUpdate);
    
    return () => window.removeEventListener('mm_activity', handleUpdate);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Insights</h2>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className={`p-4 bg-gradient-to-br ${insight.gradient} rounded-lg`}>
            <p className="text-sm font-medium text-slate-900 mb-1">{insight.title}</p>
            <p className="text-xs text-slate-600">{insight.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}