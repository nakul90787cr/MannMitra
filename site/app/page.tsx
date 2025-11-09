"use client";
import Link from "next/link";
import React, { useRef, useEffect, useState } from "react";
import MentalHealthBlogCards from "@/components/MentalHealthBlogCards";

export default function Home() {
  const perceptionSectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const perceptionSection = perceptionSectionRef.current;

    if (!video || !perceptionSection) {
      return;
    }

    const handleScroll = () => {
      const { top, height } = perceptionSection.getBoundingClientRect();
      const scrollableHeight = height - window.innerHeight;
      
      if (top < 0 && top > -scrollableHeight) {
        const progress = -top / scrollableHeight;
        const newTime = progress * video.duration;
        
        if (isFinite(newTime)) {
          video.currentTime = newTime;
        }
      }
    };

    const handleLoadedMetadata = () => {
      setVideoLoaded(true);
      window.addEventListener('scroll', handleScroll);
    };

    const handleError = () => {
      setVideoLoaded(false);
      if (video.src.includes('custom-scroll.mp4')) {
        video.src = '/backgrounds/happy-children.mp4';
        video.load();
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('error', handleError);
    video.load();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('error', handleError);
    };
  }, []);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const selector = '.reveal, .stagger, .zoom-in, .zoom-out, .tilt-in';
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target as Element);
        }
      });
    }, { threshold: 0.15 });
    els.forEach((el) => obs.observe(el));

    // Magnetic buttons
    const mags = Array.from(document.querySelectorAll<HTMLElement>('.magnet'));
    const max = 4;
    const onMove = (e: MouseEvent) => {
      mags.forEach((btn) => {
        const r = btn.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = Math.max(-max, Math.min(max, (e.clientX - cx) / 20));
        const dy = Math.max(-max, Math.min(max, (e.clientY - cy) / 20));
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
    };
    const onLeave = () => mags.forEach((b) => (b.style.transform = 'translate(0,0)'));

    // Parallax
    const depths = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    const onScroll = () => {
      if (mq.matches) return;
      const y = window.scrollY;
      depths.forEach((el) => {
        const d = parseFloat(el.dataset.parallax || '0');
        el.style.transform = `translateY(${y * d * -1}px)`;
      });
    };
    onScroll();

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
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

      {/* Sticky transparent nav */}
      <LandingNav />

      {/* Hero */}
      <section className="relative flex min-h-[100dvh] items-center">
        <div className="absolute inset-0" data-parallax="0.05">
          <div className="aurora parallax">
            <div className="glow c1" />
            <div className="glow c2" />
            <div className="glow c3" />
          </div>
          <div className="parallax" data-parallax="0.02">
            <Particles count={24} />
          </div>
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-28 parallax" data-parallax="0.15">
          <div className="reveal">
            <h1 className="font-serif text-5xl leading-[1.02] tracking-tight md:text-[clamp(56px,8vw,96px)]">
              A New Dimension
              <br />
              of Wellness
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">
              AI-based companion for mood support & mindful habits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="btn-glow magnet">Sign In</Link>
              <Link href="/signup" className="btn-glow magnet">Get Started</Link>
            </div>
            <div className="mt-16">
              <span className="text-muted">Scroll</span>
              <div className="mt-2 h-8 w-8 animate-pulse rounded-full border border-white/30 text-center leading-8" aria-hidden>↓</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 py-[80px]">
        <header className="reveal text-center mb-12">
          <h2 className="text-3xl md:text-5xl">Powerful Features</h2>
          <p className="mt-2 max-w-2xl mx-auto text-muted">Everything you need for your mental wellness journey.</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "AI Chat Companion",
              description: "24/7 empathetic AI support that understands Indian context and culture.",
              icon: "🤖"
            },
            {
              title: "Counselor Booking",
              description: "Schedule confidential sessions with qualified mental health professionals.",
              icon: "👨‍⚕️"
            },
            {
              title: "Peer Support Forum",
              description: "Connect anonymously with fellow students facing similar challenges.",
              icon: "👥"
            },
            {
              title: "Resource Library",
              description: "Access articles, videos, and exercises in Hindi, English, and regional languages.",
              icon: "📚"
            },
            {
              title: "Complete Privacy",
              description: "Your data is encrypted and anonymized. No personal information stored.",
              icon: "🔒"
            },
            {
              title: "Multilingual Support",
              description: "Available in 10+ Indian languages with cultural context awareness.",
              icon: "🌐"
            },
            {
              title: "Crisis Detection",
              description: "AI monitors conversations and alerts counselors during mental health emergencies.",
              icon: "🚨"
            },
            {
              title: "Wellness Tracking",
              description: "Monitor your mood, stress levels, and mental health progress over time.",
              icon: "📊"
            },
            {
              title: "24/7 Emergency Support",
              description: "Immediate access to crisis helplines and emergency mental health resources.",
              icon: "🆘"
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="zoom-in glass p-6 rounded-xl border border-white/10 transition-all duration-300 hover:border-white/20 hover:-translate-y-1 hover:shadow-lg group relative"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
              <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
            </div>
          ))}
        </div>
      </section>

      {/* User Engagement Features */}
      <section id="engagement" className="relative z-10 mx-auto max-w-7xl px-6 py-[80px]">
        <header className="reveal text-center mb-12">
          <h2 className="text-3xl md:text-5xl">User Engagement Features</h2>
          <p className="mt-2 max-w-2xl mx-auto text-muted">Connected experiences that keep you engaged and motivated.</p>
        </header>
        <div className="relative">
          {/* Chain connection line - hidden on mobile, visible on larger screens */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-blue-500 via-orange-500 to-pink-500 opacity-30 -translate-y-1/2" style={{ top: '50%' }} />
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Fidget Products",
                description: "Small, tactile items designed to enhance focus and reduce stress.",
                icon: "🌀",
                colorClass: "text-emerald-400 border-emerald-400/30 hover:border-emerald-400/50",
                ringClass: "group-hover:ring-emerald-400/40"
              },
              {
                title: "Online Workshops",
                description: "Interactive sessions that foster creativity and skill development.",
                icon: "💻",
                colorClass: "text-blue-400 border-blue-400/30 hover:border-blue-400/50",
                ringClass: "group-hover:ring-blue-400/40"
              },
              {
                title: "Reward System",
                description: "Incentives that motivate task completion and engagement.",
                icon: "🏆",
                colorClass: "text-orange-400 border-orange-400/30 hover:border-orange-400/50",
                ringClass: "group-hover:ring-orange-400/40"
              },
              {
                title: "Community & Belonging",
                description: "Initiatives that foster a sense of connection and shared identity.",
                icon: "👥",
                colorClass: "text-pink-400 border-pink-400/30 hover:border-pink-400/50",
                ringClass: "group-hover:ring-pink-400/40"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`zoom-in glass p-6 rounded-xl border ${feature.colorClass} transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group relative`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className={`text-xl font-semibold mb-2 ${feature.colorClass.split(' ')[0]}`}>{feature.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
                <div className={`pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 ${feature.ringClass}`} />
              </div>
            ))}
          </div>

          {/* Bottom row - connecting features */}
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3 mt-6 lg:mt-8 lg:px-12">
            {[
              {
                title: "Merchandise",
                description: "Branded items that promote a sense of belonging and identity.",
                icon: "👕",
                colorClass: "text-emerald-300 border-emerald-300/30 hover:border-emerald-300/50",
                ringClass: "group-hover:ring-emerald-300/40"
              },
              {
                title: "Healthy Eating Suggestions",
                description: "Guidance on nutrition to support well-being and energy levels.",
                icon: "🥗",
                colorClass: "text-yellow-400 border-yellow-400/30 hover:border-yellow-400/50",
                ringClass: "group-hover:ring-yellow-400/40"
              },
              {
                title: "Local Events",
                description: "Information on nearby activities to encourage participation and community involvement.",
                icon: "🎉",
                colorClass: "text-red-400 border-red-400/30 hover:border-red-400/50",
                ringClass: "group-hover:ring-red-400/40"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`zoom-in glass p-6 rounded-xl border ${feature.colorClass} transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group relative`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className={`text-xl font-semibold mb-2 ${feature.colorClass.split(' ')[0]}`}>{feature.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
                <div className={`pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 ${feature.ringClass}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mental Health Resources Blog Cards */}
      <MentalHealthBlogCards />

      {/* Scroll Animation Section with Frame-by-Frame Video */}
      <section
        id="perception"
        ref={perceptionSectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background video - scrubs frame-by-frame based on scroll */}
        <div className="absolute inset-0 -z-10">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            style={{
              willChange: 'currentTime',
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
            onLoadedMetadata={() => {
              setVideoLoaded(true);
            }}
            onError={(e) => {
              setVideoLoaded(false);
              // Fallback: try loading the backup video
              if (videoRef.current) {
                videoRef.current.src = "/backgrounds/happy-children.mp4";
                videoRef.current.load();
              }
            }}
          >
            <source src="/backgrounds/custom-scroll.mp4" type="video/mp4" />
            {/* Fallback source */}
            <source src="/backgrounds/happy-children.mp4" type="video/mp4" />
          </video>
          
          {/* Loading indicator */}
          {!videoLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                <p className="text-white/80">Loading motion video...</p>
              </div>
            </div>
          )}
        </div>
        



      </section>

      {/* Mind Over Matter */}
      <section id="learn-more" className="mx-auto max-w-7xl px-6 py-[80px]">
        <div className="reveal grid gap-10 md:grid-cols-2">
          <div>
            <div className="zoom-in relative overflow-hidden rounded-2xl">
              <img src={neuralImage} alt="Neural energy waves" className="h-80 w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl">Mind over matter — emotional energy</h3>
            <p className="mt-3 text-muted">Our AI gently identifies emotional drift from your micro-journals and breathing patterns, helping you notice when to pause and reset.</p>
            <p className="mt-3 text-muted">Signals stay private on your device until you choose to sync. You’re always in control.</p>
            <button className="mt-6 btn-ghost">Learn how this works</button>
          </div>
        </div>
      </section>

      {/* North Stars */}
      <section className="mx-auto max-w-7xl px-6 py-[80px]">
        <header className="reveal text-center mb-10">
          <h3 className="text-3xl md:text-5xl">North Stars</h3>
          <p className="mt-2 max-w-2xl mx-auto text-muted">Core pillars that guide your wellness journey.</p>
        </header>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {["Mood Awareness","Sleep Hygiene","Anxiety Management","Daily Journaling","Self-Compassion","Community Support"].map((t) => (
            <div key={t} className="zoom-in glass p-6 text-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="text-sm text-muted mb-2">Pillar</div>
              <div className="text-base font-medium">{t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Activities Carousel */}
      <ActivitiesCarousel />

      {/* Newsletter */}
      <section className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl px-6 py-[80px]">
        <div className="absolute inset-0 aurora opacity-70">
          <div className="glow c1" />
          <div className="glow c2" />
        </div>
        <div className="relative z-10">
          <h3 className="reveal text-2xl md:text-3xl">Your mind deserves gentle attention.</h3>
          <form className="reveal mt-6 flex flex-col gap-3 md:flex-row">
            <input required className="input bg-white/10 text-white placeholder-white/60" placeholder="Email" type="email" />
            <label className="flex items-center gap-2 text-xs text-muted">
              <input type="checkbox" required /> I agree to receive updates
            </label>
            <button className="btn-glow" type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      {/* App Teaser */}
      <section className="mx-auto max-w-7xl px-6 py-[80px]">
        <h3 className="reveal text-2xl md:text-3xl">Wellness that fits your pocket.</h3>
          <div className="zoom-in mt-6 grid items-center gap-6 md:grid-cols-2">
          <div className="text-muted">Mood check-ins, emotional highlights, and a breathing timer — designed for calm, focused use.</div>
          <div className="grid grid-cols-3 gap-3">
            {appShots.map((s, i) => (
              <img key={i} src={s} alt="App preview" className="h-64 w-full rounded-xl object-cover transition-transform duration-500 hover:scale-[1.03]" />
            ))}
          </div>
        </div>
        <div className="mt-4"><span className="badge">Beta Registration Open</span></div>
      </section>

      {/* Footer */}
      <LandingFooter />
    </div>
  );
}

function Particles({ count = 20 }: { count?: number }) {
  const [dots, setDots] = React.useState<Array<{ left: string; top: string; width: string; height: string; animationDuration: string; animationDelay: string }>>([]);
  React.useEffect(() => {
    const gen = Array.from({ length: count }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 2 + 1}px`,
      height: `${Math.random() * 2 + 1}px`,
      animationDuration: `${18 + Math.random() * 4}s`,
      animationDelay: `${Math.random() * 10}s`,
    }));
    setDots(gen);
  }, [count]);
  return (
    <div aria-hidden className="absolute inset-0">
      {dots.map((d, i) => (
        <span key={i} className="particle" style={d} />
      ))}
    </div>
  );
}

function LandingNav() {
  const [solid, setSolid] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${solid ? 'bg-black/80 backdrop-blur' : 'bg-transparent'} border-b border-white/10`}> 
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">〽️</span>
          <span className="font-medium">MannMitra</span>
        </div>
        <nav className="hidden gap-6 md:flex">
          <a href="#features" className="text-sm text-white/90 hover:text-white link-underline">Features</a>
          <Link href="/about" className="text-sm text-white/90 hover:text-white link-underline">About</Link>
          <a href="#contact" className="text-sm text-white/90 hover:text-white link-underline">Contact</a>
          <Link href="/login" className="text-sm text-white/90 hover:text-white link-underline">Sign In</Link>
        </nav>
      </div>
    </header>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Student, Delhi University",
      content: "MannMitra has been a game-changer for me. The AI companion understands my struggles and provides genuine support. It's like having a friend who's always there.",
      rating: 5,
      avatar: "👩‍🎓"
    },
    {
      name: "Rahul Kumar",
      role: "Software Engineer, Bangalore",
      content: "The mood tracking feature helped me understand my emotional patterns better. The breathing exercises are incredibly calming. Highly recommend!",
      rating: 5,
      avatar: "👨‍💻"
    },
    {
      name: "Ananya Patel",
      role: "Graduate Student, Mumbai",
      content: "As someone who struggled with anxiety, MannMitra's guided meditations and journal prompts have been life-changing. The privacy-first approach gives me peace of mind.",
      rating: 5,
      avatar: "👩‍🎓"
    },
    {
      name: "Vikram Singh",
      role: "College Student, Pune",
      content: "The multilingual support is amazing! Being able to express myself in Hindi makes all the difference. The community forum is supportive and welcoming.",
      rating: 5,
      avatar: "👨‍🎓"
    },
    {
      name: "Sneha Reddy",
      role: "Working Professional, Hyderabad",
      content: "The 24/7 availability is crucial for me. Knowing I can access support anytime, especially during difficult moments, has been invaluable.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Arjun Mehta",
      role: "Student, IIT Delhi",
      content: "The cognitive reframing exercises have helped me develop a more positive mindset. The app's design is beautiful and the experience is truly calming.",
      rating: 5,
      avatar: "👨‍🎓"
    }
  ];

  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-[80px]">
      <header className="reveal text-center mb-12">
        <h2 className="text-3xl md:text-5xl">What People Say</h2>
        <p className="mt-2 max-w-2xl mx-auto text-muted">Real stories from our community of users.</p>
      </header>
      <div ref={containerRef} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            data-testimonial-card
            data-index={index}
            style={{
              transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
            }}
            className={`
              glass p-6 rounded-xl border border-white/10 
              transition-all duration-700 ease-out
              ${isVisible 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-8 scale-95'
              }
              hover:border-white/20 hover:-translate-y-1 hover:shadow-lg
              group relative
            `}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="text-4xl flex-shrink-0">{testimonial.avatar}</div>
              <div className="flex-1">
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-muted mt-1">{testimonial.role}</div>
              </div>
            </div>
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-sm">★</span>
              ))}
            </div>
            <p className="text-sm text-muted leading-relaxed italic">
              "{testimonial.content}"
            </p>
            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-[color:var(--glow-mint)]/40" />
          </div>
        ))}
      </div>
    </section>
  );
}

function ActivitiesCarousel() {
  const slides = [
    { tag: '01', title: 'Sentiment Journals', img: carousel2, desc: 'See gentle insights from your own words.' },
    { tag: '02', title: 'Guided Breathing', img: carousel3, desc: 'Reset with calming rhythms anywhere.' },
    { tag: '03', title: 'Cognitive Reframes', img: carousel4, desc: 'Practice kinder inner dialogue.' },
  ];
  const [i, setI] = React.useState(0);
  const [email, setEmail] = React.useState('');
  const [toast, setToast] = React.useState<{ type: 'ok'|'err'; msg: string } | null>(null);
  const next = () => setI((p) => (p + 1) % slides.length);
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setToast({ type: 'err', msg: 'Please enter a valid email.' });
      return;
    }
    setToast({ type: 'ok', msg: "We'll check-in with you soon." });
    setEmail('');
    setTimeout(() => setToast(null), 3000);
  };
  const s = slides[i];
  return (
    <section className="mx-auto max-w-7xl px-6 py-[80px]">
      <header className="reveal text-center mb-10">
        <h2 className="text-3xl md:text-5xl">Activities</h2>
        <p className="mt-2 max-w-2xl mx-auto text-muted">Explore our core wellness practices.</p>
      </header>
      <div className="zoom-in overflow-hidden rounded-2xl border border-white/10">
        <div className="relative grid items-center gap-0 md:grid-cols-2">
          <img src={s.img} alt={s.title} className="h-[480px] w-full object-cover" />
          <div className="p-8 md:p-12">
            <div className="text-sm text-muted">{s.tag}</div>
            <h4 className="mt-2 text-3xl md:text-4xl">{s.title}</h4>
            <p className="mt-3 text-base text-muted leading-relaxed">{s.desc}</p>
            <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input className="input bg-white/10 text-white placeholder-white/60" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn-ghost" type="submit">Get notified</button>
            </form>
            {toast && (
              <div className={`mt-3 rounded-lg p-2 text-sm ${toast.type === 'ok' ? 'text-[color:var(--glow-mint)] ring-1 ring-[color:var(--glow-mint)]/40' : 'text-red-300 ring-1 ring-red-400/40'}`}>{toast.msg}</div>
            )}
            <div className="mt-8 flex gap-3">
              <button aria-label="Previous" onClick={prev} className="btn-ghost px-4 py-2">←</button>
              <button aria-label="Next" onClick={next} className="btn-ghost px-4 py-2">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">〽️</span>
              <span className="font-medium">MannMitra</span>
            </div>
            <div className="mt-2 text-sm text-muted">Designed with empathy</div>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-white/90">
            <Link href="/about" className="link-underline">About</Link>
            <a href="#features" className="link-underline">Features</a>
            <a href="#activities" className="link-underline">Activities</a>
            <a href="#journal" className="link-underline">Journal AI</a>
            <a href="#languages" className="link-underline">Languages</a>
            <a href="#contact" className="link-underline">Contact</a>
          </nav>
          <div className="flex items-center justify-start gap-3 md:justify-end">
            <a href="#" aria-label="Twitter" className="btn-ghost">X</a>
            <a href="#" aria-label="Instagram" className="btn-ghost">IG</a>
            <a href="#" aria-label="LinkedIn" className="btn-ghost">in</a>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-muted">
          <div>© MannMitra 2025</div>
          <div className="flex gap-4">
            <a href="#" className="link-underline">Privacy</a>
            <a href="#" className="link-underline">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Royalty-free image selections (Unsplash placeholders)
const manifestoImages = [
  "https://images.unsplash.com/photo-1516822003754-cca485356ecb?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511295742362-92c96b35a6c3?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=1200&auto=format&fit=crop",
];
const neuralImage = "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?q=80&w=1600&auto=format&fit=crop";
const carousel1 = "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop";
const carousel2 = "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1600&auto=format&fit=crop";
const carousel3 = "https://images.unsplash.com/photo-1552074280-efb6a35ba3f3?q=80&w=1600&auto=format&fit=crop";
const carousel4 = "https://images.unsplash.com/photo-1516054719048-38394ee88904?q=80&w=1600&auto=format&fit=crop";
const appShots = [
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1514041181368-bca62cceffcd?q=80&w=1200&auto=format&fit=crop",
];

