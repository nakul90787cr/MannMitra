'use client';

import { useEffect, useState } from 'react';

interface Activity {
  type: string;
  title: string;
  timestamp: number;
  icon: string;
}

export default function RealRecentActivity() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const loadActivities = () => {
      const activities: Activity[] = [];
      
      // Load journal entries
      const journalEntries = JSON.parse(localStorage.getItem('mm_journal_entries') || '[]');
      journalEntries.slice(-5).forEach((entry: any) => {
        activities.push({
          type: 'journal',
          title: 'Journal entry completed',
          timestamp: new Date(entry.date || entry.timestamp || Date.now()).getTime(),
          icon: '📝'
        });
      });

      // Load chat sessions
      const chatHistory = JSON.parse(localStorage.getItem('mm_chat_history') || '[]');
      const chatSessions = chatHistory.reduce((sessions: any[], message: any) => {
        const sessionDate = new Date(message.timestamp).toDateString();
        if (!sessions.find(s => s.date === sessionDate)) {
          sessions.push({ date: sessionDate, timestamp: message.timestamp });
        }
        return sessions;
      }, []);
      
      chatSessions.slice(-5).forEach((session: any) => {
        activities.push({
          type: 'chat',
          title: 'AI chat session',
          timestamp: new Date(session.timestamp).getTime(),
          icon: '💬'
        });
      });

      // Load mood entries
      const moodEntries = JSON.parse(localStorage.getItem('mm_mood_entries') || '[]');
      moodEntries.slice(-5).forEach((entry: any) => {
        activities.push({
          type: 'mood',
          title: 'Mood tracked',
          timestamp: new Date(entry.timestamp || entry.date || Date.now()).getTime(),
          icon: '📊'
        });
      });

      // Sort by timestamp (newest first) and take top 6
      activities.sort((a, b) => b.timestamp - a.timestamp);
      setActivities(activities.slice(0, 6));
    };

    loadActivities();
    
    // Listen for updates
    const handleUpdate = () => loadActivities();
    window.addEventListener('mm_activity', handleUpdate);
    
    return () => window.removeEventListener('mm_activity', handleUpdate);
  }, []);

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} minutes ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} hours ago`;
    if (diff < 604800000) return `${Math.floor(diff / 86400000)} days ago`;
    
    return new Date(timestamp).toLocaleDateString();
  };

  if (activities.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Recent Activity</h2>
        <p className="text-sm text-slate-500 text-center py-8">No recent activity yet. Start using the app to see your activity here!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="text-2xl">{activity.icon}</span>
            <div>
              <p className="text-sm font-medium text-slate-900">{activity.title}</p>
              <p className="text-xs text-slate-500">{formatTimeAgo(activity.timestamp)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}