import GlassCard from "@/components/GlassCard";
import EmotionChart from "@/components/EmotionChart";

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin Analytics</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="p-6">
          <h3 className="text-sm font-medium">Depression trend (anonymous)</h3>
          <div className="mt-3"><EmotionChart /></div>
        </GlassCard>
        <GlassCard className="p-6">
          <h3 className="text-sm font-medium">Stress heatmap (anonymous)</h3>
          <div className="mt-3 grid grid-cols-7 gap-1">
            {Array.from({ length: 49 }).map((_, i) => (
              <div key={i} className="h-6 w-6 rounded bg-teal-100" />
            ))}
          </div>
          <div className="mt-3 text-xs text-slate-600">Exam-week spikes highlighted for resource allocation.</div>
        </GlassCard>
      </div>
    </div>
  );
}
