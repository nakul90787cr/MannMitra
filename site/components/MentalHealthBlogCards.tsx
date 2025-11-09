"use client";

import React, { useState, useEffect } from 'react';
import GlassCard from "@/components/GlassCard";

interface BlogPost {
  id: number;
  title: string;
  description: string;
  source: string;
  url: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Recognize the Signs: Depression & Anxiety",
    description: "Quick facts about depression and anxiety symptoms with link to deeper article from The Live Love Laugh Foundation.",
    source: "The Live Love Laugh Foundation",
    url: "https://www.thelivelovelaughfoundation.org/blog?utm_source=chatgpt.com",
    category: "Awareness"
  },
  {
    id: 2,
    title: "Therapy 101: What to Expect",
    description: "Short introduction to therapy and what to expect during sessions from Heart It Out.",
    source: "Heart It Out",
    url: "https://heartitout.in/blogs/?srsltid=AfmBOorvMBSILpWxmJRJ1sUs4icdKQ9hu-oSxxiPrX7aWzy7ZraXbl2S&utm_source=chatgpt.com",
    category: "Therapy"
  },
  {
    id: 3,
    title: "Hidden Drivers: Childhood Emotional Neglect",
    description: "Insights about how childhood emotional neglect affects adult mental health by Dr. Prerna Kohli.",
    source: "Dr. Prerna Kohli",
    url: "https://drprernakohli.in/blog/?utm_source=chatgpt.com",
    category: "Understanding"
  },
  {
    id: 4,
    title: "Expert Support: When to Choose a Coach or Therapist",
    description: "Summary of when to choose between a mental health coach or therapist from MpowerMinds.",
    source: "MpowerMinds",
    url: "https://mpowerminds.com/blog?utm_source=chatgpt.com",
    category: "Guidance"
  },
  {
    id: 5,
    title: "Youth Anxiety: Beyond Exams & Career",
    description: "Research on anxiety among young people due to economic issues, especially post-COVID impacts.",
    source: "MIND India",
    url: "https://www.mindindia.org/blogs/anxiety-and-depression-among-young-people-due-to-economic-loss-of-parents-in-covid-19?utm_source=chatgpt.com",
    category: "Youth"
  },
  {
    id: 6,
    title: "Therapy vs First-Aid: What's the Difference?",
    description: "Comparison between mental health therapy and first-aid approaches from MHFA India.",
    source: "MHFA India",
    url: "https://www.mhfaindia.com/blogs-list?utm_source=chatgpt.com",
    category: "Education"
  },
  {
    id: 7,
    title: "Mental Health Disorders Simplified",
    description: "Accessible facts about common mental health disorders explained in simple terms.",
    source: "Sukoon Health",
    url: "https://sukoonhealth.com/blogs/?utm_source=chatgpt.com",
    category: "Education"
  },
  {
    id: 8,
    title: "Stories of Healing & Self-Care",
    description: "Personal stories about trauma, healing, and self-care practices from The Health Collective.",
    source: "The Health Collective",
    url: "https://healthcollective.in/tag/mental-health-blog/?utm_source=chatgpt.com",
    category: "Stories"
  },
  {
    id: 9,
    title: "Your Rights, Your Wellness",
    description: "Information about mental health rights, laws, and community mental health in India.",
    source: "CMHLP",
    url: "https://cmhlp.org/blogs/?utm_source=chatgpt.com",
    category: "Rights"
  },
  {
    id: 10,
    title: "Mental Health Fitness: 10 Simple Exercises",
    description: "Top 10 exercises to enhance mental health and wellbeing from WelJii.",
    source: "WelJii",
    url: "https://www.weljii.com/blog/top-10-exercises-to-enhance-mental-health/?utm_source=chatgpt.com",
    category: "Exercises"
  },
  {
    id: 11,
    title: "Gen Z Wellness: Tips That Work",
    description: "Practical mental wellness tips specifically for Indian Gen Z from TalkToAngel.",
    source: "TalkToAngel",
    url: "https://www.talktoangel.com/blog/mental-wellness-tips-for-indian-genz?utm_source=chatgpt.com",
    category: "Youth"
  }
];

export default function MentalHealthBlogCards() {
  const [displayedPosts, setDisplayedPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Shuffle and select 6 random posts on component mount
    const shuffleArray = (array: BlogPost[]) => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    const shuffledPosts = shuffleArray(blogPosts);
    setDisplayedPosts(shuffledPosts.slice(0, 6));
    setIsLoading(false);
  }, []);

  const handleCardClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (isLoading) {
    return (
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-[80px]">
        <header className="reveal text-center mb-10">
          <h2 className="text-3xl md:text-5xl">Mental Health Resources</h2>
          <p className="mt-2 max-w-2xl mx-auto text-muted">Curated articles and insights from Indian mental health experts.</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="glass p-6 rounded-xl h-64">
                <div className="h-4 bg-white/20 rounded mb-4"></div>
                <div className="h-6 bg-white/20 rounded mb-2"></div>
                <div className="h-4 bg-white/20 rounded mb-4"></div>
                <div className="h-3 bg-white/20 rounded mb-2"></div>
                <div className="h-3 bg-white/20 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 py-[80px]">
      <header className="reveal text-center mb-10">
        <h2 className="text-3xl md:text-5xl">Mental Health Resources</h2>
        <p className="mt-2 max-w-2xl mx-auto text-muted">Curated articles and insights from Indian mental health experts.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedPosts.map((post) => (
          <div 
            key={post.id} 
            onClick={() => handleCardClick(post.url)}
            className="cursor-pointer"
          >
            <GlassCard className="p-6 transition-transform duration-300 hover:-translate-y-1 group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-teal-400 bg-teal-400/10 px-2 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-muted">{post.source}</span>
            </div>
            
            <h3 className="text-lg font-semibold mb-3 group-hover:text-teal-400 transition-colors">
              {post.title}
            </h3>
            
            <p className="text-sm text-muted mb-4 line-clamp-3">
              {post.description}
            </p>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-teal-400 font-medium">Read More →</span>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-teal-400 rounded-full opacity-50"></span>
                <span className="w-2 h-2 bg-teal-400 rounded-full opacity-75"></span>
                <span className="w-2 h-2 bg-teal-400 rounded-full"></span>
              </div>
            </div>
          </GlassCard>
          </div>
        ))}
      </div>
      
      {/* Volunteer Listener Option */}
      <div className="mt-12 text-center">
        <GlassCard className="p-8 max-w-2xl mx-auto border-2 border-teal-400/30 hover:border-teal-400/50 transition-all duration-300">
          <div className="text-center mb-6">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-2xl font-semibold text-teal-400 mb-2">Become a Volunteer Listener</h3>
            <p className="text-muted text-sm">
              Join our community of trained volunteer listeners. Support others on their mental health journey while developing your own emotional intelligence.
            </p>
          </div>
          
          <div className="grid gap-4 md:grid-cols-3 mb-6 text-xs">
            <div className="text-center">
              <div className="text-teal-400 mb-1">🎯</div>
              <div className="font-medium">Active Listening</div>
              <div className="text-muted">Learn empathetic communication</div>
            </div>
            <div className="text-center">
              <div className="text-teal-400 mb-1">⭐</div>
              <div className="font-medium">Flexible Hours</div>
              <div className="text-muted">Volunteer when it suits you</div>
            </div>
            <div className="text-center">
              <div className="text-teal-400 mb-1">🌱</div>
              <div className="font-medium">Make Impact</div>
              <div className="text-muted">Help others find their voice</div>
            </div>
          </div>
          
          <button 
            onClick={() => window.open('/volunteer', '_blank')}
            className="btn-glow bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Apply to Volunteer
          </button>
          
          <p className="text-xs text-muted mt-4">
            Training provided • No prior experience required • 18+ only
          </p>
        </GlassCard>
      </div>
      
      <div className="text-center mt-8">
        <p className="text-sm text-muted">
          Articles refresh every time you visit • Click any card to read the full article
        </p>
      </div>
    </section>
  );
}