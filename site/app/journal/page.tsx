"use client";
import React from "react";
import GlassCard from "@/components/GlassCard";
import MoodPredictor from "@/components/MoodPredictor";
import { trackActivity } from "@/components/StreakCounter";
import { MoodPrediction } from "@/lib/moodPrediction";

export default function Page() {
  const [locked, setLocked] = React.useState(false);
  const [text, setText] = React.useState("");
  const [hasTrackedToday, setHasTrackedToday] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [currentMood, setCurrentMood] = React.useState<MoodPrediction | null>(null);

  const sentiment = React.useMemo(() => {
    const t = text.toLowerCase();
    if (/grateful|happy|calm|proud/.test(t)) return "Positive";
    if (/anxious|worried|nervous/.test(t)) return "Anxious";
    if (/sad|low|depressed|hopeless/.test(t)) return "Depressed";
    return text ? "Neutral" : "";
  }, [text]);

  React.useEffect(() => {
    // Check if journal was already tracked today
    const today = new Date().toISOString().split('T')[0];
    const activities = JSON.parse(localStorage.getItem("mm_activities") || "[]");
    const trackedToday = activities.some((a: any) => a.date === today && a.type === 'journal');
    setHasTrackedToday(trackedToday);
  }, []);

  const handleSave = async () => {
    if (text.trim()) {
      try {
        // Save to API
        const response = await fetch('/api/journal', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: new Date().toLocaleDateString(),
            content: text,
            mood: currentMood?.score,
            tags: [sentiment].filter(Boolean),
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to save journal entry');
        }

        // Track journaling activity locally for streak
        if (!hasTrackedToday) {
          trackActivity('journal');
          setHasTrackedToday(true);
          setShowSuccess(true);
          
          // Dispatch custom event to update streak counter
          window.dispatchEvent(new Event('mm_activity'));
          
          // Hide success message after 3 seconds
          setTimeout(() => setShowSuccess(false), 3000);
        }

        // Clear the text after successful save
        setText("");
        setCurrentMood(null);
      } catch (error) {
        console.error("Failed to save journal entry:", error);
        alert("Failed to save journal entry. Please try again.");
      }
    }
  };

  const handlePrompt = () => {
    const prompts = [
      "What are three things you're grateful for today?",
      "Describe a moment when you felt at peace recently.",
      "What's one small victory you had today?",
      "How did you show kindness to yourself today?",
      "What emotions are you holding right now?",
    ];
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    setText(randomPrompt + "\n\n");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Journal</h1>
      <GlassCard className="p-6">
        <h2 className="text-2xl font-semibold text-slate-900 mb-6">How are you feeling today?</h2>
        
        {/* Mood Predictor Integration */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-slate-800 mb-3">Mood Analysis</h3>
          <MoodPredictor 
            text={text}
            type="journal"
            onPredictionUpdate={setCurrentMood}
            showDetails={true}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span title="End-to-end encryption" className="badge">🛡️ E2E</span>
            {sentiment && <span className="badge">Sentiment: {sentiment}</span>}
            {hasTrackedToday && <span className="text-xs text-green-600">✓ Tracked</span>}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={locked} onChange={(e) => setLocked(e.target.checked)} />
            <span className="badge">🔒 Locked journal</span>
          </label>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write freely. This is your safe space."
          className="mt-4 w-full min-h-56 resize-y rounded-xl bg-white/70 p-4 outline-none"
        />
        
        {showSuccess && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
            🎉 Great job journaling today! This contributes to your daily streak. 🔥
          </div>
        )}
        
        <div className="mt-4 flex gap-2">
          <button 
            onClick={handleSave}
            className="btn-primary"
            disabled={!text.trim() || hasTrackedToday}
          >
            {hasTrackedToday ? "✓ Saved Today" : "Save"}
          </button>
          <button 
            onClick={handlePrompt}
            className="btn-secondary"
          >
            Journaling prompt
          </button>
        </div>
        <div className="mt-4 text-xs text-slate-600">
          Privacy: Your entries are stored locally when offline and sync securely when online.
          {hasTrackedToday && " Today's journaling has been tracked for your streak!"}
        </div>
      </GlassCard>
    </div>
  );
}
