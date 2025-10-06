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

type GameState = 'idle' | 'showing' | 'playing' | 'gameover';

export default function SequenceMemory() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [level, setLevel] = useState<number>(1);
  const [isFlashing, setIsFlashing] = useState<number | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [currentScore, setCurrentScore] = useState<number>(0);

  // 9 buttons (3x3 grid)
  const buttons = Array.from({ length: 9 }, (_, i) => i);

  const startGame = () => {
    setGameState('showing');
    setSequence([]);
    setPlayerSequence([]);
    setLevel(1);
    setCurrentScore(0);
    addToSequence([]);
  };

  const addToSequence = (currentSeq: number[]) => {
    const randomButton = Math.floor(Math.random() * 9);
    const newSequence = [...currentSeq, randomButton];
    setSequence(newSequence);
    showSequence(newSequence);
  };

  const showSequence = async (seq: number[]) => {
    setGameState('showing');
    
    for (let i = 0; i < seq.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 400));
      setIsFlashing(seq[i]);
      await new Promise(resolve => setTimeout(resolve, 600));
      setIsFlashing(null);
    }
    
    setGameState('playing');
  };

  const handleButtonClick = (buttonIndex: number) => {
    if (gameState !== 'playing') return;

    const newPlayerSequence = [...playerSequence, buttonIndex];
    setPlayerSequence(newPlayerSequence);

    // Flash the clicked button
    setIsFlashing(buttonIndex);
    setTimeout(() => setIsFlashing(null), 300);

    // Check if the click is correct
    if (buttonIndex !== sequence[newPlayerSequence.length - 1]) {
      // Wrong! Game over
      setGameState('gameover');
      setScores([...scores, level]);
      setCurrentScore(level);
      return;
    }

    // Check if sequence is complete
    if (newPlayerSequence.length === sequence.length) {
      // Level complete! Move to next level
      setLevel(level + 1);
      setPlayerSequence([]);
      setTimeout(() => {
        addToSequence(sequence);
      }, 1000);
    }
  };

  const resetGame = () => {
    setGameState('idle');
    setSequence([]);
    setPlayerSequence([]);
    setLevel(1);
    setCurrentScore(0);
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
        label: 'Seviye',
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
          label: (context: any) => `Seviye ${context.parsed.y}`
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
            {/* Grid Icon */}
            <div className="flex justify-center mb-6">
              <div className="grid grid-cols-2 gap-2 p-4 bg-purple-500/10 backdrop-blur-sm border-2 border-purple-400/30 rounded-2xl">
                <div className="w-12 h-12 bg-purple-500/80 rounded-lg border-2 border-purple-300"></div>
                <div className="w-12 h-12 bg-purple-500/80 rounded-lg border-2 border-purple-300"></div>
                <div className="w-12 h-12 bg-purple-500/80 rounded-lg border-2 border-purple-300"></div>
                <div className="w-12 h-12 bg-purple-500/30 rounded-lg border-2 border-purple-300/50"></div>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              Sequence Memory Test
            </h1>
            
            {gameState === 'idle' && (
              <div className="space-y-4">
                <p className="text-xl text-gray-300">
                  Memorize the pattern.
                </p>
                
                <button
                  onClick={startGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Start
                </button>
              </div>
            )}

            {(gameState === 'showing' || gameState === 'playing') && (
              <div className="space-y-2">
                <div className="text-3xl text-purple-400 font-bold">
                  Seviye {level}
                </div>
                {gameState === 'showing' && (
                  <div className="text-lg text-gray-400">
                    Deseni izleyin...
                  </div>
                )}
                {gameState === 'playing' && (
                  <div className="text-lg text-pink-400">
                    Şimdi tekrarlayın!
                  </div>
                )}
              </div>
            )}

            {gameState === 'gameover' && (
              <div className="space-y-4">
                <div className="text-3xl text-red-400 font-bold mb-4">
                  ✗ Yanlış!
                </div>
                <div className="text-2xl text-white">
                  Seviye: <span className="text-purple-400 font-mono">{currentScore}</span>
                </div>
                <button
                  onClick={resetGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105"
                >
                  Tekrar Dene
                </button>
              </div>
            )}
          </div>

          {/* Game Area - 3x3 Grid */}
          {gameState !== 'idle' && (
            <div className="flex justify-center mb-12">
              <div className="grid grid-cols-3 gap-4 p-8 bg-gradient-to-br from-gray-900/50 to-black/50 rounded-2xl border-2 border-purple-500/30">
                {buttons.map((buttonIndex) => (
                  <button
                    key={buttonIndex}
                    onClick={() => handleButtonClick(buttonIndex)}
                    disabled={gameState !== 'playing'}
                    aria-label={`Button ${buttonIndex + 1}`}
                    className={`w-24 h-24 md:w-32 md:h-32 rounded-xl border-4 transition-all duration-200 ${
                      isFlashing === buttonIndex
                        ? 'bg-purple-400 border-purple-200 shadow-[0_0_40px_rgba(168,85,247,0.8)] scale-95'
                        : 'bg-gray-800/80 border-purple-900/50 hover:border-purple-500/50'
                    } ${
                      gameState === 'playing' 
                        ? 'cursor-pointer hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]' 
                        : 'cursor-not-allowed opacity-60'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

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
                    <h3 className="text-xl font-bold text-white mb-4">Seviye İlerlemesi</h3>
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
                  Yanan düğmelerin sırasını ezberleyin ve ardından sırayla basın. Deseni her bitirdiğinizde desen uzar. Bir hata yaparsanız test biter.
                </p>

                {/* Score Cards */}
                {scores.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 border border-purple-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-purple-400 font-mono mb-1">
                        {averageScore}
                      </div>
                      <div className="text-gray-400 text-sm">Ortalama Seviye</div>
                    </div>

                    <div className="bg-gradient-to-br from-pink-900/20 to-pink-800/10 border border-pink-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-pink-400 font-mono mb-1">
                        {bestScore}
                      </div>
                      <div className="text-gray-400 text-sm">En İyi Seviye</div>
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
                        Deseni görselleştirmeye çalışın. Bazı insanlar düğmeleri gruplar halinde hatırlamayı, diğerleri ise bir hikaye oluşturmayı tercih eder.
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
