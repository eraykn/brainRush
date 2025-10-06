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

interface Tile {
  id: number;
  isTarget: boolean;
  isRevealed: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
}

export default function VisualMemory() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [level, setLevel] = useState<number>(1);
  const [gridSize, setGridSize] = useState<number>(3); // Start with 3x3
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [targetCount, setTargetCount] = useState<number>(3);
  const [lives, setLives] = useState<number>(3);
  const [mistakes, setMistakes] = useState<number>(0);
  const [scores, setScores] = useState<number[]>([]);

  const initializeGrid = (size: number, targets: number) => {
    const totalTiles = size * size;
    const newTiles: Tile[] = [];
    
    // Create all tiles
    for (let i = 0; i < totalTiles; i++) {
      newTiles.push({
        id: i,
        isTarget: false,
        isRevealed: false,
      });
    }

    // Randomly select target tiles
    const targetIndices = new Set<number>();
    while (targetIndices.size < targets) {
      const randomIndex = Math.floor(Math.random() * totalTiles);
      targetIndices.add(randomIndex);
    }

    targetIndices.forEach(index => {
      newTiles[index].isTarget = true;
      newTiles[index].isRevealed = true;
    });

    setTiles(newTiles);
  };

  const startGame = () => {
    setGameState('showing');
    setLevel(1);
    setLives(3);
    setMistakes(0);
    setGridSize(3);
    setTargetCount(3);
    initializeGrid(3, 3);

    // Hide tiles after 2 seconds
    setTimeout(() => {
      setTiles(prev => prev.map(tile => ({ ...tile, isRevealed: false })));
      setGameState('playing');
    }, 2000);
  };

  const handleTileClick = (tileId: number) => {
    if (gameState !== 'playing') return;

    setTiles(prev => {
      const newTiles = prev.map(tile => {
        if (tile.id === tileId && !tile.isRevealed) {
          const isCorrect = tile.isTarget;
          return {
            ...tile,
            isRevealed: true,
            isCorrect: isCorrect,
            isWrong: !isCorrect,
          };
        }
        return tile;
      });

      // Check if clicked tile was wrong
      const clickedTile = newTiles.find(t => t.id === tileId);
      if (clickedTile && clickedTile.isWrong) {
        const newMistakes = mistakes + 1;
        setMistakes(newMistakes);

        if (newMistakes >= 3) {
          // Lost a life
          const newLives = lives - 1;
          setLives(newLives);
          setMistakes(0);

          if (newLives <= 0) {
            // Game over
            setTimeout(() => {
              setGameState('gameover');
              setScores([...scores, level]);
            }, 500);
          } else {
            // Continue to next level
            setTimeout(() => {
              nextLevel();
            }, 1000);
          }
        }
      } else if (clickedTile && clickedTile.isCorrect) {
        // Check if all targets are revealed
        const allTargetsRevealed = newTiles.every(t => !t.isTarget || t.isRevealed);
        if (allTargetsRevealed) {
          // Level complete!
          setTimeout(() => {
            nextLevel();
          }, 1000);
        }
      }

      return newTiles;
    });
  };

  const nextLevel = () => {
    const newLevel = level + 1;
    setLevel(newLevel);
    setMistakes(0);

    // Increase difficulty
    let newGridSize = gridSize;
    let newTargetCount = targetCount;

    // Increase grid size every 3 levels
    if (newLevel % 3 === 0 && gridSize < 7) {
      newGridSize = gridSize + 1;
      setGridSize(newGridSize);
    }

    // Increase target count
    newTargetCount = Math.min(targetCount + 1, Math.floor(newGridSize * newGridSize * 0.7));
    setTargetCount(newTargetCount);

    setGameState('showing');
    initializeGrid(newGridSize, newTargetCount);

    setTimeout(() => {
      setTiles(prev => prev.map(tile => ({ ...tile, isRevealed: false, isCorrect: undefined, isWrong: undefined })));
      setGameState('playing');
    }, 2000);
  };

  const resetGame = () => {
    setGameState('idle');
    setLevel(1);
    setGridSize(3);
    setTargetCount(3);
    setLives(3);
    setMistakes(0);
    setTiles([]);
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
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(168, 85, 247)',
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
        titleColor: 'rgb(168, 85, 247)',
        bodyColor: '#fff',
        borderColor: 'rgb(168, 85, 247)',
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
          color: 'rgba(168, 85, 247, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          stepSize: 1
        }
      },
      x: {
        grid: {
          color: 'rgba(168, 85, 247, 0.1)'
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
                <div className="w-12 h-12 bg-white rounded-lg"></div>
                <div className="w-12 h-12 bg-white rounded-lg"></div>
                <div className="w-12 h-12 bg-white rounded-lg"></div>
                <div className="w-12 h-12 bg-pink-500 rounded-lg"></div>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              Visual Memory Test
            </h1>
            
            {gameState === 'idle' && (
              <div className="space-y-4">
                <p className="text-xl text-gray-300">
                  Memorize the squares.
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
              <div className="space-y-6">
                {/* Lives, Level, Mistakes */}
                <div className="flex justify-center gap-8 mb-4">
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">Can (Lives)</div>
                    <div className="flex gap-2">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-8 h-8 rounded-full ${
                            i < lives
                              ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]'
                              : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">Seviye</div>
                    <div className="text-3xl font-bold text-purple-400 font-mono">{level}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-400 text-sm mb-1">Hatalar</div>
                    <div className="text-3xl font-bold text-red-400 font-mono">{mistakes}/3</div>
                  </div>
                </div>

                {gameState === 'showing' && (
                  <div className="text-lg text-gray-400">
                    Taşları ezberleyin...
                  </div>
                )}
                {gameState === 'playing' && (
                  <div className="text-lg text-pink-400">
                    Taşları seçin!
                  </div>
                )}

                {/* Grid */}
                <div className="flex justify-center mt-8">
                  <div 
                    className="grid gap-2 p-6 bg-gradient-to-br from-gray-900/50 to-black/50 rounded-2xl border-2 border-purple-500/30"
                    style={{
                      gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                    }}
                  >
                    {tiles.map((tile) => (
                      <button
                        key={tile.id}
                        onClick={() => handleTileClick(tile.id)}
                        disabled={gameState !== 'playing' || tile.isRevealed}
                        aria-label={`Tile ${tile.id + 1}`}
                        className={`w-16 h-16 md:w-20 md:h-20 rounded-lg border-2 transition-all duration-200 ${
                          tile.isRevealed && tile.isTarget
                            ? 'bg-white border-purple-200 shadow-[0_0_20px_rgba(255,255,255,0.8)]'
                            : tile.isWrong
                            ? 'bg-red-500 border-red-300 shadow-[0_0_20px_rgba(239,68,68,0.8)]'
                            : 'bg-purple-900/30 border-purple-500/30 hover:border-purple-400/50 hover:bg-purple-800/40'
                        } ${
                          gameState === 'playing' && !tile.isRevealed
                            ? 'cursor-pointer hover:scale-105'
                            : 'cursor-not-allowed'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {gameState === 'gameover' && (
              <div className="space-y-4">
                <div className="text-4xl text-red-400 font-bold mb-4">
                  Game Over
                </div>
                <div className="text-2xl text-white mb-2">
                  Seviye: <span className="text-purple-400 font-mono">{level}</span>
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
                  Her seviyede, bir dizi beyaz taş yanıp sönecek. Bunları ezberleyin ve taşlar sıfırlandıktan sonra tekrar seçin! Seviyeler, becerilerinizi zorlamak için giderek zorlaşıyor. Bir seviyede 3 taş kaçırırsanız, bir can kaybedersiniz. Üç canınız var. Mümkün olduğunca uzağa gidin!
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
                        Taşları gruplar halinde veya desenler oluşturarak hatırlamaya çalışın. Görsel hafızanızı geliştirmek için düzenli pratik yapın.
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
