import GlassCard from "@/components/GlassCard";
import Reveal from "@/components/Reveal";

const sessions = [
  { title: "Morning Clarity", length: "8 min", emoji: "🌤️" },
  { title: "Breath Reset", length: "5 min", emoji: "🌬️" },
  { title: "Evening Unwind", length: "12 min", emoji: "🌙" },
  { title: "Body Scan", length: "10 min", emoji: "🧘" },
  { title: "Compassion Practice", length: "9 min", emoji: "🤍" },
  { title: "Focus Flow", length: "7 min", emoji: "💠" },
];

export default function Page() {
  return (
    <div className="space-y-10">
      <Reveal>
        <section className="reveal">
          <h1 className="text-3xl font-semibold md:text-5xl">Meditations</h1>
          <p className="mt-3 max-w-2xl font-serif text-slate-700">
            Gentle, minimalist sessions for presence, clarity, and rest.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="reveal">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sessions.map((s) => (
              <GlassCard key={s.title} className="p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div className="text-3xl">{s.emoji}</div>
                  <button className="btn-secondary text-xs">Play</button>
                </div>
                <div className="mt-3 text-lg font-medium">{s.title}</div>
                <div className="text-xs text-slate-600">{s.length}</div>
              </GlassCard>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
