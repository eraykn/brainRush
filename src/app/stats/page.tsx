"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Line, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  RadialLinearScale,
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
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TestStats {
  name: string;
  category: 'memory' | 'cognitive' | 'reaction';
  icon: string;
  scores: number[];
  unit: string;
  color: string;
  gradient: string;
}

export default function Stats() {
  const [stats, setStats] = useState<Record<string, TestStats>>({});
  const [totalTests, setTotalTests] = useState(0);

  useEffect(() => {
    // Load stats from localStorage
    const loadedStats: Record<string, TestStats> = {};
    let count = 0;

    // Memory Tests
    const sequenceScores = JSON.parse(localStorage.getItem('sequenceMemory_scores') || '[]');
    if (sequenceScores.length > 0) {
      loadedStats.sequenceMemory = {
        name: 'Sequence Memory',
        category: 'memory',
        icon: '🔢',
        scores: sequenceScores,
        unit: 'level',
        color: 'rgb(168, 85, 247)',
        gradient: 'from-purple-500 to-pink-500'
      };
      count += sequenceScores.length;
    }

    const numberScores = JSON.parse(localStorage.getItem('numberMemory_scores') || '[]');
    if (numberScores.length > 0) {
      loadedStats.numberMemory = {
        name: 'Number Memory',
        category: 'memory',
        icon: '123',
        scores: numberScores,
        unit: 'digits',
        color: 'rgb(168, 85, 247)',
        gradient: 'from-purple-500 to-pink-500'
      };
      count += numberScores.length;
    }

    const verbalScores = JSON.parse(localStorage.getItem('verbalMemory_scores') || '[]');
    if (verbalScores.length > 0) {
      loadedStats.verbalMemory = {
        name: 'Verbal Memory',
        category: 'memory',
        icon: 'A',
        scores: verbalScores,
        unit: 'score',
        color: 'rgb(168, 85, 247)',
        gradient: 'from-purple-500 to-pink-500'
      };
      count += verbalScores.length;
    }

    const visualScores = JSON.parse(localStorage.getItem('visualMemory_scores') || '[]');
    if (visualScores.length > 0) {
      loadedStats.visualMemory = {
        name: 'Visual Memory',
        category: 'memory',
        icon: '👁️',
        scores: visualScores,
        unit: 'level',
        color: 'rgb(168, 85, 247)',
        gradient: 'from-purple-500 to-pink-500'
      };
      count += visualScores.length;
    }

    // Cognitive Tests
    const chimpScores = JSON.parse(localStorage.getItem('chimpTest_scores') || '[]');
    if (chimpScores.length > 0) {
      loadedStats.chimpTest = {
        name: 'Chimp Test',
        category: 'cognitive',
        icon: '🧠',
        scores: chimpScores,
        unit: 'strikes',
        color: 'rgb(16, 185, 129)',
        gradient: 'from-emerald-500 to-teal-500'
      };
      count += chimpScores.length;
    }

    const typingScores = JSON.parse(localStorage.getItem('typing_scores') || '[]');
    if (typingScores.length > 0) {
      loadedStats.typing = {
        name: 'Typing Speed',
        category: 'cognitive',
        icon: '⌨️',
        scores: typingScores,
        unit: 'WPM',
        color: 'rgb(16, 185, 129)',
        gradient: 'from-emerald-500 to-teal-500'
      };
      count += typingScores.length;
    }

    // Reaction Tests
    const reactionScores = JSON.parse(localStorage.getItem('reactionTime_scores') || '[]');
    if (reactionScores.length > 0) {
      loadedStats.reactionTime = {
        name: 'Reaction Time',
        category: 'reaction',
        icon: '⚡',
        scores: reactionScores,
        unit: 'ms',
        color: 'rgb(6, 182, 212)',
        gradient: 'from-cyan-500 to-blue-500'
      };
      count += reactionScores.length;
    }

    const aimScores = JSON.parse(localStorage.getItem('aimTrainer_scores') || '[]');
    if (aimScores.length > 0) {
      loadedStats.aimTrainer = {
        name: 'Aim Trainer',
        category: 'reaction',
        icon: '🎯',
        scores: aimScores,
        unit: 'ms/target',
        color: 'rgb(6, 182, 212)',
        gradient: 'from-cyan-500 to-blue-500'
      };
      count += aimScores.length;
    }

    setStats(loadedStats);
    setTotalTests(count);
  }, []);

  const getAverage = (scores: number[]) => {
    if (scores.length === 0) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  };

  const getBest = (scores: number[], isLowerBetter = false) => {
    if (scores.length === 0) return 0;
    return isLowerBetter ? Math.min(...scores) : Math.max(...scores);
  };

  // Radar chart data
  const radarData = {
    labels: ['Memory', 'Cognitive', 'Reaction'],
    datasets: [
      {
        label: 'Performance',
        data: [
          Object.values(stats).filter(s => s.category === 'memory').reduce((acc, s) => acc + getAverage(s.scores), 0) / 
            Math.max(1, Object.values(stats).filter(s => s.category === 'memory').length),
          Object.values(stats).filter(s => s.category === 'cognitive').reduce((acc, s) => acc + getAverage(s.scores), 0) / 
            Math.max(1, Object.values(stats).filter(s => s.category === 'cognitive').length),
          Object.values(stats).filter(s => s.category === 'reaction').reduce((acc, s) => acc + 1000 - getAverage(s.scores), 0) / 
            Math.max(1, Object.values(stats).filter(s => s.category === 'reaction').length)
        ],
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 2,
        pointBackgroundColor: 'rgb(16, 185, 129)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(16, 185, 129)',
      }
    ]
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      r: {
        angleLines: {
          color: 'rgba(16, 185, 129, 0.2)'
        },
        grid: {
          color: 'rgba(16, 185, 129, 0.2)'
        },
        pointLabels: {
          color: 'rgb(16, 185, 129)',
          font: {
            size: 14,
            weight: 'bold' as const
          }
        },
        ticks: {
          color: 'rgba(16, 185, 129, 0.6)',
          backdropColor: 'transparent'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <Navbar />
      
      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      <main className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-emerald-500/10 backdrop-blur-sm border-2 border-emerald-400/30 rounded-2xl">
                <div className="relative bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 rounded-2xl">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(16,185,129,0.8)]">
              Your Stats
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tüm bilişsel testlerdeki performansınızı takip edin
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Memory Category */}
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-2 border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">🧠</span>
                <span className="text-purple-400 text-sm font-bold">MEMORY</span>
              </div>
              
              {/* Individual Test Stats */}
              <div className="space-y-3 mb-4">
                {/* Sequence Memory */}
                <div className="bg-black/30 rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🔢</span>
                      <span className="text-white text-sm font-medium">Sequence</span>
                    </div>
                    <div className="text-right">
                      {stats.sequenceMemory ? (
                        <>
                          <div className="text-purple-400 font-bold">{getBest(stats.sequenceMemory.scores)}</div>
                          <div className="text-gray-500 text-xs">best level</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Number Memory */}
                <div className="bg-black/30 rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">123</span>
                      <span className="text-white text-sm font-medium">Number</span>
                    </div>
                    <div className="text-right">
                      {stats.numberMemory ? (
                        <>
                          <div className="text-purple-400 font-bold">{getBest(stats.numberMemory.scores)}</div>
                          <div className="text-gray-500 text-xs">best digits</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Verbal Memory */}
                <div className="bg-black/30 rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">💬</span>
                      <span className="text-white text-sm font-medium">Verbal</span>
                    </div>
                    <div className="text-right">
                      {stats.verbalMemory ? (
                        <>
                          <div className="text-purple-400 font-bold">{getBest(stats.verbalMemory.scores)}</div>
                          <div className="text-gray-500 text-xs">best score</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Visual Memory */}
                <div className="bg-black/30 rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">👁️</span>
                      <span className="text-white text-sm font-medium">Visual</span>
                    </div>
                    <div className="text-right">
                      {stats.visualMemory ? (
                        <>
                          <div className="text-purple-400 font-bold">{getBest(stats.visualMemory.scores)}</div>
                          <div className="text-gray-500 text-xs">best level</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-purple-500/20 pt-4">
                <div className="text-4xl font-bold text-white mb-2">
                  {Object.values(stats).filter(s => s.category === 'memory').length}
                </div>
                <div className="text-gray-400 text-sm">Tests Completed</div>
              </div>
            </div>

            {/* Cognitive Category */}
            <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 border-2 border-emerald-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-emerald-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">🎯</span>
                <span className="text-emerald-400 text-sm font-bold">COGNITIVE</span>
              </div>
              
              {/* Individual Test Stats */}
              <div className="space-y-3 mb-4">
                {/* Chimp Test */}
                <div className="bg-black/30 rounded-lg p-3 border border-emerald-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🧠</span>
                      <span className="text-white text-sm font-medium">Chimp Test</span>
                    </div>
                    <div className="text-right">
                      {stats.chimpTest ? (
                        <>
                          <div className="text-emerald-400 font-bold">{getBest(stats.chimpTest.scores)}</div>
                          <div className="text-gray-500 text-xs">best strikes</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Typing Speed */}
                <div className="bg-black/30 rounded-lg p-3 border border-emerald-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">⌨️</span>
                      <span className="text-white text-sm font-medium">Typing</span>
                    </div>
                    <div className="text-right">
                      {stats.typing ? (
                        <>
                          <div className="text-emerald-400 font-bold">{getBest(stats.typing.scores)}</div>
                          <div className="text-gray-500 text-xs">best WPM</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-emerald-500/20 pt-4">
                <div className="text-4xl font-bold text-white mb-2">
                  {Object.values(stats).filter(s => s.category === 'cognitive').length}
                </div>
                <div className="text-gray-400 text-sm">Tests Completed</div>
              </div>
            </div>

            {/* Reaction Category */}
            <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-2 border-cyan-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">⚡</span>
                <span className="text-cyan-400 text-sm font-bold">REACTION</span>
              </div>
              
              {/* Individual Test Stats */}
              <div className="space-y-3 mb-4">
                {/* Reaction Time */}
                <div className="bg-black/30 rounded-lg p-3 border border-cyan-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">⚡</span>
                      <span className="text-white text-sm font-medium">Reaction</span>
                    </div>
                    <div className="text-right">
                      {stats.reactionTime ? (
                        <>
                          <div className="text-cyan-400 font-bold">{getBest(stats.reactionTime.scores, true)}</div>
                          <div className="text-gray-500 text-xs">best ms</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Aim Trainer */}
                <div className="bg-black/30 rounded-lg p-3 border border-cyan-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🎯</span>
                      <span className="text-white text-sm font-medium">Aim Trainer</span>
                    </div>
                    <div className="text-right">
                      {stats.aimTrainer ? (
                        <>
                          <div className="text-cyan-400 font-bold">{getBest(stats.aimTrainer.scores, true)}</div>
                          <div className="text-gray-500 text-xs">best ms</div>
                        </>
                      ) : (
                        <div className="text-gray-600 text-xs">Not played</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-cyan-500/20 pt-4">
                <div className="text-4xl font-bold text-white mb-2">
                  {Object.values(stats).filter(s => s.category === 'reaction').length}
                </div>
                <div className="text-gray-400 text-sm">Tests Completed</div>
              </div>
            </div>
          </div>

          {/* Performance Radar */}
          {Object.keys(stats).length > 0 && (
            <div className="mb-12 bg-gradient-to-br from-gray-800/50 to-black/50 border-2 border-emerald-500/30 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-3xl font-bold text-emerald-400 mb-6">Performance Overview</h2>
              <div className="h-96">
                <Radar data={radarData} options={radarOptions} />
              </div>
            </div>
          )}

          {/* Test Stats Grid */}
          {Object.keys(stats).length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">📊</div>
              <h2 className="text-3xl font-bold text-gray-400 mb-4">No Stats Yet</h2>
              <p className="text-gray-500 mb-8">Complete some tests to see your statistics here!</p>
              <a 
                href="/tests"
                className="inline-block px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-lg rounded-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                Start Testing
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(stats).map(([key, test]) => {
                const avg = getAverage(test.scores);
                const best = getBest(test.scores, test.unit === 'ms' || test.unit === 'ms/target');
                
                const chartData = {
                  labels: test.scores.map((_, i) => `#${i + 1}`),
                  datasets: [
                    {
                      label: test.unit,
                      data: test.scores,
                      borderColor: test.color,
                      backgroundColor: test.color.replace('rgb', 'rgba').replace(')', ', 0.1)'),
                      tension: 0.4,
                      fill: true,
                      pointRadius: 4,
                      pointHoverRadius: 6,
                      pointBackgroundColor: test.color,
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
                      titleColor: test.color,
                      bodyColor: '#fff',
                      borderColor: test.color,
                      borderWidth: 1,
                      padding: 12,
                      displayColors: false
                    }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      grid: {
                        color: test.color.replace('rgb', 'rgba').replace(')', ', 0.1)')
                      },
                      ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                      }
                    },
                    x: {
                      grid: {
                        color: test.color.replace('rgb', 'rgba').replace(')', ', 0.1)')
                      },
                      ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                      }
                    }
                  }
                };

                return (
                  <div 
                    key={key}
                    className={`bg-gradient-to-br from-gray-800/50 to-black/50 border-2 border-${test.category === 'memory' ? 'purple' : test.category === 'cognitive' ? 'emerald' : 'cyan'}-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-${test.category === 'memory' ? 'purple' : test.category === 'cognitive' ? 'emerald' : 'cyan'}-400/60 transition-all duration-300`}
                    style={{
                      boxShadow: `0 0 0 rgba(${test.category === 'memory' ? '168,85,247' : test.category === 'cognitive' ? '16,185,129' : '6,182,212'}, 0)`,
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `0 0 30px rgba(${test.category === 'memory' ? '168,85,247' : test.category === 'cognitive' ? '16,185,129' : '6,182,212'}, 0.3)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = `0 0 0 rgba(${test.category === 'memory' ? '168,85,247' : test.category === 'cognitive' ? '16,185,129' : '6,182,212'}, 0)`;
                    }}
                  >
                    {/* Test Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{test.icon}</span>
                        <div>
                          <h3 className="text-xl font-bold text-white">{test.name}</h3>
                          <span className="text-sm text-gray-400">{test.scores.length} attempts</span>
                        </div>
                      </div>
                      <div className={`px-3 py-1 bg-gradient-to-r ${test.gradient} rounded-full text-white text-xs font-bold uppercase`}>
                        {test.category}
                      </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-700/30 rounded-xl p-4">
                        <div className="text-2xl font-bold text-white mb-1">{avg}</div>
                        <div className="text-gray-400 text-xs">Average {test.unit}</div>
                      </div>
                      <div className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-700/30 rounded-xl p-4">
                        <div className="text-2xl font-bold" style={{ color: test.color }}>{best}</div>
                        <div className="text-gray-400 text-xs">Best {test.unit}</div>
                      </div>
                    </div>

                    {/* Chart */}
                    <div className="h-48">
                      <Line data={chartData} options={chartOptions} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
