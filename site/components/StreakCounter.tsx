"use client";
import React from "react";

interface ActivityData {
  type: 'mood' | 'journal' | 'chat' | 'meditation';
  timestamp: string;
  date: string;
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function isYesterday(d: Date, ref: Date) {
  const y = new Date(ref);
  y.setDate(ref.getDate() - 1);
  return sameDay(d, y);
}

function getDateString(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function trackActivity(type: 'mood' | 'journal' | 'chat' | 'meditation') {
  const now = new Date();
  const dateStr = getDateString(now);
  
  // Get existing activities
  const activities = getActivities();
  
  // Check if this activity type already exists for today
  const existingActivity = activities.find(a => a.date === dateStr && a.type === type);
  
  if (!existingActivity) {
    activities.push({
      type,
      timestamp: now.toISOString(),
      date: dateStr
    });
    
    // Keep only last 30 days of activities
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const filteredActivities = activities.filter(a => new Date(a.timestamp) > thirtyDaysAgo);
    
    localStorage.setItem("mm_activities", JSON.stringify(filteredActivities));
    
    // Update streak if this is a new day
    updateStreak();
  }
}

export function getActivities(): ActivityData[] {
  try {
    const stored = localStorage.getItem("mm_activities");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function getTodayActivities(): ActivityData[] {
  const today = getDateString(new Date());
  return getActivities().filter(a => a.date === today);
}

export function getStreakData() {
  const activities = getActivities();
  const today = new Date();
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  // Calculate current streak
  for (let i = 0; i < 30; i++) {
    const checkDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    const dateStr = getDateString(checkDate);
    const hasActivity = activities.some(a => a.date === dateStr);
    
    if (hasActivity) {
      if (i === 0 || i === 1) { // Today or yesterday
        tempStreak++;
        if (i === 0 || i === 1) {
          currentStreak = tempStreak;
        }
      } else {
        break;
      }
    } else if (i === 0) {
      // Today has no activity yet, check yesterday
      continue;
    } else {
      break;
    }
  }
  
  // Calculate longest streak in last 30 days
  tempStreak = 0;
  const allDates = [...new Set(activities.map(a => a.date))].sort().reverse();
  
  for (let i = 0; i < allDates.length; i++) {
    const activityDate = new Date(allDates[i]);
    const expectedDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    
    if (getDateString(activityDate) === getDateString(expectedDate)) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  }
  
  return {
    current: currentStreak,
    longest: longestStreak,
    totalActivities: activities.length,
    todayActivities: getTodayActivities().length,
    weeklyGoal: Math.min(activities.filter(a => {
      const activityDate = new Date(a.timestamp);
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      return activityDate >= weekAgo;
    }).length, 21), // Max 3 activities per day * 7 days
  };
}

function updateStreak() {
  const now = new Date();
  const last = localStorage.getItem("mm_lastCheck");
  const prev = last ? new Date(last) : undefined;
  let s = parseInt(localStorage.getItem("mm_streak") || "0", 10) || 0;
  
  if (!prev) s = 1;
  else if (sameDay(prev, now)) s = s || 1;
  else if (isYesterday(prev, now)) s = s + 1;
  else s = 1;
  
  localStorage.setItem("mm_lastCheck", now.toISOString());
  localStorage.setItem("mm_streak", String(s));
}

export default function StreakCounter() {
  const [streakData, setStreakData] = React.useState(getStreakData());

  React.useEffect(() => {
    // Update streak data periodically and on activity
    const updateData = () => {
      setStreakData(getStreakData());
    };
    
    updateData();
    const interval = setInterval(updateData, 60000); // Update every minute
    
    // Listen for custom activity events
    const handleActivity = () => updateData();
    window.addEventListener('mm_activity', handleActivity);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('mm_activity', handleActivity);
    };
  }, []);

  const getStreakColor = () => {
    if (streakData.current >= 21) return "text-orange-500";
    if (streakData.current >= 14) return "text-yellow-500";
    if (streakData.current >= 7) return "text-green-500";
    return "text-slate-600";
  };

  return (
    <div className="badge group relative" title="Daily streak">
      <span className={`mr-1 ${getStreakColor()}`}>🔥</span>
      <span className={getStreakColor()}>{streakData.current} days</span>
      
      {/* Tooltip with detailed stats */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
        <div>Current: {streakData.current} days</div>
        <div>Longest: {streakData.longest} days</div>
        <div>Today: {streakData.todayActivities} activities</div>
        <div>Weekly: {streakData.weeklyGoal}/21 activities</div>
      </div>
    </div>
  );
}
