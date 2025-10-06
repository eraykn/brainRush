"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const [bootComplete, setBootComplete] = useState(false);
  const [hasVisited, setHasVisited] = useState(true); // Default true, will check localStorage
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const finalTextRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linesContainerRef = useRef<HTMLDivElement>(null);

  // Check if user has visited before
  useEffect(() => {
    const visited = localStorage.getItem('brainrush_visited');
    if (!visited) {
      setHasVisited(false);
      setBootComplete(false);
    } else {
      setHasVisited(true);
      setBootComplete(true);
    }
  }, []);

  const createNeuralLines = () => {
    if (!linesContainerRef.current) return;

    for (let i = 0; i < 10; i++) {
      const line = document.createElement("div");
      line.style.top = `${Math.random() * 100}%`;
      line.style.height = "2px";
      line.style.width = "100%";
      line.style.position = "absolute";
      line.style.left = "-100%";
      line.style.background = `linear-gradient(90deg, transparent, #00ff88, transparent)`;
      line.style.boxShadow = "0 0 10px #00ff88";
      
      linesContainerRef.current.appendChild(line);

      gsap.to(line, {
        left: "100%",
        duration: gsap.utils.random(0.5, 1.5),
        delay: i * 0.1,
        ease: "power2.inOut",
        onComplete: () => line.remove()
      });
    }
  };

  useEffect(() => {
    // Only run animation if user hasn't visited before
    if (!hasVisited && !bootComplete) {
      const tl = gsap.timeline();

      tl.fromTo(text1Ref.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.inOut" })
        .to(text1Ref.current, { x: "random(-2, 2)", y: "random(-2, 2)", repeat: 5, duration: 0.1, yoyo: true })
        .to(text1Ref.current, { opacity: 0, duration: 0.3, delay: 1.2 })
        .fromTo(text2Ref.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.inOut" })
        .to(text2Ref.current, { x: "random(-2, 2)", y: "random(-2, 2)", repeat: 3, duration: 0.1, yoyo: true })
        .add(createNeuralLines)
        .to(text2Ref.current, { opacity: 0, duration: 0.4, delay: 1.5 })
        .fromTo(finalTextRef.current, { opacity: 0, scale: 0.8, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" })
        .fromTo(buttonRef.current, { opacity: 0, scale: 0.5, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.3");
    }
  }, [hasVisited, bootComplete]);

  const handleEnter = () => {
    // Mark as visited in localStorage
    localStorage.setItem('brainrush_visited', 'true');
    
    gsap.to(overlayRef.current, {
      opacity: 0,
      scale: 1.2,
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: () => {
        setBootComplete(true);
        setHasVisited(true);
        // Overlay'i DOM'dan kaldır
        if (overlayRef.current) {
          overlayRef.current.style.display = 'none';
        }
      }
    });
  };

  return (
    <>
      {/* Ana içerik - her zaman render ediliyor ama overlay arkasında */}
      <div className="w-full min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
        <Navbar />
        
        {/* Hero Section */}
        <div className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* Lightning Icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-8 rounded-2xl">
                  <svg 
                    className="w-16 h-16 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.9)]" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">
              BrainRush
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-300 mb-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              Not just games. A battleground for your mind.
            </p>

            {/* Get Started Button */}
            <Link href="/tests">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(251,191,36,0.6)] cursor-pointer">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </Link>
          </div>
        </div>

        {/* Games Grid */}
        <div className="max-w-7xl mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Reaction Time */}
            <Link href="/tests/reactionTime">
              <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 cursor-pointer">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl">
                    <svg className="w-12 h-12 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                    Reaction Time
                  </h3>
                  <p className="text-gray-400 text-sm">Test your visual reflexes.</p>
                </div>
              </div>
            </Link>

            {/* Sequence Memory */}
            <Link href="/tests/sequenceMemory">
              <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 cursor-pointer">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl">
                    <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                    Sequence Memory
                  </h3>
                  <p className="text-gray-400 text-sm">Remember an increasingly long pattern of button presses.</p>
                </div>
              </div>
            </Link>

            {/* Aim Trainer */}
            <Link href="/tests/aimTrainer">
              <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 cursor-pointer">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl">
                    <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <circle cx="12" cy="12" r="2" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                    Aim Trainer
                  </h3>
                  <p className="text-gray-400 text-sm">How quickly can you hit all the targets?</p>
                </div>
              </div>
            </Link>

            {/* Number Memory */}
            <Link href="/tests/numberMemory">
              <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 cursor-pointer">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl">
                    <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <text x="6" y="18" fontSize="16" fontWeight="bold">123</text>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                    Number Memory
                  </h3>
                  <p className="text-gray-400 text-sm">Remember the longest number you can.</p>
                </div>
              </div>
            </Link>

            {/* Verbal Memory */}
            <Link href="/tests/verbalMemory">
              <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 cursor-pointer">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl">
                    <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <text x="4" y="18" fontSize="18" fontWeight="bold">A</text>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                    Verbal Memory
                  </h3>
                  <p className="text-gray-400 text-sm">Keep as many words in short term memory as possible.</p>
                </div>
              </div>
            </Link>

            {/* Chimp Test */}
            <Link href="/tests/chimpTest">
              <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 cursor-pointer">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl">
                    <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                    Chimp Test
                  </h3> 
                  <p className="text-gray-400 text-sm">Are you smarter than a chimpanzee?</p>
                </div>
              </div>
            </Link>

            {/* Visual Memory */}
            <Link href="/tests/visualMemory">
              <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 cursor-pointer">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl">
                    <svg className="w-12 h-12 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 5h3v3h-3v-3z"/>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                    Visual Memory
                  </h3>
                  <p className="text-gray-400 text-sm">Remember an increasingly large board of squares.</p>
                </div>
              </div>
            </Link>

            {/* Typing */}
            <div className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 cursor-pointer">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl">
                  <svg className="w-12 h-12 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M6 10h2M10 10h2M14 10h2M6 14h8"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  Typing
                </h3>
                <p className="text-gray-400 text-sm">How many words per minute can you type?</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Footer */}
        <footer className="border-t border-gray-800 py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">
                © {new Date().getFullYear()} BrainRush. All rights reserved.
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">Created by</span>
                <a 
                  href="https://github.com/eraykn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors text-sm flex items-center gap-2 group"
                >
                  <span>Eray Kan</span>
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Overlay - sadece ilk ziyarette gösterilir */}
      {!hasVisited && (
        <div 
          ref={overlayRef} 
          className="fixed inset-0 bg-black flex flex-col items-center justify-center overflow-hidden z-50"
          style={{ display: bootComplete ? 'none' : 'flex' }}
        >
        <div ref={linesContainerRef} className="absolute inset-0 pointer-events-none" />

      <div
        ref={text1Ref}
        className="absolute text-emerald-400 text-2xl md:text-3xl font-mono opacity-0 tracking-wider"
        style={{ textShadow: "0 0 20px rgba(16, 185, 129, 0.8)" }}
      >
        brainRush System Initializing...
      </div>

      <div
        ref={text2Ref}
        className="absolute text-cyan-400 text-2xl md:text-3xl font-mono opacity-0 tracking-wider"
        style={{ textShadow: "0 0 20px rgba(34, 211, 238, 0.8)" }}
      >
        Calibrating Neural Pathways...
      </div>

      <div className="flex flex-col items-center gap-8">
        <h1
          ref={finalTextRef}
          className="text-white text-4xl md:text-6xl font-bold text-center opacity-0 px-4"
          style={{ textShadow: "0 0 30px rgba(255, 255, 255, 0.5)" }}
        >
          Are You Ready to Test Your Mind?
        </h1>

        <button
          ref={buttonRef}
          onClick={handleEnter}
          className="opacity-0 px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold text-xl md:text-2xl rounded-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.8)] transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          ENTER THE RUSH
        </button>
      </div>
      </div>
      )}
    </>
  );
}