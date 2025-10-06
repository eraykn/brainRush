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

type GameState = 'idle' | 'showing' | 'playing' | 'gameover';

interface NumberBox {
  number: number;
  x: number;
  y: number;
  revealed: boolean;
}

export default function ChimpTest() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [level, setLevel] = useState<number>(4); // Start with 4 numbers
  const [numberBoxes, setNumberBoxes] = useState<NumberBox[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number>(1);
  const [strikes, setStrikes] = useState<number>(0);
  const [scores, setScores] = useState<number[]>([]);

  const generateNumberBoxes = (count: number) => {
    const boxes: NumberBox[] = [];
    const usedPositions = new Set<string>();

    for (let i = 1; i <= count; i++) {
      let x, y, posKey;
      do {
        x = Math.random() * 70 + 10; // 10% to 80%
        y = Math.random() * 70 + 10; // 10% to 80%
        posKey = `${Math.floor(x / 10)}-${Math.floor(y / 10)}`;
      } while (usedPositions.has(posKey));

      usedPositions.add(posKey);
      boxes.push({
        number: i,
        x,
        y,
        revealed: false
      });
    }

    setNumberBoxes(boxes);
  };

  const startGame = () => {
    setGameState('showing');
    setLevel(4);
    setStrikes(0);
    setCurrentNumber(1);
    generateNumberBoxes(4);
  };

  const handleBoxClick = (number: number) => {
    if (gameState !== 'playing') return;

    if (number === currentNumber) {
      // Correct!
      setNumberBoxes(prev =>
        prev.map(box =>
          box.number === number ? { ...box, revealed: true } : box
        )
      );

      if (currentNumber === level) {
        // Level complete!
        const newLevel = level + 1;
        setLevel(newLevel);
        setCurrentNumber(1);
        setTimeout(() => {
          setGameState('showing');
          generateNumberBoxes(newLevel);
        }, 500);
      } else {
        setCurrentNumber(currentNumber + 1);
      }
    } else {
      // Wrong!
      const newStrikes = strikes + 1;
      setStrikes(newStrikes);

      if (newStrikes >= 3) {
        // Game over
        setGameState('gameover');
        setScores([...scores, level]);
      } else {
        // Continue to next level
        const newLevel = level + 1;
        setLevel(newLevel);
        setCurrentNumber(1);
        setTimeout(() => {
          setGameState('showing');
          generateNumberBoxes(newLevel);
        }, 1000);
      }
    }
  };

  const handleFirstClick = () => {
    if (gameState !== 'showing') return;
    
    // First, mark the clicked number (1) as revealed
    setNumberBoxes(prev =>
      prev.map(box =>
        box.number === 1 ? { ...box, revealed: true } : box
      )
    );
    
    // Then switch to playing mode and hide all other numbers
    setTimeout(() => {
      setGameState('playing');
      setCurrentNumber(2); // Next number to click is 2
    }, 100);
  };

  const resetGame = () => {
    setGameState('idle');
    setLevel(4);
    setStrikes(0);
    setCurrentNumber(1);
    setNumberBoxes([]);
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
        label: 'Rakam Sayısı',
        data: scores,
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(16, 185, 129)',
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
        titleColor: 'rgb(16, 185, 129)',
        bodyColor: '#fff',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context: any) => `${context.parsed.y} rakam`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(16, 185, 129, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          stepSize: 1
        }
      },
      x: {
        grid: {
          color: 'rgba(16, 185, 129, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-black">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-8">
            {/* Grid Icon */}
            <div className="flex justify-center mb-6">
              <div className="grid grid-cols-2 gap-2 p-4 bg-white/10 backdrop-blur-sm border-2 border-emerald-400/50 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                <div className="w-12 h-12 bg-white rounded-lg border-2 border-emerald-300 flex items-center justify-center text-2xl font-bold text-emerald-900">
                  1
                </div>
                <div className="w-12 h-12 bg-white rounded-lg border-2 border-emerald-300 flex items-center justify-center text-2xl font-bold text-emerald-900">
                  2
                </div>
                <div className="w-12 h-12 bg-white rounded-lg border-2 border-emerald-300 flex items-center justify-center text-2xl font-bold text-emerald-900">
                  3
                </div>
                <div className="w-12 h-12 bg-emerald-500/30 rounded-lg border-2 border-emerald-300/50"></div>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]">
              Are You Smarter Than a Chimpanzee?
            </h1>
            
            {gameState === 'idle' && (
              <div className="space-y-4">
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Click the squares in order according to their numbers.
                  <br />
                  The test will get progressively harder.
                </p>
                
                <button
                  onClick={startGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Start
                </button>
              </div>
            )}

            {(gameState === 'showing' || gameState === 'playing') && (
              <div className="space-y-6">
                {/* Strikes and Level */}
                <div className="flex justify-center gap-8 mb-4">
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">Hatalar</div>
                    <div className="flex gap-2">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-8 h-8 rounded-full ${
                            i < strikes
                              ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]'
                              : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">Rakam Sayısı</div>
                    <div className="text-3xl font-bold text-emerald-400 font-mono">{level}</div>
                  </div>
                </div>

                {gameState === 'showing' && (
                  <div className="text-lg text-gray-400">
                    Rakamları ezberleyin, sonra sırayla tıklayın
                  </div>
                )}
                {gameState === 'playing' && (
                  <div className="text-lg text-teal-400">
                    Sıradaki: {currentNumber}
                  </div>
                )}

                {/* Game Area */}
                <div className="relative w-full h-[500px] bg-gradient-to-br from-emerald-900/20 to-teal-900/20 border-2 border-emerald-500/30 rounded-2xl overflow-hidden">
                  {numberBoxes.map((box) => (
                    <button
                      key={box.number}
                      onClick={() => gameState === 'showing' ? handleFirstClick() : handleBoxClick(box.number)}
                      className={`absolute w-20 h-20 rounded-lg border-4 text-3xl font-bold transition-all duration-200 ${
                        box.revealed
                          ? 'bg-emerald-500/30 border-emerald-500/50 cursor-not-allowed'
                          : 'bg-white border-emerald-300 text-emerald-900 cursor-pointer hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]'
                      }`}
                      style={{
                        left: `${box.x}%`,
                        top: `${box.y}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                      disabled={box.revealed}
                    >
                      {(gameState === 'showing' || box.revealed) && box.number}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {gameState === 'gameover' && (
              <div className="space-y-4">
                <div className="text-4xl text-red-400 font-bold mb-4">
                  Test Bitti
                </div>
                <div className="text-2xl text-white mb-2">
                  Rakam Sayısı: <span className="text-emerald-400 font-mono">{level}</span>
                </div>
                <button
                  onClick={resetGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-105"
                >
                  Tekrar Dene
                </button>
              </div>
            )}
          </div>

          {/* Main Content Grid - Chimp Test Info & Statistics */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Statistics */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-emerald-400 mb-6">
                İstatistikler
              </h2>

              {scores.length > 0 ? (
                <>
                  {/* Chart */}
                  <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-emerald-500/30 rounded-2xl p-8 hover:border-emerald-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                    <h3 className="text-xl font-bold text-white mb-4">Performans</h3>
                    <div className="h-64">
                      <Line data={chartData} options={chartOptions} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-emerald-500/30 rounded-2xl p-8 hover:border-emerald-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)] text-center">
                  <p className="text-gray-400 text-lg">
                    Henüz veri yok. Testi tamamlayın ve istatistiklerinizi görün!
                  </p>
                </div>
              )}
            </div>

            {/* Right Side - Chimp Test Info */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-teal-400 mb-6">
                Test Hakkında
              </h2>

              <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-teal-500/30 rounded-2xl p-8 hover:border-teal-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(20,184,166,0.3)] space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  Bu, şempanzelerin bu görevde insanlardan sürekli olarak daha iyi performans gösterdiğini ortaya koyan bir çalışmayla ünlenen bir çalışma hafızası testidir.
                </p>
                
                <p className="text-gray-300 leading-relaxed">
                  Çalışmada şempanzeler insanlardan sürekli olarak daha iyi performans gösterdi ve bazı şempanzeler %90'ın üzerinde bir oranla 9 rakamı hatırlayabildi.
                </p>

                <p className="text-gray-300 leading-relaxed">
                  Bu test, 4 rakamdan başlayıp her turda bir rakam eklenerek her turda daha da zorlaşan bu konseptin bir çeşididir. Bir seviyeyi geçerseniz, sayı artar. Başarısız olursanız, bir hata alırsınız. Üç hata alırsanız test biter.
                </p>

                {/* Score Cards */}
                {scores.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 border border-purple-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-purple-400 font-mono mb-1">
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
                        Sayıların konumlarını görselleştirmeye çalışın. Bazı insanlar bir hikaye veya desen oluşturmayı tercih eder.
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
          className="p-4 bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]"
        >
          <svg className="w-6 h-6 text-gray-400 hover:text-purple-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
