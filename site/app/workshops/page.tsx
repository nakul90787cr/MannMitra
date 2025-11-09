"use client";
import React from "react";
import GlassCard from "@/components/GlassCard";

const filters = ["Near me", "Recommended", "This week"] as const;

export default function Page() {
  const [f, setF] = React.useState<(typeof filters)[number]>("Recommended");
  const items = [
    { name: "Pottery", emoji: "🏺" },
    { name: "Dance jam", emoji: "🕺" },
    { name: "Poetry slam", emoji: "📝" },
    { name: "Yoga circle", emoji: "🧘" },
    { name: "Music therapy", emoji: "🎵" },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Workshops & Events</h1>
      <div className="flex gap-2">
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)} className={`badge ${f === x ? "ring-2 ring-teal-300" : ""}`}>{x}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {items.map((it) => (
          <GlassCard key={it.name} className="p-4">
            <div className="text-3xl">{it.emoji}</div>
            <div className="mt-2 font-medium">{it.name}</div>
            <div className="text-xs text-slate-600">{f}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
