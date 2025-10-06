"use client";

import { useState, useEffect } from "react";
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

type GameState = 'idle' | 'showing' | 'input' | 'correct' | 'wrong';

export default function NumberMemory() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentNumber, setCurrentNumber] = useState<string>('');
  const [userInput, setUserInput] = useState<string>('');
  const [level, setLevel] = useState<number>(1);
  const [scores, setScores] = useState<number[]>([]);
  const [currentScore, setCurrentScore] = useState<number>(0);

  const generateNumber = (digits: number): string => {
    let number = '';
    for (let i = 0; i < digits; i++) {
      number += Math.floor(Math.random() * 10).toString();
    }
    return number;
  };

  const startGame = () => {
    setLevel(1);
    setCurrentScore(0);
    showNumber(1);
  };

  const showNumber = (digits: number) => {
    const number = generateNumber(digits);
    setCurrentNumber(number);
    setUserInput('');
    setGameState('showing');

    // Show number for a duration based on difficulty
    const showDuration = Math.max(1000, digits * 1000); // 1 second per digit, minimum 1 second
    
    setTimeout(() => {
      setGameState('input');
    }, showDuration);
  };

  const handleSubmit = () => {
    if (userInput === currentNumber) {
      // Correct!
      setGameState('correct');
      const newLevel = level + 1;
      setLevel(newLevel);
      
      setTimeout(() => {
        showNumber(newLevel);
      }, 1500);
    } else {
      // Wrong!
      setGameState('wrong');
      setScores([...scores, level]);
      setCurrentScore(level);
    };
  };

  const resetGame = () => {
    setGameState('idle');
    setCurrentNumber('');
    setUserInput('');
    setLevel(1);
    setCurrentScore(0);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && userInput.length > 0) {
      handleSubmit();
    }
  };

  // Calculate statistics
  const averageScore = scores.length > 0 
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : 0;
  const bestScore = scores.length > 0 ? Math.max(...scores) : 0;

  // Chart data
  const chartData = {
    labels: scores.map((_, i) => `Deneme ${i + 1}`),
    datasets: [
      {
        label: 'Basamak Sayısı',
        data: scores,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(59, 130, 246)',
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
        titleColor: 'rgb(59, 130, 246)',
        bodyColor: '#fff',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: any) => `${context.parsed.y} basamak`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(59, 130, 246, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          stepSize: 1
        }
      },
      x: {
        grid: {
          color: 'rgba(59, 130, 246, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-8">
            {/* Number Icon */}
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm border-2 border-purple-400/50 rounded-2xl p-6 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                <div className="grid grid-cols-2 gap-3">
                  <div className="w-16 h-16 bg-purple-500/80 rounded-lg flex items-center justify-center text-3xl font-bold text-white border-2 border-purple-300">
                    1
                  </div>
                  <div className="w-16 h-16 bg-purple-500/80 rounded-lg flex items-center justify-center text-3xl font-bold text-white border-2 border-purple-300">
                    2
                  </div>
                  <div className="w-16 h-16 bg-purple-500/80 rounded-lg flex items-center justify-center text-3xl font-bold text-white border-2 border-purple-300">
                    3
                  </div>
                  <div className="w-16 h-16 bg-purple-500/30 rounded-lg flex items-center justify-center text-3xl font-bold text-white/50 border-2 border-purple-300/50">
                    ?
                  </div>
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              Number Memory
            </h1>
            
            {gameState === 'idle' && (
              <div className="space-y-4">
                <p className="text-xl text-gray-300">
                  The average person can remember 7 numbers at once. Can you do more?
                </p>
                
                <button
                  onClick={startGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Start
                </button>
              </div>
            )}

            {gameState === 'showing' && (
              <div className="space-y-6">
                <div className="text-2xl text-gray-400">
                  Seviye {level}
                </div>
                <div className="min-h-[120px] flex items-center justify-center">
                  <div className="text-7xl md:text-8xl font-bold text-purple-400 font-mono tracking-wider drop-shadow-[0_0_30px_rgba(168,85,247,0.8)] animate-pulse">
                    {currentNumber}
                  </div>
                </div>
                <div className="text-lg text-gray-400">
                  Numarayı ezberleyin...
                </div>
              </div>
            )}

            {gameState === 'input' && (
              <div className="space-y-6">
                <div className="text-2xl text-gray-400">
                  Seviye {level}
                </div>
                <div className="min-h-[120px] flex flex-col items-center justify-center gap-4">
                  <div className="text-xl text-gray-300">
                    Numarayı girin:
                  </div>
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value.replace(/[^0-9]/g, ''))}
                    onKeyPress={handleKeyPress}
                    autoFocus
                    className="text-5xl md:text-6xl font-bold text-purple-400 font-mono tracking-wider bg-gray-900/50 border-2 border-purple-500/50 rounded-xl px-6 py-4 text-center focus:outline-none focus:border-purple-400 focus:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all"
                    placeholder="?"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={userInput.length === 0}
                  className="mt-4 px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  Gönder
                </button>
              </div>
            )}

            {gameState === 'correct' && (
              <div className="space-y-4">
                <div className="text-4xl text-green-400 font-bold mb-4">
                  ✓ Doğru!
                </div>
                <div className="text-xl text-gray-300">
                  Bir sonraki seviyeye geçiliyor...
                </div>
              </div>
            )}

            {gameState === 'wrong' && (
              <div className="space-y-4">
                <div className="text-4xl text-red-400 font-bold mb-4">
                  ✗ Yanlış!
                </div>
                <div className="text-2xl text-white mb-2">
                  Skor: <span className="text-purple-400 font-mono">{currentScore}</span> basamak
                </div>
                <div className="text-gray-400">
                  Doğru sayı: <span className="text-purple-400 font-mono text-xl">{currentNumber}</span>
                </div>
                <button
                  onClick={resetGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Tekrar Dene
                </button>
              </div>
            )}
          </div>

          {/* Main Content Grid - Statistics & About */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Statistics */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-purple-400 mb-6">
                İstatistikler
              </h2>

              {scores.length > 0 ? (
                <>
                  {/* Chart */}
                  <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]">
                    <h3 className="text-xl font-bold text-white mb-4">Performans</h3>
                    <div className="h-64">
                      <Line data={chartData} options={chartOptions} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] text-center">
                  <p className="text-gray-400 text-lg">
                    Henüz veri yok. Testi tamamlayın ve istatistiklerinizi görün!
                  </p>
                </div>
              )}
            </div>

            {/* Right Side - About Test */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-purple-400 mb-6">
                Test Hakkında
              </h2>

              <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  Ortalama bir insan yalnızca 7 basamaklı sayıları güvenilir bir şekilde hatırlayabilir, ancak hafıza tekniklerini kullanarak çok daha iyisini yapmak mümkündür. Doğru odak ve disiplin ile hafızan, hayal ettiğinden çok daha güçlü olabilir.
                </p>

                {/* Score Cards */}
                {scores.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/10 border border-blue-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-blue-400 font-mono mb-1">
                        {averageScore}
                      </div>
                      <div className="text-gray-400 text-sm">Ortalama</div>
                    </div>

                    <div className="bg-gradient-to-br from-green-900/20 to-green-800/10 border border-green-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-green-400 font-mono mb-1">
                        {bestScore}
                      </div>
                      <div className="text-gray-400 text-sm">En İyi</div>
                    </div>
                  </div>
                )}

                {/* Tip Box */}
                <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30 rounded-lg p-4 mt-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <div>
                      <h4 className="text-purple-400 font-semibold mb-1">İpucu</h4>
                      <p className="text-gray-300 text-sm">
                        Sayıları gruplara ayırmayı deneyin (örneğin telefon numarası gibi). Görselleştirme ve hikaye oluşturma teknikleri de hafızanızı güçlendirebilir.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Memory Techniques Links */}
                <div className="mt-6 space-y-2">
                  <h4 className="text-cyan-400 font-semibold mb-3">Hafıza Teknikleri:</h4>
                  <a href="https://en.wikipedia.org/wiki/Mnemonic_major_system" className="block text-cyan-400 hover:text-cyan-300 transition-colors text-sm underline">
                    Mnemonic major system
                  </a>
                  <a href="https://en.wikipedia.org/wiki/Dominic_system" className="block text-cyan-400 hover:text-cyan-300 transition-colors text-sm underline">
                    Dominic system
                  </a>
                  <a href="https://en.wikipedia.org/wiki/Katapayadi_system" className="block text-cyan-400 hover:text-cyan-300 transition-colors text-sm underline">
                    Katapayadi system
                  </a>
                  <a href="https://en.wikipedia.org/wiki/Mnemonic" className="block text-cyan-400 hover:text-cyan-300 transition-colors text-sm underline">
                    Mnemonic devices
                  </a>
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
          className="p-4 bg-gray-800/50 backdrop-blur-sm border border-blue-500/20 rounded-lg hover:border-blue-400/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
        >
          <svg className="w-6 h-6 text-gray-400 hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
