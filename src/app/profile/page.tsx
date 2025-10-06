"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { gsap } from "gsap";

export default function Profile() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [particles, setParticles] = useState<Array<{left: number, top: number, delay: number}>>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const loginFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if user is logged in (check localStorage or your auth system)
    const user = localStorage.getItem('brainrush_user');
    setIsLoggedIn(!!user);

    // Generate particles
    setParticles(
      Array.from({ length: 40 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5
      }))
    );

    // Animate entrance
    if (heroRef.current && cardRef.current) {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: -50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );
      
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 1, delay: 0.3, ease: "back.out(1.7)" }
      );
    }
  }, []);

  const handleSignUp = () => {
    router.push('/signup');
  };

  const handleSignInClick = () => {
    setShowLoginForm(true);
    
    // Animate login form entrance
    if (loginFormRef.current) {
      gsap.fromTo(
        loginFormRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" }
      );
    }
  };

  const handleBackToLocked = () => {
    setShowLoginForm(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    // Check credentials
    if (email === 'admin@admin.com' && password === 'admin') {
      // Save user data to localStorage
      const userData = {
        email: email,
        username: 'Admin',
        joinDate: new Date().toISOString(),
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
      };
      
      localStorage.setItem('brainrush_user', JSON.stringify(userData));
      setIsLoggedIn(true);
      
      // Animate transition
      gsap.to(loginFormRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        onComplete: () => {
          // Page will re-render with profile dashboard
        }
      });
    } else {
      alert('Invalid credentials! ❌\n\nPlease use:\nEmail: admin@admin.com\nPassword: admin');
    }
  };

  if (isLoggedIn) {
    const userData = JSON.parse(localStorage.getItem('brainrush_user') || '{}');
    
    // Get stats from localStorage
    const getAllStats = () => {
      const stats = {
        totalTests: 0,
        totalScore: 0,
        bestScores: {} as Record<string, number>
      };
      
      const testKeys = [
        'sequenceMemory_scores',
        'numberMemory_scores',
        'verbalMemory_scores',
        'visualMemory_scores',
        'chimpTest_scores',
        'typing_scores',
        'reactionTime_scores',
        'aimTrainer_scores'
      ];
      
      testKeys.forEach(key => {
        const scores = JSON.parse(localStorage.getItem(key) || '[]');
        if (scores.length > 0) {
          stats.totalTests += scores.length;
          const best = Math.max(...scores);
          stats.bestScores[key] = best;
          stats.totalScore += best;
        }
      });
      
      return stats;
    };
    
    const stats = getAllStats();
    
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
        <Navbar />
        
        {/* Animated grid background */}
        <div className="fixed inset-0 opacity-5 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(168, 85, 247, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168, 85, 247, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        {/* Glowing orbs */}
        <div className="fixed top-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="fixed bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

        <main className="container mx-auto px-4 py-24 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* Profile Header */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border-2 border-purple-500/30 rounded-3xl p-8 mb-8 shadow-[0_0_60px_rgba(168,85,247,0.3)]">
              <div className="flex flex-col md:flex-row items-center gap-8">
                
                {/* Avatar */}
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-1 shadow-[0_0_40px_rgba(168,85,247,0.6)]">
                    <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center overflow-hidden">
                      <svg className="w-20 h-20 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                  </div>
                  {/* Online badge */}
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-emerald-500 border-4 border-gray-900 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.6)]"></div>
                </div>

                {/* User Info */}
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {userData.username}
                  </h1>
                  <p className="text-gray-400 mb-4">{userData.email}</p>
                  
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full">
                      <span className="text-purple-400 text-sm font-bold">🔥 {stats.totalTests} Tests Completed</span>
                    </div>
                    <div className="px-4 py-2 bg-pink-500/20 border border-pink-500/30 rounded-full">
                      <span className="text-pink-400 text-sm font-bold">⭐ Rank: Brain Master</span>
                    </div>
                    <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full">
                      <span className="text-cyan-400 text-sm font-bold">📅 Joined {new Date(userData.joinDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    localStorage.removeItem('brainrush_user');
                    setIsLoggedIn(false);
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-xl hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[
                { icon: "🎯", label: "Total Tests", value: stats.totalTests, color: "from-purple-500 to-pink-500", glow: "rgba(168,85,247,0.3)" },
                { icon: "🏆", label: "Best Score", value: Math.max(...Object.values(stats.bestScores), 0), color: "from-yellow-500 to-orange-500", glow: "rgba(251,191,36,0.3)" },
                { icon: "⚡", label: "Streak", value: "7 days", color: "from-emerald-500 to-cyan-500", glow: "rgba(16,185,129,0.3)" },
                { icon: "📊", label: "Avg Score", value: stats.totalTests > 0 ? Math.round(stats.totalScore / Object.keys(stats.bestScores).length) : 0, color: "from-cyan-500 to-blue-500", glow: "rgba(6,182,212,0.3)" }
              ].map((stat, idx) => (
                <div 
                  key={idx}
                  className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border-2 border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/40 transition-all duration-300 hover:scale-105"
                  style={{ boxShadow: `0 0 30px ${stat.glow}` }}
                >
                  <div className={`inline-block p-3 bg-gradient-to-br ${stat.color} rounded-xl mb-4 shadow-lg`}>
                    <span className="text-3xl">{stat.icon}</span>
                  </div>
                  <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Recent Activity & Achievements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Recent Activity */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border-2 border-purple-500/30 rounded-3xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.2)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
                </div>

                <div className="space-y-4">
                  {Object.entries(stats.bestScores).slice(0, 5).map(([key, score], idx) => {
                    const testNames: Record<string, string> = {
                      'sequenceMemory_scores': 'Sequence Memory',
                      'numberMemory_scores': 'Number Memory',
                      'verbalMemory_scores': 'Verbal Memory',
                      'visualMemory_scores': 'Visual Memory',
                      'chimpTest_scores': 'Chimp Test',
                      'typing_scores': 'Typing Speed',
                      'reactionTime_scores': 'Reaction Time',
                      'aimTrainer_scores': 'Aim Trainer'
                    };
                    
                    return (
                      <div key={idx} className="flex items-center gap-4 p-4 bg-gray-900/50 border border-purple-500/20 rounded-xl hover:border-purple-500/40 transition-all">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">🎯</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-bold">{testNames[key]}</div>
                          <div className="text-gray-400 text-sm">Best Score: {score}</div>
                        </div>
                        <div className="text-emerald-400 font-bold">+{score}</div>
                      </div>
                    );
                  })}
                  
                  {Object.keys(stats.bestScores).length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                      <p className="text-lg mb-2">No activity yet</p>
                      <p className="text-sm">Start taking tests to see your progress!</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border-2 border-purple-500/30 rounded-3xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.2)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-white">Achievements</h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "🎯", title: "First Test", desc: "Complete your first test", unlocked: stats.totalTests >= 1 },
                    { icon: "🔥", title: "On Fire", desc: "Complete 10 tests", unlocked: stats.totalTests >= 10 },
                    { icon: "🏆", title: "Champion", desc: "Score above 50", unlocked: Math.max(...Object.values(stats.bestScores), 0) >= 50 },
                    { icon: "⭐", title: "Expert", desc: "Score above 100", unlocked: Math.max(...Object.values(stats.bestScores), 0) >= 100 },
                    { icon: "💎", title: "Master", desc: "Complete all tests", unlocked: Object.keys(stats.bestScores).length === 8 },
                    { icon: "🚀", title: "Speed Demon", desc: "Fast reaction time", unlocked: false }
                  ].map((achievement, idx) => (
                    <div 
                      key={idx}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        achievement.unlocked 
                          ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/40 hover:scale-105' 
                          : 'bg-gray-900/30 border-gray-700 opacity-50'
                      }`}
                    >
                      <div className="text-4xl mb-2">{achievement.icon}</div>
                      <div className="text-white font-bold text-sm mb-1">{achievement.title}</div>
                      <div className="text-gray-400 text-xs">{achievement.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-950 relative overflow-hidden">
      <Navbar />

      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `float ${5 + Math.random() * 10}s ${particle.delay}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.7s" }}></div>

      <main className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          {/* Hero Section */}
          <div ref={heroRef} className="text-center mb-16 space-y-6">
            <div className="inline-block">
              <div className="relative">
                {/* Animated profile icon */}
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-[0_0_60px_rgba(168,85,247,0.6)] animate-pulse">
                  <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                {/* Floating badge */}
                <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.6)] animate-bounce">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(168,85,247,0.8)]">
                Your Profile
              </h1>
              <p className="text-2xl text-gray-300 font-light">
                Özel özelliklerin kilidini açın ve ilerlemenizi takip edin
              </p>
            </div>
          </div>

          {/* Access Denied Card OR Login Form */}
          <div ref={showLoginForm ? loginFormRef : cardRef} className="relative max-w-3xl mx-auto">
            {/* Glowing background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl rounded-3xl"></div>
            
            {!showLoginForm ? (
              // Profile Locked Card
              <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-2xl border-2 border-purple-500/30 rounded-3xl p-12 shadow-[0_0_60px_rgba(168,85,247,0.3)]">
              
              {/* Lock Icon */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-purple-500/30 rounded-2xl flex items-center justify-center">
                    <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                    </svg>
                  </div>
                  {/* Pulse rings */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-purple-500/50 animate-ping"></div>
                  <div className="absolute inset-0 rounded-2xl border-2 border-pink-500/50 animate-ping" style={{ animationDelay: "0.3s" }}></div>
                </div>
              </div>

              {/* Message */}
              <div className="text-center space-y-6 mb-10">
                <h2 className="text-4xl font-bold text-white">
                  🔒 Profile Locked
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed max-w-xl mx-auto">
                  Create an account to unlock your personal dashboard, track your progress, and compete with players worldwide!
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {[
                  { icon: "📊", title: "Track Progress", desc: "View detailed stats & analytics" },
                  { icon: "🏆", title: "Leaderboards", desc: "Compete globally" },
                  { icon: "🎯", title: "Achievements", desc: "Unlock badges & rewards" },
                  { icon: "📈", title: "Performance", desc: "Monitor improvement over time" }
                ].map((feature, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 rounded-xl hover:border-purple-400/40 transition-all duration-300 group"
                  >
                    <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-bold">{feature.title}</h3>
                      <p className="text-gray-400 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="space-y-4">
                <button
                  onClick={handleSignUp}
                  className="w-full py-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-xl hover:shadow-[0_0_50px_rgba(168,85,247,0.7)] transition-all duration-300 hover:scale-105 relative overflow-hidden group cursor-pointer"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                    Create Free Account
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                <p className="text-center text-gray-400">
                  Already have an account?{" "}
                  <button 
                    onClick={handleSignInClick}
                    className="text-purple-400 hover:text-purple-300 font-bold underline cursor-pointer transition-colors"
                  >
                    Sign In
                  </button>
                </p>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 pt-8 border-t border-gray-700">
                <div className="flex flex-wrap justify-center items-center gap-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-purple-400">0</div>
                    <div className="text-sm text-gray-400">Active Users</div>
                  </div>
                  <div className="w-px h-12 bg-gray-700"></div>
                  <div>
                    <div className="text-3xl font-bold text-pink-400">50+</div>
                    <div className="text-sm text-gray-400">Tests Completed</div>
                  </div>
                  <div className="w-px h-12 bg-gray-700"></div>
                  <div>
                    <div className="text-3xl font-bold text-cyan-400">5.0★</div>
                    <div className="text-sm text-gray-400">User Rating</div>
                  </div>
                </div>
              </div>
            </div>
            ) : (
              // Login Form
              <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-2xl border-2 border-purple-500/30 rounded-3xl p-12 shadow-[0_0_60px_rgba(168,85,247,0.3)]">
                
                {/* Back Button */}
                <button
                  onClick={handleBackToLocked}
                  aria-label="Back to profile locked screen"
                  className="absolute top-6 left-6 p-2 text-gray-400 hover:text-purple-400 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>

                {/* Login Icon */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-purple-500/30 rounded-2xl flex items-center justify-center">
                      <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-bold text-white mb-2">Welcome Back!</h2>
                  <p className="text-gray-400">Sign in to continue your brain training journey</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-6 mb-6">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 block">Email</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                        </svg>
                      </div>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="your@email.com"
                        className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all"
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 block">Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                        </svg>
                      </div>
                      <input
                        type="password"
                        name="password"
                        required
                        placeholder="••••••••"
                        className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all"
                      />
                    </div>
                  </div>

                  {/* Forgot Password */}
                  <div className="text-right">
                    <button type="button" className="text-sm text-purple-400 hover:text-purple-300 transition-colors cursor-pointer">
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-xl hover:shadow-[0_0_50px_rgba(168,85,247,0.7)] transition-all duration-300 hover:scale-105 relative overflow-hidden group cursor-pointer"
                  >
                    <span className="relative z-10">Sign In</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </form>

                {/* Divider */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-gray-800 text-gray-400">Or continue with</span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <button className="flex items-center justify-center gap-3 px-4 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-xl hover:border-purple-500 transition-all duration-300 group">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/>
                      <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"/>
                      <path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"/>
                      <path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067Z"/>
                    </svg>
                    <span className="text-white font-medium cursor-pointer">Google</span>
                  </button>

                  <button className="flex items-center justify-center gap-3 px-4 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-xl hover:border-purple-500 transition-all duration-300 group">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span className="text-white font-medium cursor-pointer">GitHub</span>
                  </button>
                </div>

                {/* Sign Up Link */}
                <p className="text-center text-gray-400">
                  Don't have an account?{" "}
                  <button 
                    onClick={handleSignUp}
                    className="text-purple-400 hover:text-purple-300 font-bold underline cursor-pointer transition-colors"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            )}
          </div>

          {/* Additional Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { 
                icon: "⚡", 
                title: "Instant Access", 
                desc: "Sign up in seconds and start testing immediately",
                color: "from-yellow-500/20 to-orange-500/20",
                borderColor: "border-yellow-500/30"
              },
              { 
                icon: "🔒", 
                title: "100% Free", 
                desc: "No credit card required. Free forever.",
                color: "from-emerald-500/20 to-cyan-500/20",
                borderColor: "border-emerald-500/30"
              },
              { 
                icon: "🌍", 
                title: "Join Community", 
                desc: "Connect with thousands of brain trainers worldwide",
                color: "from-purple-500/20 to-pink-500/20",
                borderColor: "border-purple-500/30"
              }
            ].map((card, idx) => (
              <div 
                key={idx}
                className={`p-6 bg-gradient-to-br ${card.color} backdrop-blur-sm border-2 ${card.borderColor} rounded-2xl text-center hover:scale-105 transition-all duration-300`}
              >
                <div className="text-5xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-gray-400 text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(5px);
          }
        }
      `}</style>
    </div>
  );
}
