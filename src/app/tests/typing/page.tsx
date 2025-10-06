"use client";

import { useState, useEffect, useRef } from "react";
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

interface TestResult {
  wpm: number;
  accuracy: number;
  keystrokes: number;
  correctWords: number;
  totalWords: number;
  date: string;
}

export default function TypingTest() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentInput, setCurrentInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [correctWords, setCorrectWords] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [errors, setErrors] = useState(0);
  const [words, setWords] = useState<string[]>([]);
  const [results, setResults] = useState<TestResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Türkçe kelime havuzu
  const turkishWords = [
    'bir', 'bu', 'de', 'ile', 'için', 've', 'ki', 'da', 'ne', 'çok',
    'olan', 'ancak', 'ama', 'sadece', 'bile', 'daha', 'her', 'gibi', 'kadar', 'son',
    'yeni', 'büyük', 'küçük', 'iyi', 'kötü', 'güzel', 'uzun', 'kısa', 'yüksek', 'alçak',
    'insan', 'kişi', 'adam', 'kadın', 'çocuk', 'yaş', 'yıl', 'gün', 'saat', 'dakika',
    'dünya', 'ülke', 'şehir', 'ev', 'okul', 'iş', 'para', 'zaman', 'hayat', 'su',
    'yer', 'yol', 'kapı', 'pencere', 'masa', 'sandalye', 'kitap', 'kalem', 'kağıt', 'bilgisayar',
    'telefon', 'araba', 'uçak', 'tren', 'otobüs', 'deniz', 'göl', 'nehir', 'dağ', 'orman',
    'ağaç', 'çiçek', 'kuş', 'kedi', 'köpek', 'balık', 'at', 'inek', 'koyun', 'tavuk',
    'elma', 'armut', 'portakal', 'muz', 'çilek', 'kiraz', 'üzüm', 'karpuz', 'kavun', 'şeftali',
    'ekmek', 'süt', 'peynir', 'yumurta', 'et', 'tavuk', 'balık', 'sebze', 'meyve', 'çay',
    'kahve', 'şeker', 'tuz', 'biber', 'salça', 'yağ', 'un', 'pirinç', 'makarna', 'patates',
    'soğan', 'sarımsak', 'domates', 'salatalık', 'biber', 'patlıcan', 'kabak', 'havuç', 'lahana', 'marul',
    'yapmak', 'etmek', 'olmak', 'vermek', 'almak', 'gelmek', 'gitmek', 'görmek', 'demek', 'çıkmak',
    'girmek', 'bakmak', 'düşmek', 'kalkmak', 'oturmak', 'yatmak', 'uyumak', 'yemek', 'içmek', 'konuşmak',
    'düşünmek', 'anlamak', 'bilmek', 'öğrenmek', 'okumak', 'yazmak', 'çalışmak', 'oynamak', 'koşmak', 'yürümek',
    'güzel', 'çirkin', 'temiz', 'kirli', 'sıcak', 'soğuk', 'sert', 'yumuşak', 'ağır', 'hafif',
    'hızlı', 'yavaş', 'kolay', 'zor', 'zengin', 'fakir', 'mutlu', 'üzgün', 'hasta', 'sağlıklı',
    'açık', 'kapalı', 'boş', 'dolu', 'eski', 'genç', 'yaşlı', 'yeni', 'ön', 'arka',
    'sağ', 'sol', 'üst', 'alt', 'iç', 'dış', 'ilk', 'son', 'başka', 'aynı'
  ];

  useEffect(() => {
    // Load results from localStorage
    const savedResults = localStorage.getItem('brainrush_typing_results');
    if (savedResults) {
      setResults(JSON.parse(savedResults));
    }
  }, []);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      finishGame();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [timeLeft, gameState]);

  const generateWords = () => {
    const shuffled = [...turkishWords].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 100); // 100 kelime hazırla
  };

  const startGame = () => {
    const newWords = generateWords();
    setWords(newWords);
    setGameState('playing');
    setCurrentWordIndex(0);
    setCurrentInput('');
    setTimeLeft(60);
    setCorrectWords(0);
    setTotalKeystrokes(0);
    setErrors(0);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (gameState !== 'playing') return;

    const value = e.target.value;
    setCurrentInput(value);
    setTotalKeystrokes(totalKeystrokes + 1);

    // Check if word is complete (space pressed)
    if (value.endsWith(' ')) {
      const typedWord = value.trim().toLowerCase();
      const currentWord = words[currentWordIndex].toLowerCase();

      if (typedWord === currentWord) {
        setCorrectWords(correctWords + 1);
      } else {
        setErrors(errors + 1);
      }

      setCurrentInput('');
      setCurrentWordIndex(currentWordIndex + 1);
    }
  };

  const finishGame = () => {
    setGameState('finished');
    
    const totalWords = correctWords + errors;
    const accuracy = totalWords > 0 ? Math.round((correctWords / totalWords) * 100) : 0;
    const wpm = correctWords; // 60 saniyede yazılan doğru kelime sayısı = WPM

    const newResult: TestResult = {
      wpm,
      accuracy,
      keystrokes: totalKeystrokes,
      correctWords,
      totalWords,
      date: new Date().toLocaleDateString('tr-TR')
    };

    const updatedResults = [...results, newResult];
    setResults(updatedResults);
    localStorage.setItem('brainrush_typing_results', JSON.stringify(updatedResults));
  };

  const restartGame = () => {
    setGameState('idle');
    setCurrentWordIndex(0);
    setCurrentInput('');
    setTimeLeft(60);
    setCorrectWords(0);
    setTotalKeystrokes(0);
    setErrors(0);
    setWords([]);
  };

  // Chart data
  const chartData = {
    labels: results.slice(-10).map((_, i) => `Test ${i + 1}`),
    datasets: [
      {
        label: 'WPM',
        data: results.slice(-10).map(r => r.wpm),
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4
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
          label: (context: any) => `${context.parsed.y} WPM`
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
          color: 'rgba(255, 255, 255, 0.7)'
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

  const averageWPM = results.length > 0 
    ? Math.round(results.reduce((acc, r) => acc + r.wpm, 0) / results.length)
    : 0;

  const bestWPM = results.length > 0 
    ? Math.max(...results.map(r => r.wpm))
    : 0;

  const averageAccuracy = results.length > 0
    ? Math.round(results.reduce((acc, r) => acc + r.accuracy, 0) / results.length)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-black">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-8">
            {/* Keyboard Icon */}
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-sm border-2 border-emerald-400/50 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                <svg className="w-16 h-16 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2"/>
                  <line x1="6" y1="9" x2="6" y2="9" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="10" y1="9" x2="10" y2="9" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="14" y1="9" x2="14" y2="9" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="18" y1="9" x2="18" y2="9" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="8" y1="13" x2="16" y2="13" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]">
              Typing Test
            </h1>

            {gameState === 'idle' && (
              <div className="space-y-4">
                <p className="text-xl text-gray-300">
                  How many words per minute can you type?
                </p>
                
                <button
                  onClick={startGame}
                  className="mt-6 px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xl rounded-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  Start
                </button>
              </div>
            )}

            {gameState === 'playing' && (
              <p className="text-3xl text-emerald-400 font-mono font-bold">
                {timeLeft}s
              </p>
            )}
          </div>

          {/* Game Area */}
          {gameState === 'playing' && (
            <div className="mb-12">
              <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-8">
                {/* Text to type */}
                <div className="bg-white/5 rounded-lg p-6 mb-6 min-h-[200px] text-xl leading-relaxed font-mono flex flex-wrap overflow-hidden">
                  {words.slice(currentWordIndex, currentWordIndex + 30).map((word, index) => (
                    <span
                      key={index}
                      className={`mr-2 mb-1 ${
                        index === 0 
                          ? 'text-purple-400 font-bold' 
                          : 'text-gray-400'
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </div>

                {/* Input field */}
                <input
                  ref={inputRef}
                  type="text"
                  value={currentInput}
                  onChange={handleInputChange}
                  className="w-full bg-gray-900 border-2 border-emerald-400/50 rounded-lg px-6 py-4 text-white text-2xl font-mono focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  placeholder="buraya yazmaya başla..."
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck="false"
                />

                {/* Stats during game */}
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-400/30 text-center">
                    <div className="text-3xl font-bold text-emerald-400 font-mono">{correctWords}</div>
                    <div className="text-gray-400 text-sm mt-1">Doğru Kelime</div>
                  </div>
                  <div className="bg-teal-500/10 rounded-lg p-4 border border-teal-400/30 text-center">
                    <div className="text-3xl font-bold text-teal-400 font-mono">{totalKeystrokes}</div>
                    <div className="text-gray-400 text-sm mt-1">Tuş Basımı</div>
                  </div>
                  <div className="bg-red-500/10 rounded-lg p-4 border border-red-400/30 text-center">
                    <div className="text-3xl font-bold text-red-400 font-mono">{errors}</div>
                    <div className="text-gray-400 text-sm mt-1">Hata</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {gameState === 'finished' && (
            <div className="mb-12">
              <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-8 text-center">
                <h2 className="text-4xl font-bold text-emerald-400 mb-6">Test Tamamlandı!</h2>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-emerald-500/10 rounded-lg p-6 border border-emerald-400/30">
                    <div className="text-4xl font-bold text-emerald-400 font-mono mb-2">
                      {results[results.length - 1].wpm}
                    </div>
                    <div className="text-gray-400">Kelime/Dakika</div>
                  </div>
                  
                  <div className="bg-teal-500/10 rounded-lg p-6 border border-teal-400/30">
                    <div className="text-4xl font-bold text-teal-400 font-mono mb-2">
                      {results[results.length - 1].accuracy}%
                    </div>
                    <div className="text-gray-400">Doğruluk</div>
                  </div>

                  <div className="bg-green-500/10 rounded-lg p-6 border border-green-400/30">
                    <div className="text-4xl font-bold text-green-400 font-mono mb-2">
                      {results[results.length - 1].keystrokes}
                    </div>
                    <div className="text-gray-400">Tuş Basımı</div>
                  </div>

                  <div className="bg-lime-500/10 rounded-lg p-6 border border-lime-400/30">
                    <div className="text-4xl font-bold text-lime-400 font-mono mb-2">
                      {results[results.length - 1].correctWords}
                    </div>
                    <div className="text-gray-400">Doğru Kelime</div>
                  </div>
                </div>

                <button
                  onClick={restartGame}
                  className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-lg rounded-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-105"
                >
                  Tekrar Dene
                </button>
              </div>
            </div>
          )}

          {/* Two Column Layout - Statistics & Test Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Statistics */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-emerald-400 mb-6">
                İstatistikler
              </h2>

              {results.length > 0 ? (
                <>
                  {/* Chart */}
                  <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-emerald-500/30 rounded-2xl p-8 hover:border-emerald-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                    <h3 className="text-xl font-bold text-white mb-4">Performans</h3>
                    <div className="h-64">
                      <Line data={chartData} options={chartOptions} />
                    </div>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-800/10 border border-emerald-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-emerald-400 font-mono mb-1">
                        {averageWPM}
                      </div>
                      <div className="text-gray-400 text-sm">Ortalama WPM</div>
                    </div>

                    <div className="bg-gradient-to-br from-green-900/20 to-green-800/10 border border-green-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-green-400 font-mono mb-1">
                        {bestWPM}
                      </div>
                      <div className="text-gray-400 text-sm">En İyi WPM</div>
                    </div>

                    <div className="bg-gradient-to-br from-teal-900/20 to-teal-800/10 border border-teal-500/30 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-teal-400 font-mono mb-1">
                        {averageAccuracy}%
                      </div>
                      <div className="text-gray-400 text-sm">Doğruluk</div>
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

            {/* Right Side - Test Info */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-teal-400 mb-6">
                Test Hakkında
              </h2>

              <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl border-2 border-teal-500/30 rounded-2xl p-8 hover:border-teal-400/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(20,184,166,0.3)] space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  Yazma hızın, düşünce hızını takip edebildiği sürece gerçek üretkenlik başlar. Bu test, klavye hâkimiyetini milisaniyelerle ölçer — ne kadar hızlı düşünebiliyor, ne kadar hızlı hareket edebiliyorsun?
                </p>

                {/* Info Cards */}
                <div className="space-y-3 mt-6">
                  <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-400/30">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">⏱️</span>
                      <div>
                        <h4 className="text-emerald-400 font-semibold">Süre</h4>
                        <p className="text-gray-300 text-sm">60 saniye boyunca yazın</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-teal-500/10 rounded-lg p-4 border border-teal-400/30">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">⌨️</span>
                      <div>
                        <h4 className="text-teal-400 font-semibold">Kural</h4>
                        <p className="text-gray-300 text-sm">Sadece küçük harf, noktalama yok</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-500/10 rounded-lg p-4 border border-green-400/30">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📊</span>
                      <div>
                        <h4 className="text-green-400 font-semibold">Ölçüm</h4>
                        <p className="text-gray-300 text-sm">WPM, Doğruluk, Tuş Basımı</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tip Box */}
                <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30 rounded-lg p-4 mt-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <div>
                      <h4 className="text-purple-400 font-semibold mb-1">İpucu</h4>
                      <p className="text-gray-300 text-sm">
                        Ekrana değil parmaklarınıza odaklanın, ritim yakalayın
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
