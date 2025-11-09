'use client';

import { useEffect, useState } from 'react';

interface StatsData {
  moodScore: number | null;
  journalEntries: number;
  sessions: number;
  streak: number;
}

export default function RealStatsCards() {
  const [stats, setStats] = useState<StatsData>({
    moodScore: null,
    journalEntries: 0,
    sessions: 0,
    streak: 0
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        // Fetch from API
        const [moodRes, journalRes, progressRes] = await Promise.all([
          fetch('/api/mood?days=7'),
          fetch('/api/journal'),
          fetch('/api/progress?days=30')
        ]);

        const moodData = await moodRes.json();
        const journalData = await journalRes.json();
        const progressData = await progressRes.json();

        // Calculate average mood score
        let moodScore = null;
        if (moodData.entries && moodData.entries.length > 0) {
          const total = moodData.entries.reduce((sum: number, entry: any) => sum + entry.mood, 0);
          moodScore = Math.round((total / moodData.entries.length) * 10) / 10;
        }

        // Get streak from localStorage (still using local tracking)
        const streakData = JSON.parse(localStorage.getItem('mm_streak_data') || '{}');
        const streak = streakData.currentStreak || 0;

        // Count sessions from progress
        const sessions = progressData.summary?.chat || 0;

        setStats({
          moodScore,
          journalEntries: journalData.entries?.length || 0,
          sessions,
          streak
        });
      } catch (error) {
        console.error('Failed to load stats:', error);
        // Fallback to localStorage
        const moodEntries = JSON.parse(localStorage.getItem('mm_mood_entries') || '[]');
        const journalEntries = JSON.parse(localStorage.getItem('mm_journal_entries') || '[]');
        const chatHistory = JSON.parse(localStorage.getItem('mm_chat_history') || '[]');
        const streakData = JSON.parse(localStorage.getItem('mm_streak_data') || '{}');

        let moodScore = null;
        if (moodEntries.length > 0) {
          const recentMoods = moodEntries.slice(-7);
          const total = recentMoods.reduce((sum: number, entry: any) => sum + (entry.mood || entry.rating || 5), 0);
          moodScore = Math.round((total / recentMoods.length) * 10) / 10;
        }

        setStats({
          moodScore,
          journalEntries: journalEntries.length,
          sessions: chatHistory.length,
          streak: streakData.currentStreak || 0
        });
      }
    };

    loadStats();
    
    // Listen for updates
    const handleUpdate = () => loadStats();
    window.addEventListener('mm_activity', handleUpdate);
    
    return () => window.removeEventListener('mm_activity', handleUpdate);
  }, []);

  const getMoodEmoji = (score: number | null) => {
    if (score === null) return '🤔';
    if (score >= 8) return '😊';
    if (score >= 6) return '🙂';
    if (score >= 4) return '😐';
    if (score >= 2) return '😔';
    return '😢';
  };

  const getMoodTrend = () => {
    const moodEntries = JSON.parse(localStorage.getItem('mm_mood_entries') || '[]');
    if (moodEntries.length < 2) return { trend: 0, text: 'No trend data' };
    
    const recentWeek = moodEntries.slice(-7);
    const previousWeek = moodEntries.slice(-14, -7);
    
    if (recentWeek.length === 0 || previousWeek.length === 0) return { trend: 0, text: 'No trend data' };
    
    const recentAvg = recentWeek.reduce((sum: number, entry: any) => sum + (entry.mood || entry.rating || 5), 0) / recentWeek.length;
    const previousAvg = previousWeek.reduce((sum: number, entry: any) => sum + (entry.mood || entry.rating || 5), 0) / previousWeek.length;
    
    const trend = Math.round((recentAvg - previousAvg) * 10) / 10;
    const trendText = trend > 0 ? `+${trend} from last week` : trend < 0 ? `${trend} from last week` : 'Same as last week';
    
    return { trend, text: trendText };
  };

  const moodTrend = getMoodTrend();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600">Mood Score</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {stats.moodScore !== null ? stats.moodScore.toFixed(1) : 'N/A'}
            </p>
            <p className={`text-xs mt-1 flex items-center gap-1 ${
              moodTrend.trend > 0 ? 'text-green-600' : moodTrend.trend < 0 ? 'text-red-600' : 'text-slate-500'
            }`}>
              <span>{moodTrend.trend > 0 ? '↑' : moodTrend.trend < 0 ? '↓' : '→'}</span>
              {moodTrend.text}
            </p>
          </div>
          <div className="text-3xl">{getMoodEmoji(stats.moodScore)}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600">Journal Entries</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stats.journalEntries}</p>
            <p className="text-xs text-slate-500 mt-1">Total entries</p>
          </div>
          <div className="text-3xl">📝</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600">Sessions</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stats.sessions}</p>
            <p className="text-xs text-slate-500 mt-1">AI chat sessions</p>
          </div>
          <div className="text-3xl">💬</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600">Streak</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stats.streak} days</p>
            <p className="text-xs text-orange-600 mt-1 flex items-center gap-1">
              <span>🔥</span> {stats.streak > 0 ? 'Keep it up!' : 'Start your streak!'}
            </p>
          </div>
          <div className="text-3xl">🔥</div>
        </div>
      </div>
    </div>
  );
}