import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import type { PCBuild } from '../../types';
import { parseFPS, getFPSColor, getFPSBadgeColor } from '../../utils/formatters';

interface FPSSectionProps {
  build: PCBuild;
}

const gameList = [
  { key: 'Cyberpunk 2077', emoji: '🌆', color: 'from-yellow-500 to-orange-500' },
  { key: 'GTA V', emoji: '🚗', color: 'from-green-500 to-emerald-500' },
  { key: 'Valorant', emoji: '🔫', color: 'from-red-500 to-pink-500' },
  { key: 'CS2', emoji: '💣', color: 'from-orange-500 to-yellow-500' },
  { key: 'Forza Horizon 5', emoji: '🏎️', color: 'from-blue-500 to-cyan-500' },
  { key: 'Fortnite', emoji: '🎯', color: 'from-purple-500 to-blue-500' },
  { key: 'Apex Legends', emoji: '🎮', color: 'from-red-500 to-orange-500' },
  { key: 'Red Dead Redemption 2', emoji: '🤠', color: 'from-amber-600 to-yellow-600' },
] as const;

function getFPSLabel(fps: number): string {
  if (fps >= 240) return 'Extreme';
  if (fps >= 144) return 'Excellent';
  if (fps >= 90) return 'Great';
  if (fps >= 60) return 'Good';
  if (fps >= 30) return 'Playable';
  return 'Poor';
}

function FPSBar({ fps, max }: { fps: number; max: number }) {
  const pct = max > 0 ? Math.min(100, (fps / max) * 100) : 0;
  const color = fps >= 144
    ? 'from-green-500 to-emerald-400'
    : fps >= 90
    ? 'from-blue-500 to-cyan-400'
    : fps >= 60
    ? 'from-yellow-500 to-amber-400'
    : 'from-red-500 to-rose-400';

  return (
    <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
      <motion.div
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
    </div>
  );
}

export const FPSSection: React.FC<FPSSectionProps> = ({ build }) => {
  const [resolution, setResolution] = useState<'1080p' | '1440p' | '4K'>('1080p');

  // Parse FPS from performance strings
  const getGameFPS = (gameKey: string): { '1080p': number; '1440p': number; '4K': number } => {
    const perf = build.gamingPerformance as unknown as Record<string, string | undefined>;
    const raw = perf[gameKey] || '';

    // Try to extract multiple FPS values e.g. "1080p: 144fps, 1440p: 90fps, 4K: 55fps"
    const p1080 = raw.match(/1080p[:\s]+(\d+)/i);
    const p1440 = raw.match(/1440p[:\s]+(\d+)/i);
    const p4k = raw.match(/4[Kk][:\s]+(\d+)/i);
    const single = raw.match(/(\d+)\s*fps/i);

    const base = single ? parseInt(single[1]) : parseFPS(raw);

    return {
      '1080p': p1080 ? parseInt(p1080[1]) : base,
      '1440p': p1440 ? parseInt(p1440[1]) : Math.round(base * 0.65),
      '4K': p4k ? parseInt(p4k[1]) : Math.round(base * 0.38),
    };
  };

  const gamesWithFPS = gameList.map((g) => ({
    ...g,
    fps: getGameFPS(g.key),
  })).filter((g) => g.fps['1080p'] > 0);

  const maxFPS = Math.max(...gamesWithFPS.map((g) => g.fps['1080p']));

  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-purple-500 rounded-full" />
        Gaming Performance
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        {/* Resolution selector */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-dark-400">
            <Gamepad2 size={16} />
            <span className="text-sm font-medium">Ultra / High Settings</span>
          </div>
          <div className="flex gap-2">
            {(['1080p', '1440p', '4K'] as const).map((res) => (
              <button
                key={res}
                onClick={() => setResolution(res)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  resolution === res
                    ? 'bg-brand-600 text-white'
                    : 'bg-dark-700/50 text-dark-400 hover:text-white hover:bg-dark-600/50'
                }`}
              >
                {res}
              </button>
            ))}
          </div>
        </div>

        {/* Games grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gamesWithFPS.map((game, i) => {
            const fps = game.fps[resolution];
            return (
              <motion.div
                key={game.key}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex flex-col gap-3 p-4 rounded-xl bg-dark-700/30 border border-white/5 hover:border-brand-500/20 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{game.emoji}</span>
                    <span className="text-sm font-semibold text-white">{game.key}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xl font-black ${getFPSColor(fps)}`}>
                      {fps}
                    </span>
                    <span className="text-dark-500 text-xs">FPS</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getFPSBadgeColor(fps)}`}
                    >
                      {getFPSLabel(fps)}
                    </span>
                  </div>
                </div>
                <FPSBar fps={fps} max={maxFPS} />
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
