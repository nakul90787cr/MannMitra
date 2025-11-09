import GlassCard from "@/components/GlassCard";

const users = ["LotusFox321", "WillowKashmir8", "SufiSoul22", "PinePoet7"];

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Community</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {users.map((u) => (
          <GlassCard key={u} className="p-4">
            <div className="flex items-center justify-between">
              <div className="font-medium">{u}</div>
              <span className="badge">Encourager ⭐</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Today I tried a 2-minute breathing. Felt calmer. Anyone wants to join the art jam?
            </p>
            <div className="mt-3 flex gap-2 text-xs">
              <span className="badge">🌼</span>
              <span className="badge">💛</span>
              <span className="badge">🤝</span>
            </div>
          </GlassCard>
        ))}
      </div>
      <div className="text-xs text-slate-600">AI-moderated to keep the space safe and kind.</div>
    </div>
  );
}
