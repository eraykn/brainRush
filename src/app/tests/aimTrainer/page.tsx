"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

type GameState = 'idle' | 'playing' | 'finished';

export default function AimTrainer() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [targets, setTargets] = useState<number>(30);
  const [targetsHit, setTargetsHit] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [totalTime, setTotalTime] = useState<number>(0);
  const [attempts, setAttempts] = useState<number[]>([]);
  const [targetPosition, setTargetPosition] = useState({ x: 50, y: 50 });
  const gameAreaRef = useRef<HTMLDivElement>(null);

  // Generate random position for target
  const generateRandomPosition = () => {
    // Margin from edges (percentage)
    const margin = 10;
    const x = margin + Math.random() * (100 - 2 * margin);
    const y = margin + Math.random() * (100 - 2 * margin);
    setTargetPosition({ x, y });
  };

  const startGame = () => {
    setGameState('playing');
    setTargetsHit(0);
    setStartTime(Date.now());
    generateRandomPosition();
  };

  const handleTargetClick = () => {
    if (gameState !== 'playing') return;

    const newTargetsHit = targetsHit + 1;
    setTargetsHit(newTargetsHit);

    if (newTargetsHit >= targets) {
      // Game finished
      const endTime = Date.now();
      const timeTaken = endTime - startTime; // in milliseconds
      const averageTimePerTarget = timeTaken / targets; // average ms per target
      setTotalTime(timeTaken);
      setAttempts([...attempts, averageTimePerTarget]);
      setGameState('finished');
    } else {
      // Move target to new position
      generateRandomPosition();
    }
  };

  const resetGame = () => {
    setGameState('idle');
    setTargetsHit(0);
    setTotalTime(0);
  };

  // Calculate statistics
  const averageTime = attempts.length > 0 
    ? attempts.reduce((a, b) => a + b, 0) / attempts.length 
    : 0;
  const bestTime = attempts.length > 0 ? Math.min(...attempts) : 0;

  // Chart data
  const chartData = {
    labels: attempts.map((_, i) => `Deneme ${i + 1}`),
    datasets: [
      {
        label: 'Milisaniye (ms)',
        data: attempts,
        borderColor: 'rgb(6, 182, 212)',
        backgroundColor: 'rgba(6, 182, 212, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(6, 182, 212)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'rgb(6, 182, 212)',
        bodyColor: '#fff',
        borderColor: 'rgb(6, 182, 212)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: any) => `${context.parsed.y.toFixed(0)}ms`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(6, 182, 212, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          callback: (value: any) => `${value}ms`
        }
      },
      x: {
        grid: {
          color: 'rgba(6, 182, 212, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Title Section - Similar to image */}
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              Aim Trainer
            </h1>
            
            {gameState === 'idle' && (
              <div className="space-y-4">
                {/* Target Icon */}
                <div className="flex justify-center">
                  <div className="relative w-32 h-32">
                    <svg 
                      className="w-full h-full text-cyan-400 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]" 
                      viewBox="0 0 100 100"
                    >
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="50" cy="50" r="8" fill="currentColor" />
                      <line x1="50" y1="0" x2="50" y2="20" stroke="currentColor" strokeWidth="2" />
                      <line x1="50" y1="80" x2="50" y2="100" stroke="currentColor" strokeWidth="2" />
                      <line x1="0" y1="50" x2="20" y2="50" stroke="currentColor" strokeWidth="2" />
                      <line x1="80" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </div>

                <p className="text-xl text-gray-300 mb-2">
                  Hit {targets} targets as quickly as you can.
                </p>
                <p className="text-lg text-gray-400">
                  Click the target above to begin.
                </p>
                
                <button
                  onClick={startGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Start
                </button>
              </div>
            )}

            {gameState === 'playing' && (
              <div className="text-2xl text-cyan-400 font-mono">
                Targets Hit: {targetsHit} / {targets}
              </div>
            )}

            {gameState === 'finished' && (
              <div className="space-y-4">
                <div className="text-3xl text-green-400 font-bold mb-4">
                  ✓ Tamamlandı!
                </div>
                <div className="space-y-2">
                  <div className="text-lg text-gray-300">
                    Toplam Süre: <span className="text-cyan-400 font-mono text-xl">{(totalTime / 1000).toFixed(2)}s</span>
                  </div>
                  <div className="text-lg text-gray-300">
                    Hedef Başına Ortalama: <span className="text-cyan-400 font-mono text-xl">{(totalTime / targets).toFixed(0)}ms</span>
                  </div>
                </div>
                <button
                  onClick={resetGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Tekrar Dene
                </button>
              </div>
            )}
          </div>

          {/* Game Area */}
          {gameState === 'playing' && (
            <div 
              ref={gameAreaRef}
              className="relative w-full h-96 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-2 border-cyan-500/30 rounded-2xl mb-8 overflow-hidden"
              style={{
                boxShadow: '0 0 40px rgba(6, 182, 212, 0.2)',
              }}
            >
              {/* Target */}
              <div
                onClick={handleTargetClick}
                className="absolute cursor-crosshair transition-all duration-100"
                style={{
                  left: `${targetPosition.x}%`,
                  top: `${targetPosition.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="relative w-16 h-16 hover:scale-110 transition-transform">
                  <div className="absolute inset-0 bg-cyan-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <svg 
                    className="relative w-full h-full text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]" 
                    viewBox="0 0 100 100"
                  >
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
                    <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
                    <circle cx="50" cy="50" r="15" fill="currentColor" />
                    <line x1="50" y1="0" x2="50" y2="25" stroke="currentColor" strokeWidth="3" />
                    <line x1="50" y1="75" x2="50" y2="100" stroke="currentColor" strokeWidth="3" />
                    <line x1="0" y1="50" x2="25" y2="50" stroke="currentColor" strokeWidth="3" />
                    <line x1="75" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="3" />
                  </svg>
                </div>
              </div>
            </div>
          )}

          {/* Main Content Grid - Statistics & About */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Statistics */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">
                İstatistikler
              </h2>

              {attempts.length > 0 ? (
                <>
                  {/* Chart */}
                  <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]">
                    <h3 className="text-xl font-bold text-white mb-4">Reaksiyon Süresi Dağılımı</h3>
                    <div className="h-64">
                      <Line data={chartData} options={chartOptions} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)] text-center">
                  <p className="text-gray-400 text-lg">
                    Henüz veri yok. Testi tamamlayın ve istatistiklerinizi görün!
                  </p>
                </div>
              )}
            </div>

            {/* Right Side - About Test */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">
                Test Hakkında
              </h2>

              <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-blue-500/30 rounded-2xl p-8 hover:border-blue-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  Hedeflere olabildiğince hızlı ve doğru bir şekilde tıklayın. Bu, <span className="text-cyan-400 font-semibold">reflekslerinizi ve el-göz koordinasyonunuzu</span> test eder. 30 hedefe tıkladığınızda, puanınız ve hedef başına ortalama süreniz görüntülenecektir.
                </p>

                <div className="border-l-4 border-blue-500/50 pl-4 py-2 bg-blue-500/10 rounded">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Bu test, tepki sürenizi ölçmenin yanı sıra <span className="text-blue-400 font-semibold">bilgisayarınızın ve monitörünüzün gecikmesinden de etkilenir.</span> Hızlı bir bilgisayar ve düşük gecikmeli / yüksek kare hızına sahip bir monitör kullanmak puanınızı artıracaktır.
                  </p>
                </div>

                {/* Score Cards */}
                {attempts.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-gradient-to-br from-cyan-900/20 to-cyan-800/10 border border-cyan-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-cyan-400 font-mono mb-1">
                        {averageTime.toFixed(0)}ms
                      </div>
                      <div className="text-gray-400 text-sm">Ortalama Süre</div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/10 border border-blue-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-blue-400 font-mono mb-1">
                        &lt;{bestTime.toFixed(0)}ms
                      </div>
                      <div className="text-gray-400 text-sm">Mükemmel</div>
                    </div>
                  </div>
                )}

                {/* Tip Box */}
                <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-blue-500/30 rounded-lg p-4 mt-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <div>
                      <h4 className="text-blue-400 font-semibold mb-1">İpucu</h4>
                      <p className="text-gray-300 text-sm">
                        Daha iyi sonuçlar için kutuya odaklanın ve yeşil rengi gördüğünüz anda mümkün olduğunca hızlı tıklayın. Birkaç deneme yaparak ortalama sürenizi iyileştirebilirsiniz.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sound Icon (bottom left) */}
      <div className="fixed bottom-8 left-8">
        <button 
          aria-label="Toggle sound"
          className="p-4 bg-gray-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-lg hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
        >
          <svg className="w-6 h-6 text-gray-400 hover:text-cyan-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
