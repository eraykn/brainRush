"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Tests() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Array<{left: number, top: number, duration: number, delay: number}>>([]);

  useEffect(() => {
    // Generate particles on client side only
    setParticles(
      Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 5 + Math.random() * 10,
        delay: Math.random() * 5
      }))
    );
    
    // Check if user has visited before
    const hasVisited = localStorage.getItem('brainrush_tests_visited');
    
    const tl = gsap.timeline();

    if (!hasVisited) {
      // First visit - play animations
      // Title animation
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: -100, scale: 0.5 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1.2, 
          ease: "power3.out" 
        }
      )
      .to(titleRef.current, {
        x: "random(-4, 4)",
        y: "random(-4, 4)",
        duration: 0.1,
        repeat: 4,
        yoyo: true
      })
      .fromTo(
        cardsRef.current?.children || [],
        { opacity: 0, y: 100, rotationX: -45 },
        { 
          opacity: 1, 
          y: 0,
          rotationX: 0,
          duration: 0.8, 
          stagger: 0.15,
          ease: "back.out(1.7)" 
        },
        "-=0.5"
      );

      // Mark as visited
      localStorage.setItem('brainrush_tests_visited', 'true');
    } else {
      // Already visited - show content immediately without animation
      gsap.set(titleRef.current, { opacity: 1, y: 0, scale: 1 });
      gsap.set(cardsRef.current?.children || [], { opacity: 1, y: 0, rotationX: 0 });
    }

    // Hover animations for cards (always active)
    const cards = cardsRef.current?.querySelectorAll('.test-card');
    cards?.forEach((card) => {
      const cardElement = card as HTMLElement;
      
      cardElement.addEventListener('mouseenter', () => {
        gsap.to(cardElement, {
          scale: 1.08,
          boxShadow: '0 0 60px rgba(6, 182, 212, 0.6)',
          duration: 0.3,
          ease: 'power2.out'
        });
        
        gsap.to(cardElement.querySelector('.card-glow'), {
          opacity: 1,
          scale: 1.1,
          duration: 0.3
        });
      });

      cardElement.addEventListener('mouseleave', () => {
        gsap.to(cardElement, {
          scale: 1,
          boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)',
          duration: 0.3,
          ease: 'power2.out'
        });
        
        gsap.to(cardElement.querySelector('.card-glow'), {
          opacity: 0,
          scale: 1,
          duration: 0.3
        });
      });
    });
  }, []);

  const testCategories = [
    {
      title: "Reaction Tests",
      description: "Measure your speed and reflexes",
      icon: "⚡",
      color: "from-cyan-500 to-blue-600",
      borderColor: "border-cyan-500/40",
      glowColor: "rgba(6, 182, 212, 0.4)",
      tests: [
        { name: "Reaction Time", desc: "Test your visual reflexes", link: "/tests/reactionTime" },
        { name: "Aim Trainer", desc: "Hit all targets quickly", link: "/tests/aimTrainer" }
      ]
    },
    {
      title: "Memory Tests",
      description: "Challenge your memory capacity",
      icon: "🧠",
      color: "from-purple-500 to-pink-600",
      borderColor: "border-purple-500/40",
      glowColor: "rgba(168, 85, 247, 0.4)",
      tests: [
        { name: "Sequence Memory", desc: "Remember button patterns", link: "/tests/sequenceMemory" },
        { name: "Number Memory", desc: "Remember longest numbers", link: "/tests/numberMemory" },
        { name: "Verbal Memory", desc: "Keep words in memory", link: "/tests/verbalMemory" },
        { name: "Visual Memory", desc: "Remember square boards", link: "/tests/visualMemory" }
      ]
    },
    {
      title: "Cognitive Tests",
      description: "Test your thinking abilities",
      icon: "🎯",
      color: "from-emerald-500 to-teal-600",
      borderColor: "border-emerald-500/40",
      glowColor: "rgba(16, 185, 129, 0.4)",
      tests: [
        { name: "Chimp Test", desc: "Beat the chimpanzee", link: "/tests/chimpTest" },
        { name: "Typing", desc: "Words per minute test", link: "/tests/typing" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <Navbar />
      
      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Floating particles effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-30"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `float ${particle.duration}s linear infinite`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>

      <main className="relative container mx-auto px-4 py-32 z-10">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="relative mb-20">
            <h1
              ref={titleRef}
              className="text-6xl md:text-7xl lg:text-8xl font-black text-center mb-6"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent blur-lg opacity-50">
                Choose Your Challenge
              </span>
              <span className="relative bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(6,182,212,0.8)]">
                Choose Your Challenge
              </span>
            </h1>
            
            <p className="text-center text-xl md:text-2xl text-gray-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              Zihinsel yeteneklerini keşfet ve geliştir
            </p>

            {/* Animated underline */}
            <div className="flex justify-center mt-6">
              <div className="w-64 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
            </div>
          </div>

          {/* Test Categories */}
          <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testCategories.map((category, index) => (
              <div
                key={index}
                className={`test-card group relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 ${category.borderColor} rounded-3xl p-8 cursor-pointer transition-all duration-300 overflow-hidden`}
                style={{ boxShadow: `0 0 30px ${category.glowColor}` }}
              >
                {/* Card glow effect */}
                <div 
                  className="card-glow absolute inset-0 opacity-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${category.glowColor}, transparent 70%)`
                  }}
                ></div>

                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyan-400 opacity-40 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyan-400 opacity-40 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-400 opacity-40 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyan-400 opacity-40 group-hover:opacity-80 transition-opacity"></div>

                {/* Floating background shape */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${category.color} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity`}></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className={`relative w-24 h-24 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"></div>
                      <span className="text-5xl drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                        {category.icon}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className={`text-3xl font-black mb-3 text-center bg-gradient-to-r ${category.color} bg-clip-text text-transparent drop-shadow-[0_0_20px_${category.glowColor}]`}>
                    {category.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-400 text-center mb-6 text-lg">
                    {category.description}
                  </p>

                  {/* Divider */}
                  <div className={`w-full h-0.5 bg-gradient-to-r ${category.color} opacity-30 mb-6`}></div>

                  {/* Tests list */}
                  <div className="space-y-3">
                    {category.tests.map((test, testIndex) => (
                      <Link
                        key={testIndex}
                        href={test.link}
                        className="group/test block bg-black/40 rounded-xl p-4 hover:bg-black/60 transition-all duration-300 border border-gray-700/30 hover:border-cyan-400/50 cursor-pointer"
                      >
                        <h3 className="text-white font-bold text-lg mb-1 group-hover/test:text-cyan-400 transition-colors">
                          {test.name}
                        </h3>
                        <p className="text-gray-500 text-sm group-hover/test:text-gray-400 transition-colors">
                          {test.desc}
                        </p>
                      </Link>
                    ))}
                  </div>

                  {/* Start button */}
                  <Link href={category.tests[0].link}>
                    <button className={`mt-6 w-full py-4 bg-gradient-to-r ${category.color} text-white font-bold text-lg rounded-xl hover:shadow-[0_0_30px_${category.glowColor}] transition-all duration-300 hover:scale-105 relative overflow-hidden group/btn cursor-pointer`}>
                      <span className="relative z-10">Testi Başlat</span>
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom decoration */}
          <div className="mt-24 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative flex gap-2">
                <div className="w-20 h-1 bg-cyan-400 rounded-full"></div>
                <div className="w-20 h-1 bg-purple-400 rounded-full"></div>
                <div className="w-20 h-1 bg-emerald-400 rounded-full"></div>
              </div>
            </div>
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
