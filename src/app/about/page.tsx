"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Navbar from "@/components/Navbar";

export default function About() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem('brainrush_about_visited');

    if (!hasVisited) {
      // First visit - play animations
      // Animated lines effect
      const createGlitchLines = () => {
        if (!linesRef.current) return;

        for (let i = 0; i < 5; i++) {
          const line = document.createElement("div");
          line.style.position = "absolute";
          line.style.left = "0";
          line.style.width = "100%";
          line.style.height = "1px";
          line.style.top = `${Math.random() * 100}%`;
          line.style.background = `linear-gradient(90deg, transparent, ${
            i % 2 === 0 ? "#06b6d4" : "#10b981"
          }, transparent)`;
          line.style.opacity = "0";
          
          linesRef.current.appendChild(line);

          gsap.to(line, {
            opacity: 0.6,
            duration: 0.3,
            delay: i * 0.15,
            yoyo: true,
            repeat: 1,
            onComplete: () => line.remove()
          });
        }
      };

      const tl = gsap.timeline();

      // Title animation with glitch effect
      tl.add(createGlitchLines)
        .fromTo(
          titleRef.current,
          { opacity: 0, y: -50, rotationX: -90 },
          { 
            opacity: 1, 
            y: 0, 
            rotationX: 0,
            duration: 1.2, 
            ease: "power3.out" 
          }
        )
        .to(titleRef.current, {
          x: "random(-3, 3)",
          y: "random(-3, 3)",
          duration: 0.1,
          repeat: 3,
          yoyo: true,
          ease: "power1.inOut"
        })
        .fromTo(
          contentRef.current?.children || [],
          { opacity: 0, x: -100, rotationY: 45 },
          { 
            opacity: 1, 
            x: 0,
            rotationY: 0,
            duration: 0.8, 
            stagger: 0.2,
            ease: "power2.out" 
          },
          "-=0.5"
        );

      // Mark as visited
      localStorage.setItem('brainrush_about_visited', 'true');
    } else {
      // Already visited - show content immediately without animation
      gsap.set(titleRef.current, { opacity: 1, y: 0, rotationX: 0 });
      gsap.set(contentRef.current?.children || [], { opacity: 1, x: 0, rotationY: 0 });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <Navbar />
      
      {/* Animated background lines */}
      <div ref={linesRef} className="fixed inset-0 pointer-events-none z-0"></div>

      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none z-0">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <main className="relative container mx-auto px-4 py-32 z-10">
        <div className="max-w-5xl mx-auto">
          {/* Title with cyberpunk effect */}
          <div className="relative mb-16">
            <h1
              ref={titleRef}
              className="text-6xl md:text-7xl lg:text-8xl font-black text-center mb-4 relative"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent blur-md opacity-50">
                Neden BrainRush?
              </span>
              <span className="relative bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.8)]">
                Neden BrainRush?
              </span>
            </h1>
            
            {/* Glitch effect lines */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-50 animate-pulse"></div>
          </div>

          {/* Content with cyberpunk cards */}
          <div ref={contentRef} className="space-y-8">
            {/* Card 1 */}
            <div className="group relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl border-2 border-cyan-500/30 rounded-2xl p-8 overflow-hidden hover:border-cyan-400/60 transition-all duration-500 hover:shadow-[0_0_50px_rgba(6,182,212,0.4)] hover:scale-[1.02]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-tr-full blur-2xl"></div>
              
              <p className="text-xl md:text-2xl text-gray-100 leading-relaxed relative z-10">
                <span className="text-cyan-400 font-bold text-3xl">"</span>
                Bu proje sadece bir oyun değil. Reflekslerin, dikkatin ve karar hızınla gerçek bir savaşa gireceksin. 
                <span className="text-emerald-400 font-bold"> Ortalama olmak istemeyenler için tasarlandı.</span>
                <span className="text-cyan-400 font-bold text-3xl">"</span>
              </p>
              
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-4 h-4 border-l-2 border-t-2 border-cyan-400 opacity-50"></div>
              <div className="absolute top-4 right-4 w-4 h-4 border-r-2 border-t-2 border-cyan-400 opacity-50"></div>
              <div className="absolute bottom-4 left-4 w-4 h-4 border-l-2 border-b-2 border-emerald-400 opacity-50"></div>
              <div className="absolute bottom-4 right-4 w-4 h-4 border-r-2 border-b-2 border-emerald-400 opacity-50"></div>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl border-2 border-emerald-500/30 rounded-2xl p-8 overflow-hidden hover:border-emerald-400/60 transition-all duration-500 hover:shadow-[0_0_50px_rgba(16,185,129,0.4)] hover:scale-[1.02]">
              <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-br-full blur-2xl"></div>
              
              <p className="text-xl md:text-2xl text-gray-100 leading-relaxed relative z-10">
                BrainRush seni <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-1 rounded">sıradan testlerin ötesine</span> taşıyor. 
                Burada sadece butonlara basmıyorsun — 
                <span className="text-cyan-400 font-bold"> beynini en yüksek hızda çalıştırıyor, reflekslerini keskinleştiriyor ve odak gücünü sınırlarının ötesine itiyorsun.</span>
              </p>
              
              {/* Animated corner brackets */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-emerald-400 opacity-70 group-hover:w-8 group-hover:h-8 transition-all duration-300"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-emerald-400 opacity-70 group-hover:w-8 group-hover:h-8 transition-all duration-300"></div>
            </div>

            {/* Card 3 */}
            <div className="group relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-8 overflow-hidden hover:border-purple-400/60 transition-all duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.4)] hover:scale-[1.02]">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-purple-500/20 to-transparent rounded-bl-full blur-3xl"></div>
              
              <p className="text-xl md:text-2xl text-gray-100 leading-relaxed relative z-10 mb-4">
                Her test, zihinsel dayanıklılığını ölçmek için özel olarak tasarlandı. 
              </p>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed relative z-10">
                <span className="text-red-400 font-bold">Kaybettiğin her salise</span>, senin hızını gösterir; 
                <span className="text-emerald-400 font-bold"> kazandığın her puan</span>, zihninin gücünü kanıtlar.
              </p>
              
              {/* Glitch line effect */}
              <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-30 group-hover:opacity-60 transition-opacity"></div>
            </div>

            {/* Card 4 - Final Challenge */}
            <div className="group relative bg-gradient-to-br from-black/90 to-gray-900/90 backdrop-blur-xl border-4 border-cyan-500/50 rounded-2xl p-12 overflow-hidden hover:border-cyan-400 transition-all duration-500 hover:shadow-[0_0_80px_rgba(6,182,212,0.6)] hover:scale-[1.03]">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-emerald-500/5"></div>
              
              {/* Pulsing glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-transparent to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              
              <div className="relative z-10 text-center space-y-6">
                <p className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 drop-shadow-[0_0_20px_rgba(6,182,212,0.8)]">
                  Bu bir meydan okuma.
                </p>
                
                <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
                
                <p className="text-2xl md:text-3xl text-gray-100 font-bold leading-relaxed">
                  Kazananlar, sadece hızlı olanlar değil, 
                  <span className="block mt-3 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]">
                    aynı zamanda asla pes etmeyenlerdir.
                  </span>
                </p>
              </div>
              
              {/* Animated corner elements */}
              <div className="absolute top-0 left-0 w-16 h-16 border-l-4 border-t-4 border-cyan-400 opacity-60 group-hover:w-20 group-hover:h-20 transition-all duration-500"></div>
              <div className="absolute top-0 right-0 w-16 h-16 border-r-4 border-t-4 border-cyan-400 opacity-60 group-hover:w-20 group-hover:h-20 transition-all duration-500"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 border-l-4 border-b-4 border-emerald-400 opacity-60 group-hover:w-20 group-hover:h-20 transition-all duration-500"></div>
              <div className="absolute bottom-0 right-0 w-16 h-16 border-r-4 border-b-4 border-emerald-400 opacity-60 group-hover:w-20 group-hover:h-20 transition-all duration-500"></div>
            </div>
          </div>

          {/* Bottom decoration */}
          <div className="mt-20 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 blur-xl opacity-50 animate-pulse"></div>
              <div className="relative w-64 h-1 bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
