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

type GameState = 'idle' | 'playing' | 'gameover';

// Word list for the game
const WORD_LIST = [
  'elma', 'kitap', 'masa', 'sandalye', 'bilgisayar', 'telefon', 'araba', 'ev', 'kapı', 'pencere',
  'ağaç', 'deniz', 'gökyüzü', 'güneş', 'ay', 'yıldız', 'çiçek', 'kedi', 'köpek', 'kuş',
  'balık', 'su', 'ateş', 'toprak', 'hava', 'dağ', 'nehir', 'göl', 'orman', 'çöl',
  'şehir', 'köy', 'sokak', 'park', 'bahçe', 'okul', 'hastane', 'market', 'restoran', 'kafe',
  'müze', 'sinema', 'tiyatro', 'stadyum', 'plaj', 'havuz', 'köprü', 'tünel', 'yol', 'merdiven',
  'duvar', 'tavan', 'zemin', 'lamba', 'ayna', 'saat', 'takvim', 'resim', 'halı', 'perde',
  'yatak', 'yastık', 'battaniye', 'dolap', 'raf', 'kutu', 'çanta', 'kalem', 'defter', 'kağıt',
  'boya', 'fırça', 'silgi', 'makas', 'yapıştırıcı', 'cetvel', 'hesap', 'kalemtraş', 'dosya', 'zarf',
  'pul', 'kart', 'mektup', 'gazete', 'dergi', 'roman', 'şiir', 'hikaye', 'makale', 'rapor',
  'müzik', 'şarkı', 'dans', 'film', 'oyun', 'spor', 'futbol', 'basketbol', 'voleybol', 'tenis'
];

export default function VerbalMemory() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentWord, setCurrentWord] = useState<string>('');
  const [seenWords, setSeenWords] = useState<Set<string>>(new Set());
  const [lives, setLives] = useState<number>(3);
  const [score, setScore] = useState<number>(0);
  const [scores, setScores] = useState<number[]>([]);

  const getRandomWord = (seen: Set<string>): string => {
    const availableWords = WORD_LIST.filter(word => !seen.has(word));
    if (availableWords.length === 0) return WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    return availableWords[Math.floor(Math.random() * availableWords.length)];
  };

  const startGame = () => {
    setGameState('playing');
    setSeenWords(new Set());
    setLives(3);
    setScore(0);
    showNewWord(new Set());
  };

  const showNewWord = (currentSeen: Set<string>) => {
    // 50% chance to show a new word or a seen word (if we have seen words)
    const showSeenWord = currentSeen.size > 0 && Math.random() < 0.5;
    
    if (showSeenWord) {
      // Show a word from seen words
      const seenArray = Array.from(currentSeen);
      const randomSeenWord = seenArray[Math.floor(Math.random() * seenArray.length)];
      setCurrentWord(randomSeenWord);
    } else {
      // Show a new word
      const newWord = getRandomWord(currentSeen);
      setCurrentWord(newWord);
      setSeenWords(new Set([...currentSeen, newWord]));
    }
  };

  const handleAnswer = (isSeen: boolean) => {
    const wasActuallySeen = seenWords.has(currentWord) && currentWord !== Array.from(seenWords)[seenWords.size - 1];
    
    if (isSeen === wasActuallySeen) {
      // Correct!
      const newScore = score + 1;
      setScore(newScore);
      showNewWord(seenWords);
    } else {
      // Wrong!
      const newLives = lives - 1;
      setLives(newLives);
      
      if (newLives <= 0) {
        // Game over
        setGameState('gameover');
        setScores([...scores, score]);
      } else {
        // Continue with one less life
        showNewWord(seenWords);
      }
    }
  };

  const resetGame = () => {
    setGameState('idle');
    setCurrentWord('');
    setSeenWords(new Set());
    setLives(3);
    setScore(0);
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
        label: 'Puan',
        data: scores,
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
          label: (context: any) => `${context.parsed.y} puan`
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
          stepSize: 1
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
    <div className="min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-8">
            {/* Letter Icon */}
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm border-2 border-purple-400/50 rounded-2xl p-6 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                <div className="w-20 h-20 bg-purple-500/80 rounded-lg flex items-center justify-center border-2 border-purple-300">
                  <span className="text-5xl font-bold text-white">A</span>
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              Verbal Memory Test
            </h1>
            
            {gameState === 'idle' && (
              <div className="space-y-4">
                <p className="text-xl text-gray-300">
                  You will be shown words, one at a time. If you've seen a word during the test, click SEEN. If it's a new word, click NEW.
                </p>
                
                <button
                  onClick={startGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Start
                </button>
              </div>
            )}

            {gameState === 'playing' && (
              <div className="space-y-8">
                {/* Lives and Score */}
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
                    <div className="text-gray-400 text-sm mb-1">Puan</div>
                    <div className="text-3xl font-bold text-purple-400 font-mono">{score}</div>
                  </div>
                </div>

                {/* Current Word Display */}
                <div className="min-h-[150px] flex items-center justify-center">
                  <div className="text-6xl md:text-7xl font-bold text-purple-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.8)] px-8 py-4 bg-gray-900/50 border-2 border-purple-500/50 rounded-2xl">
                    {currentWord}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-center gap-6">
                  <button
                    onClick={() => handleAnswer(true)}
                    className="px-12 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-2xl rounded-lg hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    SEEN
                  </button>
                  <button
                    onClick={() => handleAnswer(false)}
                    className="px-12 py-5 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-2xl rounded-lg hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    NEW
                  </button>
                </div>
              </div>
            )}

            {gameState === 'gameover' && (
              <div className="space-y-4">
                <div className="text-4xl text-red-400 font-bold mb-4">
                  Game Over
                </div>
                <div className="text-2xl text-white mb-2">
                  Puan: <span className="text-purple-400 font-mono">{score}</span>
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
                  Bu test, kısa süreli hafızanızda aynı anda kaç kelime tutabildiğinizi ölçer. Hatırlamanız gereken kelime sayısı, artık onları aklınızda tutamayacak duruma gelene kadar sürekli artar. Mümkün olduğunca uzun süre devam edin. Oyun bitene kadar 3 hakkınız var. Puanınız, kaç tur dayanabildiğinizdir.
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

                    <div className="bg-gradient-to-br from-pink-900/20 to-pink-800/10 border border-pink-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-pink-400 font-mono mb-1">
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
                        Kelimeleri gruplandırmayı veya hikaye oluşturmayı deneyin. Görselleştirme teknikleri de kısa süreli hafızayı güçlendirir.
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
