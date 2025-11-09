import Reveal from "@/components/Reveal";

export default function Page() {
  return (
    <div className="space-y-10">
      <Reveal>
        <section className="reveal">
          <h1 className="text-3xl font-semibold md:text-5xl">Style Guide</h1>
          <p className="mt-3 max-w-2xl font-serif text-slate-700">
            Tokens, typography, and components for the wellness UI.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="reveal grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Colors</h2>
            <div className="mt-3 grid grid-cols-5 gap-2 text-xs">
              <div className="h-12 rounded bg-[var(--background)]" title="Background" />
              <div className="h-12 rounded bg-[color:var(--teal)]" title="Teal" />
              <div className="h-12 rounded bg-[color:var(--lavender)]" title="Lavender" />
              <div className="h-12 rounded bg-[color:var(--mint)]" title="Mint" />
              <div className="h-12 rounded bg-[color:var(--gold)]" title="Gold" />
            </div>
          </div>

          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Typography</h2>
            <div className="mt-3 space-y-2">
              <div className="text-3xl">Heading Sans</div>
              <div className="font-serif text-slate-700">Body Serif sample paragraph for tone.</div>
            </div>
          </div>

          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Buttons</h2>
            <div className="mt-3 flex gap-3">
              <button className="btn-primary">Primary</button>
              <button className="btn-secondary">Secondary</button>
            </div>
          </div>

          <div className="glass p-6">
            <h2 className="text-lg font-semibold">Inputs</h2>
            <div className="mt-3 grid gap-2">
              <input className="input" placeholder="Text input" />
              <input className="input" type="email" placeholder="Email" />
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
