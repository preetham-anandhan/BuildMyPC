import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Film, TrendingUp, Star, Zap } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
import type { PCBuild } from '../../types';
import { getScoreLabel, getRarityColor, getRarityGlow } from '../../utils/formatters';

interface PerformanceMeterProps {
  build: PCBuild;
}

export const PerformanceMeter: React.FC<PerformanceMeterProps> = ({ build }) => {
  const scores = build.performanceScores ?? {
    gaming: 72,
    programming: 68,
    editing: 65,
    futureProof: 70,
    overallValue: 75,
  };

  const metrics = [
    {
      label: 'Gaming Score',
      value: scores.gaming,
      icon: <Zap size={16} />,
      color: 'from-purple-500 to-pink-500',
      iconColor: 'text-purple-400',
    },
    {
      label: 'Programming Score',
      value: scores.programming,
      icon: <Cpu size={16} />,
      color: 'from-blue-500 to-cyan-400',
      iconColor: 'text-blue-400',
    },
    {
      label: 'Editing Score',
      value: scores.editing,
      icon: <Film size={16} />,
      color: 'from-green-500 to-emerald-400',
      iconColor: 'text-green-400',
    },
    {
      label: 'Future Proof Score',
      value: scores.futureProof,
      icon: <TrendingUp size={16} />,
      color: 'from-yellow-500 to-amber-400',
      iconColor: 'text-yellow-400',
    },
    {
      label: 'Overall Value Score',
      value: scores.overallValue,
      icon: <Star size={16} />,
      color: 'from-brand-500 to-brand-400',
      iconColor: 'text-brand-400',
    },
  ];

  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-yellow-500 rounded-full" />
        Performance Scores
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-card p-6 space-y-5"
        >
          {metrics.map((metric, i) => (
            <div key={metric.label} className="flex items-center gap-4">
              <div className={`flex-shrink-0 w-9 h-9 rounded-xl bg-dark-700/50 flex items-center justify-center ${metric.iconColor}`}>
                {metric.icon}
              </div>
              <div className="flex-1">
                <ProgressBar
                  value={metric.value}
                  label={metric.label}
                  color={metric.color}
                  delay={i * 0.1}
                  height="md"
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bonus metrics */}
        <div className="space-y-4">
          {/* Overall score circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 text-center"
          >
            <p className="text-sm text-dark-400 mb-3">Overall Score</p>
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                <motion.circle
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke="url(#scoreGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${scores.overallValue} 100`}
                  initial={{ strokeDasharray: '0 100' }}
                  animate={{ strokeDasharray: `${scores.overallValue} 100` }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }}
                />
                <defs>
                  <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-black text-white">{scores.overallValue}</span>
              </div>
            </div>
            <p className="text-brand-400 font-semibold text-sm">{getScoreLabel(scores.overallValue)}</p>
          </motion.div>

          {/* Build rarity */}
          {build.buildRarity && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className={`glass-card p-5 text-center ${getRarityGlow(build.buildRarity)}`}
            >
              <p className="text-xs text-dark-400 mb-2">Build Rarity</p>
              <p className={`text-xl font-black ${getRarityColor(build.buildRarity)}`}>
                {build.buildRarity}
              </p>
            </motion.div>
          )}

          {/* Performance-to-price */}
          {build.performanceToPriceRatio !== undefined && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-5 text-center"
            >
              <p className="text-xs text-dark-400 mb-2">Performance / Price</p>
              <p className="text-2xl font-black text-green-400">
                {build.performanceToPriceRatio}
                <span className="text-sm text-dark-400 font-normal">/100</span>
              </p>
            </motion.div>
          )}

          {/* Power consumption */}
          {build.estimatedPowerConsumption && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="glass-card p-5"
            >
              <p className="text-xs text-dark-400 mb-1">Power Draw</p>
              <p className="text-lg font-bold text-orange-400">{build.estimatedPowerConsumption}W</p>
              {build.estimatedYearlyElectricityCost && (
                <p className="text-xs text-dark-500 mt-1">~{build.estimatedYearlyElectricityCost}/year</p>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
