import GlassCard from "@/components/GlassCard";

const items = ["Pastel Hoodie", "Fidget Cube", "Stickers", "Stress Ball", "Badge Pack"];

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Shop</h1>
      <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-4">
        {items.map((m) => (
          <GlassCard key={m} className="p-4">
            <div className="h-40 rounded-xl bg-gradient-to-br from-teal-100 to-lavender-100" />
            <div className="mt-3 text-sm font-medium">{m}</div>
            <button className="btn-secondary mt-2 text-xs">Redeem with XP</button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
