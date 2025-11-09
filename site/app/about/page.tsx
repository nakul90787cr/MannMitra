"use client";
import React from "react";
import Reveal from "@/components/Reveal";

const supportFeatures = [
  { icon: "📊", title: "AI Mood Tracker", desc: "Track your emotional patterns and gain insights" },
  { icon: "📝", title: "Anonymous Journaling", desc: "Express yourself freely without fear" },
  { icon: "🌍", title: "Cultural + Language Fit", desc: "Designed for Indian students, in your language" },
  { icon: "📱", title: "Offline-First System", desc: "Works even with patchy internet connectivity" },
  { icon: "👥", title: "Peer-to-Peer Support", desc: "Connect with others who understand" },
  { icon: "👨‍⚕️", title: "Counselor Escalation", desc: "Professional help when you need it" },
  { icon: "🆘", title: "Crisis Response SOS", desc: "Immediate support in emergencies" },
  { icon: "💼", title: "Wellness Portfolio", desc: "Track your growth for placements" },
];

const differentiators = [
  "Culturally relevant for J&K students",
  "100% privacy-first (no names required)",
  "AI-personalized recommendations",
  "Works with low bandwidth",
  "Multilingual (Hindi, Urdu, Kashmiri, Dogri)",
  "Engaging through gamification",
];

const advisors = [
  { name: "Dr. Anjali Sharma", role: "Clinical Psychologist", org: "Delhi University" },
  { name: "Prof. Rajesh Kumar", role: "Mental Health Advisor", org: "IIT Delhi" },
  { name: "Dr. Priya Patel", role: "Counseling Expert", org: "NIMHANS" },
  { name: "Dr. Sameer Ahmed", role: "Regional Mental Health Specialist", org: "J&K Health Services" },
];

export default function Page() {
  return (
    <div className="mind-dark relative min-h-screen overflow-x-clip">
      {/* Background video with blur */}
      <div className="fixed inset-0 -z-10">
        <video
          className="h-full w-full object-cover blur-sm"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/backgrounds/happy-children.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 space-y-20">
        {/* Mission Statement */}
        <Reveal>
          <section className="reveal">
            <div className="glass p-10 md:p-12 rounded-2xl border border-white/10 transition-all duration-500 hover:border-white/20 hover:shadow-xl hover:-translate-y-1 group relative">
              <div className="text-center mb-8">
                <h1 className="text-4xl md:text-6xl font-semibold mb-6">Our Mission</h1>
              </div>
              <div className="max-w-4xl mx-auto space-y-6 text-lg text-muted leading-relaxed">
                <p className="text-xl md:text-2xl text-white font-medium">
                  We're solving a crisis that's silently affecting millions of college students across India.
                </p>
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/10">
                    <p>
                      <strong className="text-white">Rising anxiety, exam stress, and isolation</strong> are pushing students to their breaking point. 
                      Yet <strong className="text-white">stigma prevents help-seeking behavior</strong>, and <strong className="text-white">affordable counselors are hard to find</strong>.
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/10">
                    <p>
                      For students in regions like <strong className="text-white">Jammu & Kashmir</strong>, the challenges are even greater: 
                      <strong className="text-white"> patchy internet connectivity</strong> and <strong className="text-white">cultural barriers</strong> 
                      make traditional mental health solutions inaccessible.
                    </p>
                  </div>
                </div>
                <p className="text-xl text-white font-medium pt-6 text-center">
                  We believe every student deserves access to mental health support—regardless of where they study, what language they speak, or how strong their internet connection is.
                </p>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
            </div>
          </section>
        </Reveal>

        {/* Vision */}
        <Reveal>
          <section className="reveal">
            <div className="glass p-10 rounded-2xl border border-white/10 transition-all duration-500 hover:border-white/20 hover:shadow-xl group relative">
              <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-center">Our Vision</h2>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="zoom-in text-center p-8 rounded-xl bg-white/5 border border-white/5 transition-all duration-300 hover:bg-white/10 hover:border-white/10 hover:-translate-y-2 hover:shadow-lg group/card relative">
                  <div className="text-5xl mb-4 transition-transform duration-300 group-hover/card:scale-110">💪</div>
                  <h3 className="text-xl font-semibold mb-3 text-white">Emotionally Resilient Youth</h3>
                  <p className="text-sm text-muted leading-relaxed">A generation that understands and manages their mental well-being</p>
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover/card:ring-[color:var(--glow-mint)]/40" />
                </div>
                <div className="zoom-in text-center p-8 rounded-xl bg-white/5 border border-white/5 transition-all duration-300 hover:bg-white/10 hover:border-white/10 hover:-translate-y-2 hover:shadow-lg group/card relative">
                  <div className="text-5xl mb-4 transition-transform duration-300 group-hover/card:scale-110">🏫</div>
                  <h3 className="text-xl font-semibold mb-3 text-white">Healthy Campus Culture</h3>
                  <p className="text-sm text-muted leading-relaxed">Colleges where mental health is prioritized and normalized</p>
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover/card:ring-[color:var(--glow-mint)]/40" />
                </div>
                <div className="zoom-in text-center p-8 rounded-xl bg-white/5 border border-white/5 transition-all duration-300 hover:bg-white/10 hover:border-white/10 hover:-translate-y-2 hover:shadow-lg group/card relative">
                  <div className="text-5xl mb-4 transition-transform duration-300 group-hover/card:scale-110">🌍</div>
                  <h3 className="text-xl font-semibold mb-3 text-white">A Society That Cares</h3>
                  <p className="text-sm text-muted leading-relaxed">Where talking about mental health is as normal as talking about physical health</p>
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover/card:ring-[color:var(--glow-mint)]/40" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
            </div>
          </section>
        </Reveal>

        {/* Our Story */}
        <Reveal>
          <section className="reveal">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 text-center">Our Story</h2>
              <div className="glass p-10 md:p-12 rounded-2xl border border-white/10 transition-all duration-500 hover:border-white/20 hover:shadow-xl hover:-translate-y-1 group relative space-y-6 text-muted leading-relaxed">
                <div className="p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/10">
                  <p className="text-lg">
                    MannMitra didn't start as a product—it started as a <strong className="text-white">response to real pain</strong> we witnessed in our own college communities.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/10">
                  <p>
                    We saw friends struggling with anxiety before exams, classmates feeling isolated in hostels, and peers who needed help but couldn't afford counseling. 
                    We noticed how <strong className="text-white">cultural stigma</strong> made it harder to seek support, and how <strong className="text-white">language barriers</strong> 
                    prevented students from expressing their feelings authentically.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/10">
                  <p>
                    During a hackathon, we were challenged to solve a problem statement around mental health accessibility. 
                    But what began as a competition entry quickly evolved into something deeper—a <strong className="text-white">mission to bridge the gaps</strong> 
                    we'd personally experienced.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/10">
                  <p>
                    We built MannMitra because we believe technology should serve humanity, especially when it comes to something as fundamental as mental well-being. 
                    Every feature, every design choice, every line of code is driven by one question: <strong className="text-white">"How can we make mental health support truly accessible to every Indian student?"</strong>
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 hover:from-white/15 hover:to-white/10 transition-all duration-300 border border-white/10 hover:border-white/20">
                  <p className="text-lg pt-2 text-white font-medium text-center">
                    This is more than an app. It's our commitment to creating a world where no student has to struggle alone.
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
              </div>
            </div>
          </section>
        </Reveal>

        {/* How We Support Students */}
        <Reveal>
          <section className="reveal">
            <h2 className="text-3xl md:text-5xl font-semibold mb-12 text-center">How We Support Students</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {supportFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="zoom-in glass p-6 rounded-xl border border-white/10 transition-all duration-300 hover:border-white/20 hover:-translate-y-1 hover:shadow-lg group relative"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{feature.desc}</p>
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* What Makes Us Different */}
        <Reveal>
          <section className="reveal">
            <div className="glass p-10 rounded-2xl border border-white/10 transition-all duration-500 hover:border-white/20 hover:shadow-xl group relative">
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 text-center">What Makes Us Different</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                {differentiators.map((item, index) => (
                  <div
                    key={index}
                    className="zoom-in flex items-start gap-3 p-5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group/card relative"
                  >
                    <span className="text-green-400 text-xl mt-0.5 transition-transform duration-300 group-hover/card:scale-125">✓</span>
                    <span className="text-muted group-hover/card:text-white transition-colors duration-300">{item}</span>
                    <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover/card:ring-green-400/40" />
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
            </div>
          </section>
        </Reveal>

        {/* Backed By Experts */}
        <Reveal>
          <section className="reveal">
            <h2 className="text-3xl md:text-5xl font-semibold mb-12 text-center">Backed By Experts</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {advisors.map((advisor, index) => (
                <div
                  key={index}
                  className="zoom-in glass p-6 rounded-xl border border-white/10 transition-all duration-300 hover:border-white/20 hover:-translate-y-2 hover:shadow-xl text-center group relative"
                >
                  <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">👨‍⚕️</div>
                  <h3 className="text-lg font-semibold mb-2 text-white transition-colors duration-300 group-hover:text-[color:var(--glow-mint)]">{advisor.name}</h3>
                  <p className="text-sm text-muted mb-2">{advisor.role}</p>
                  <p className="text-xs text-muted">{advisor.org}</p>
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
