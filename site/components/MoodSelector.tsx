"use client";
import React from "react";
import { trackActivity } from "./StreakCounter";

const moods = [
  { emoji: "😄", label: "Happy", gradient: "from-teal-200 to-mint-100" },
  { emoji: "🙂", label: "Okay", gradient: "from-teal-100 to-lavender-100" },
  { emoji: "😐", label: "Neutral", gradient: "from-slate-100 to-slate-50" },
  { emoji: "😟", label: "Anxious", gradient: "from-rose-100 to-peach-100" },
  { emoji: "😢", label: "Low", gradient: "from-purple-100 to-rose-100" },
];

export default function MoodSelector() {
  const [sel, setSel] = React.useState(1);
  const [hasTrackedToday, setHasTrackedToday] = React.useState(false);
  const m = moods[sel] ?? moods[1];
  
  React.useEffect(() => {
    // Check if mood was already tracked today
    const today = new Date().toISOString().split('T')[0];
    const activities = JSON.parse(localStorage.getItem("mm_activities") || "[]");
    const trackedToday = activities.some((a: any) => a.date === today && a.type === 'mood');
    setHasTrackedToday(trackedToday);
  }, []);
  
  const affirmations: Record<string, string> = {
    Happy: "Keep shining — share a kind word today!",
    Okay: "You're doing fine. A deep breath can refresh you.",
    Neutral: "It's okay to just be. Gentle check-in with yourself.",
    Anxious: "Place a hand on your heart. Inhale 4, exhale 6 — you're safe.",
    Low: "You matter. Even tiny steps count — we're with you.",
  };
  const affirmation = affirmations[m.label] ?? undefined;

  const handleMoodSelection = async (index: number) => {
    setSel(index);
    
    if (!hasTrackedToday) {
      try {
        // Save mood to API
        const mood = moods[index];
        const response = await fetch('/api/mood', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mood: index + 1, // 1-5 scale
            note: mood.label,
            activities: [],
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to save mood');
        }

        // Track mood activity locally for streak
        trackActivity('mood');
        setHasTrackedToday(true);
        
        // Dispatch custom event to update streak counter
        window.dispatchEvent(new Event('mm_activity'));
        
        console.log(`Mood tracked: ${mood.label} ${mood.emoji}`);
      } catch (error) {
        console.error("Failed to save mood:", error);
      }
    }
  };

  return (
    <div>
      <div className={`rounded-xl bg-gradient-to-br ${m.gradient} p-4`}>
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">How are you feeling?</div>
          <div className="flex items-center gap-2">
            <div className="badge">{m.label}</div>
            {hasTrackedToday && (
              <div className="text-xs text-green-600">✓ Tracked</div>
            )}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-2xl">
          {moods.map((x, i) => (
            <button
              key={x.label}
              aria-label={x.label}
              onClick={() => handleMoodSelection(i)}
              className={`h-12 w-12 rounded-full transition-transform ${
                i === sel ? "bg-white shadow ring-2 ring-teal-200 scale-105" : "bg-white/60"
              } ${!hasTrackedToday ? "hover:scale-110" : ""}`}
              disabled={hasTrackedToday}
            >
              <span className="text-2xl leading-[48px]">{x.emoji}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 text-sm text-slate-600">{affirmation}</div>
      {hasTrackedToday && (
        <div className="mt-2 text-xs text-green-600">
          Great job tracking your mood today! This contributes to your daily streak. 🔥
        </div>
      )}
    </div>
  );
}
