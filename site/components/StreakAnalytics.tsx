"use client";
import React from "react";
import { getStreakData, getActivities } from "./StreakCounter";

export default function StreakAnalytics() {
  const [streakData, setStreakData] = React.useState(getStreakData());
  const [activities, setActivities] = React.useState(getActivities());

  React.useEffect(() => {
    const updateData = () => {
      setStreakData(getStreakData());
      setActivities(getActivities());
    };
    
    updateData();
    const interval = setInterval(updateData, 30000); // Update every 30 seconds
    
    // Listen for activity events
    const handleActivity = () => updateData();
    window.addEventListener('mm_activity', handleActivity);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('mm_activity', handleActivity);
    };
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'mood': return '😊';
      case 'journal': return '📝';
      case 'chat': return '💬';
      case 'meditation': return '🧘';
      default: return '✨';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'mood': return 'bg-blue-100 text-blue-800';
      case 'journal': return 'bg-purple-100 text-purple-800';
      case 'chat': return 'bg-green-100 text-green-800';
      case 'meditation': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStreakLevel = (days: number) => {
    if (days >= 21) return { level: 'Master', color: 'text-orange-500', bgColor: 'bg-orange-50' };
    if (days >= 14) return { level: 'Expert', color: 'text-yellow-500', bgColor: 'bg-yellow-50' };
    if (days >= 7) return { level: 'Advanced', color: 'text-green-500', bgColor: 'bg-green-50' };
    if (days >= 3) return { level: 'Beginner', color: 'text-blue-500', bgColor: 'bg-blue-50' };
    return { level: 'Starting', color: 'text-gray-500', bgColor: 'bg-gray-50' };
  };

  const streakLevel = getStreakLevel(streakData.current);

  // Get last 7 days of activity
  const last7Days = React.useMemo(() => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      const dayActivities = activities.filter(a => a.date === dateStr);
      
      days.push({
        date: dateStr,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        activities: dayActivities,
        hasActivity: dayActivities.length > 0
      });
    }
    
    return days;
  }, [activities]);

  return (
    <div className="space-y-6">
      {/* Streak Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`p-4 rounded-lg ${streakLevel.bgColor} border`}>
          <div className="text-2xl font-bold text-gray-900">{streakData.current}</div>
          <div className={`text-sm ${streakLevel.color}`}>Current Streak</div>
          <div className="text-xs text-gray-500 mt-1">{streakLevel.level} Level</div>
        </div>
        
        <div className="p-4 rounded-lg bg-blue-50 border">
          <div className="text-2xl font-bold text-gray-900">{streakData.longest}</div>
          <div className="text-sm text-blue-600">Longest Streak</div>
          <div className="text-xs text-gray-500 mt-1">Personal best</div>
        </div>
        
        <div className="p-4 rounded-lg bg-green-50 border">
          <div className="text-2xl font-bold text-gray-900">{streakData.totalActivities}</div>
          <div className="text-sm text-green-600">Total Activities</div>
          <div className="text-xs text-gray-500 mt-1">All time</div>
        </div>
        
        <div className="p-4 rounded-lg bg-purple-50 border">
          <div className="text-2xl font-bold text-gray-900">{streakData.weeklyGoal}</div>
          <div className="text-sm text-purple-600">Weekly Progress</div>
          <div className="text-xs text-gray-500 mt-1">/21 activities</div>
        </div>
      </div>

      {/* Weekly Activity Heatmap */}
      <div className="bg-white p-6 rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">Weekly Activity</h3>
        <div className="grid grid-cols-7 gap-2">
          {last7Days.map((day, index) => (
            <div key={day.date} className="text-center">
              <div className="text-xs text-gray-500 mb-2">{day.dayName}</div>
              <div className={`w-full h-12 rounded-lg border-2 flex items-center justify-center ${
                day.hasActivity 
                  ? 'bg-green-100 border-green-300 text-green-700' 
                  : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}>
                {day.hasActivity ? (
                  <span className="text-lg">✓</span>
                ) : (
                  <span className="text-xs">○</span>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {day.activities.length > 0 && (
                  <span>{day.activities.length} act</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activities */}
      {activities.length > 0 && (
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {activities.slice(-10).reverse().map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{getActivityIcon(activity.type)}</span>
                  <div>
                    <div className="font-medium capitalize">{activity.type}</div>
                    <div className="text-sm text-gray-500">
                      {new Date(activity.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${getActivityColor(activity.type)}`}>
                  {activity.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Streak Motivation */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-lg border border-orange-200">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🔥</span>
          <div>
            <h3 className="font-semibold text-orange-800">Keep the Streak Alive!</h3>
            <p className="text-sm text-orange-700">
              {streakData.current === 0 
                ? "Start your wellness journey today! Track your mood, journal, or chat with AI."
                : streakData.current < 7
                ? `Great start! You're on day ${streakData.current}. Keep going to reach a week!`
                : streakData.current < 14
                ? `Amazing! ${streakData.current} days strong. You're building great habits!`
                : streakData.current < 21
                ? `Incredible dedication! ${streakData.current} days. You're a wellness champion!`
                : `Legendary! ${streakData.current} days of consistent wellness. You're inspiring!`
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}