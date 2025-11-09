"use client";
import React from "react";
import GlassCard from "@/components/GlassCard";

function Progress({ value }: { value: number }) {
  return (
    <div className="h-3 w-full rounded-full bg-white/60">
      <div className="h-3 rounded-full bg-teal-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function Page() {
  const [xp] = React.useState(40);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Rewards & XP</h1>
      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <div className="font-medium">XP Progress</div>
          <div className="text-sm">{xp}/100</div>
        </div>
        <div className="mt-2"><Progress value={xp} /></div>
        <div className="mt-2 text-xs text-slate-600">Daily streak and activities give XP.</div>
      </GlassCard>
      <div className="grid gap-3 md:grid-cols-3">
        {["Gratitude Guru", "Journaling Streak", "Breathing Master"].map((a) => (
          <GlassCard key={a} className="p-4">
            <div className="font-medium">{a}</div>
            <div className="text-xs text-slate-600">Achievement</div>
          </GlassCard>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {["Stickers", "Fidget toy", "Hoodie", "Coupons"].map((r) => (
          <GlassCard key={r} className="p-4">
            <div className="h-24 rounded-xl bg-gradient-to-br from-teal-100 to-lavender-100" />
            <div className="mt-2 text-sm font-medium">{r}</div>
            <button className="btn-secondary mt-2 text-xs">Redeem XP →</button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
