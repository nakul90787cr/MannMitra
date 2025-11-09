import GlassCard from "@/components/GlassCard";
import Reveal from "@/components/Reveal";
import Link from "next/link";

const items = [
  { title: "Meditations", desc: "Guided stillness for clarity.", emoji: "🧘" },
  { title: "Breathwork", desc: "Gentle patterns to reset.", emoji: "🌬️" },
  { title: "Soundscapes", desc: "Calm, regional textures.", emoji: "🎵" },
  { title: "Micro-rituals", desc: "2-minute reset flows.", emoji: "✨" },
  { title: "Movement", desc: "Slow embodied presence.", emoji: "🕊️" },
  { title: "Stories", desc: "Resonant lived wisdom.", emoji: "📖" },
];

export default function Page() {
  return (
    <div className="space-y-10">
      <Reveal>
        <section className="reveal">
          <h1 className="text-3xl font-semibold md:text-5xl">Offerings</h1>
          <p className="mt-3 max-w-2xl font-serif text-slate-700">
            Ethereal practices for a calm, refined, transformative life. Explore meditations,
            breath, and gentle rituals designed for modern schedules.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="reveal">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <GlassCard key={it.title} className="p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="text-3xl">{it.emoji}</div>
                <div className="mt-3 text-lg font-medium">{it.title}</div>
                <p className="mt-1 text-sm text-slate-600">{it.desc}</p>
                <div className="mt-4 flex gap-2 text-xs">
                  <span className="badge">Beginner</span>
                  <span className="badge">5–15 min</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="reveal">
          <div className="glass p-6">
            <h2 className="text-xl font-semibold">Join the practice</h2>
            <p className="mt-1 max-w-xl font-serif text-sm text-slate-700">
              Weekly meditations and breath sessions. Get a calm reminder in your inbox.
            </p>
            <form className="mt-4 grid gap-3 md:grid-cols-3">
              <input className="input" placeholder="Your name" aria-label="Name" />
              <input className="input" type="email" placeholder="Email" aria-label="Email" />
              <button className="btn-primary" type="button">Get Updates</button>
            </form>
            <div className="mt-2 text-xs text-slate-600">No spam. Unsubscribe anytime.</div>
          </div>
        </section>
      </Reveal>

      <div className="text-center text-sm">
        <Link href="/" className="text-teal-700 hover:underline">Back to home</Link>
      </div>
    </div>
  );
}
