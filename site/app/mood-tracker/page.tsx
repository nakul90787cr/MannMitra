import GlassCard from "@/components/GlassCard";
import MoodSelector from "@/components/MoodSelector";
import EmotionChart from "@/components/EmotionChart";

export default function Page() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">AI Mood Tracker</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="p-6">
          <MoodSelector />
          <div className="mt-4 text-sm text-slate-600">
            Suggestions: 4-7-8 breathing • Journaling prompt • Calm music (Sufi flute)
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <h3 className="text-sm font-medium">Trending emotion insights</h3>
          <div className="mt-3"><EmotionChart /></div>
        </GlassCard>
      </div>
      <GlassCard className="p-6">
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="badge">Affirmation: You are enough, just as you are.</span>
          <span className="badge">Meditation: 5 min regional flute</span>
          <span className="badge">Music: Sufi calm</span>
        </div>
      </GlassCard>
    </div>
  );
}
