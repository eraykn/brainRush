"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Navbar from "@/components/Navbar";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

type GameState = 'waiting' | 'ready' | 'click' | 'tooSoon' | 'result';

export default function ReactionTime() {
  const [gameState, setGameState] = useState<GameState>('waiting');
  const [reactionTime, setReactionTime] = useState<number>(0);
  const [attempts, setAttempts] = useState<number[]>([]);
  const boxRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const startGame = () => {
    if (gameState === 'waiting' || gameState === 'result' || gameState === 'tooSoon') {
      setGameState('ready');
      const randomDelay = Math.random() * 3000 + 2000; // 2-5 saniye arası
      
      timerRef.current = setTimeout(() => {
        setGameState('click');
        startTimeRef.current = Date.now();
      }, randomDelay);
    } else if (gameState === 'ready') {
      // Çok erken tıkladı
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setGameState('tooSoon');
    } else if (gameState === 'click') {
      // Reaksiyon süresini hesapla
      const time = Date.now() - startTimeRef.current;
      setReactionTime(time);
      setAttempts([...attempts, time]);
      setGameState('result');
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Box animasyonları
  useEffect(() => {
    if (boxRef.current) {
      if (gameState === 'click') {
        gsap.to(boxRef.current, {
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out'
        });
      } else {
        gsap.to(boxRef.current, {
          scale: 1,
          duration: 0.3
        });
      }
    }
  }, [gameState]);

  const getBoxColor = () => {
    switch (gameState) {
      case 'waiting':
      case 'result':
        return 'from-cyan-500 to-blue-600';
      case 'ready':
        return 'from-red-500 to-red-700';
      case 'click':
        return 'from-emerald-500 to-green-600';
      case 'tooSoon':
        return 'from-orange-500 to-yellow-600';
      default:
        return 'from-cyan-500 to-blue-600';
    }
  };

  const getBoxText = () => {
    switch (gameState) {
      case 'waiting':
        return 'Başlamak için tıklayın';
      case 'ready':
        return 'Bekleyin...';
      case 'click':
        return 'ŞİMDİ TIKLAYIN!';
      case 'tooSoon':
        return 'Çok erken! Tekrar deneyin.';
      case 'result':
        return `${reactionTime} ms`;
      default:
        return '';
    }
  };

  const averageTime = attempts.length > 0 
    ? Math.round(attempts.reduce((a, b) => a + b, 0) / attempts.length) 
    : 0;

  // Chart data
  const chartData = {
    labels: Array.from({ length: 50 }, (_, i) => `${100 + i * 10}`),
    datasets: [
      {
        label: 'Dağılım',
        data: [
          0, 2, 5, 12, 28, 45, 65, 88, 112, 138,
          165, 192, 218, 242, 260, 275, 285, 290, 288, 280,
          268, 252, 233, 212, 189, 165, 142, 120, 98, 78,
          62, 48, 36, 27, 20, 14, 10, 7, 5, 3,
          2, 1, 1, 0, 0, 0, 0, 0, 0, 0
        ],
        fill: true,
        backgroundColor: 'rgba(6, 182, 212, 0.2)',
        borderColor: 'rgba(6, 182, 212, 1)',
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#06b6d4',
        bodyColor: '#fff',
        borderColor: '#06b6d4',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        display: true,
        grid: {
          color: 'rgba(6, 182, 212, 0.1)',
        },
        ticks: {
          color: '#6b7280',
        },
      },
      x: {
        display: true,
        grid: {
          color: 'rgba(6, 182, 212, 0.1)',
        },
        ticks: {
          color: '#6b7280',
          maxRotation: 45,
          minRotation: 45,
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <Navbar />
      
      <main className="container mx-auto px-4 py-32">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-cyan-500/10 backdrop-blur-sm border-2 border-cyan-400/30 rounded-2xl">
                <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
                  </svg>
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.8)]">
              Reaction Time Test
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              When the red box turns green, click as fast as you can.
            </p>
          </div>

          {/* Game Box */}
          <div 
            ref={boxRef}
            onClick={startGame}
            className={`relative w-full max-w-4xl mx-auto mb-12 h-96 rounded-3xl bg-gradient-to-br ${getBoxColor()} cursor-pointer overflow-hidden group transition-all duration-300 border-4 border-cyan-500/30 hover:border-cyan-400/60`}
            style={{ 
              boxShadow: gameState === 'click' 
                ? '0 0 80px rgba(16, 185, 129, 0.8)' 
                : '0 0 40px rgba(6, 182, 212, 0.4)' 
            }}
          >
            {/* Animated background effect */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}></div>
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center">
              <h2 className="text-4xl md:text-6xl font-black text-white text-center px-8 drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                {getBoxText()}
              </h2>
              
              {gameState === 'result' && (
                <p className="text-2xl text-white/80 mt-4">
                  Tıklayarak tekrar deneyin
                </p>
              )}
            </div>

            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-white/50"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-white/50"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-white/50"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-white/50"></div>
          </div>

          {/* Results Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* Statistics */}
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                İstatistikler
              </h2>

              {attempts.length > 0 && (
                <div className="space-y-4 mb-8">
                  <div className="bg-black/40 rounded-xl p-4 border border-cyan-500/20">
                    <p className="text-gray-400 text-sm mb-1">Son Deneme</p>
                    <p className="text-3xl font-bold text-cyan-400">{reactionTime} ms</p>
                  </div>
                  
                  <div className="bg-black/40 rounded-xl p-4 border border-emerald-500/20">
                    <p className="text-gray-400 text-sm mb-1">Ortalama</p>
                    <p className="text-3xl font-bold text-emerald-400">{averageTime} ms</p>
                  </div>

                  <div className="bg-black/40 rounded-xl p-4 border border-purple-500/20">
                    <p className="text-gray-400 text-sm mb-1">En İyi</p>
                    <p className="text-3xl font-bold text-purple-400">{Math.min(...attempts)} ms</p>
                  </div>

                  <div className="bg-black/40 rounded-xl p-4 border border-blue-500/20">
                    <p className="text-gray-400 text-sm mb-1">Toplam Deneme</p>
                    <p className="text-3xl font-bold text-blue-400">{attempts.length}</p>
                  </div>
                </div>
              )}

              {/* Chart */}
              <div className="bg-black/40 rounded-xl p-6 border border-cyan-500/20">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Reaksiyon Süresi Dağılımı</h3>
                <div className="h-64">
                  <Line data={chartData} options={chartOptions} />
                </div>
                <p className="text-xs text-gray-500 mt-4 text-center">
                  Milisaniye (ms)
                </p>
              </div>
            </div>

            {/* About the Test */}
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Test Hakkında
              </h2>

              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p className="text-lg">
                  Bu, tepki sürenizi ölçmek için basit bir araçtır. Şu ana kadar toplanan 
                  <span className="text-cyan-400 font-bold"> verilere göre ortalama (medyan) reaksiyon süresi 273 milisaniyedir</span>.
                </p>

                <div className="bg-black/40 rounded-xl p-6 border-l-4 border-cyan-400">
                  <p>
                    Bu test, tepki sürenizi ölçmenin yanı sıra 
                    <span className="text-emerald-400 font-bold"> bilgisayarınızın ve monitörünüzün gecikmesinden de etkilenir</span>. 
                    Hızlı bir bilgisayar ve düşük gecikmeli / yüksek kare hızına sahip bir monitör kullanmak puanınızı artıracaktır.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/30">
                    <div className="text-3xl font-bold text-emerald-400 mb-1">273ms</div>
                    <div className="text-sm text-gray-400">Ortalama Süre</div>
                  </div>
                  
                  <div className="bg-cyan-500/10 rounded-xl p-4 border border-cyan-500/30">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">&lt;200ms</div>
                    <div className="text-sm text-gray-400">Mükemmel</div>
                  </div>
                </div>

                <div className="bg-purple-500/10 rounded-xl p-6 border border-purple-500/30 mt-6">
                  <h3 className="text-xl font-bold text-purple-400 mb-3">💡 İpucu</h3>
                  <p className="text-sm text-gray-400">
                    Daha iyi sonuçlar için kutuya odaklanın ve yeşil rengi gördüğünüz anda 
                    mümkün olduğunca hızlı tıklayın. Birkaç deneme yaparak ortalama sürenizi 
                    iyileştirebilirsiniz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
