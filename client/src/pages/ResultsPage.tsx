import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, RefreshCw, ArrowLeft } from 'lucide-react';
import { getState, subscribe } from '../store/buildStore';
import { ComponentsGrid } from '../components/results/ComponentsGrid';
import { PriceBreakdown } from '../components/results/PriceBreakdown';
import { FPSSection } from '../components/results/FPSSection';
import { PerformanceMeter } from '../components/results/PerformanceMeter';
import { AIExplanation } from '../components/results/AIExplanation';
import { CompareMode } from '../components/results/CompareMode';
import { SaveExport } from '../components/results/SaveExport';
import { Button } from '../components/ui/Button';
import type { PCBuild, BuildFormData } from '../types';
import { getRarityColor } from '../utils/formatters';

export const ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [, forceUpdate] = React.useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = subscribe(() => forceUpdate((n) => n + 1));
    return () => unsub();
  }, []);

  const state = getState();

  if (state.isLoading) {
    return <LoadingScreen message={state.loadingMessage} />;
  }

  if (state.error) {
    return <ErrorScreen error={state.error} onRetry={() => navigate('/build')} />;
  }

  if (!state.currentBuild) {
    return <EmptyState onGenerate={() => navigate('/build')} />;
  }

  const build: PCBuild = state.currentBuild;
  const formData: BuildFormData = state.currentFormData!;

  return (
    <div className="min-h-screen bg-dark-950 pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto" id="results-container" ref={containerRef}>
        {/* Results header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => navigate('/build')}
                className="p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-800/50 transition-all"
                aria-label="Go back"
              >
                <ArrowLeft size={18} />
              </button>
              <h1 className="text-3xl font-black text-white flex items-center gap-3">
                Your PC Build
                {build.buildRarity && (
                  <span className={`text-sm font-bold px-2.5 py-1 rounded-full bg-dark-800 border border-white/10 ${getRarityColor(build.buildRarity)}`}>
                    {build.buildRarity}
                  </span>
                )}
              </h1>
            </div>
            <p className="text-dark-400 text-sm ml-11">
              Optimized for <span className="text-white font-medium">{formData.primaryPurpose}</span> •{' '}
              Budget: <span className="text-white font-medium">{formData.currency} {formData.budget.toLocaleString()}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-dark-400">Total Cost</p>
              <p className="text-2xl font-black text-white">{build.estimatedTotalCostFormatted}</p>
            </div>
            <Button
              variant="secondary"
              size="md"
              icon={<RefreshCw size={16} />}
              onClick={() => navigate('/build')}
            >
              New Build
            </Button>
          </div>
        </motion.div>

        {/* Sections */}
        <div className="space-y-12">
          <ComponentsGrid build={build} />
          <PriceBreakdown build={build} />
          <FPSSection build={build} />
          <PerformanceMeter build={build} />
          <AIExplanation build={build} />
          <CompareMode
            currentBuild={build}
            currentFormData={formData}
            compareBuild={state.compareBuild}
          />
          <SaveExport build={build} formData={formData} />
        </div>
      </div>
    </div>
  );
};

// Loading screen
function LoadingScreen({ message }: { message: string }) {
  const messages = [
    'Analyzing your requirements...',
    'Finding the best CPU...',
    'Selecting the optimal GPU...',
    'Checking compatibility...',
    'Estimating FPS performance...',
    'Optimizing your build...',
  ];
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setMsgIdx((i) => (i + 1) % messages.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="text-center max-w-md px-6">
        <div className="relative w-28 h-28 mx-auto mb-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`absolute inset-${i * 4} rounded-full border-2 ${
                i === 0 ? 'border-brand-500/20' : i === 1 ? 'border-brand-400/30' : 'border-brand-300/40'
              }`}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 8 - i * 2, repeat: Infinity, ease: 'linear' }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles size={28} className="text-brand-400" />
            </motion.div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-3">Building Your Perfect PC</h2>
        <AnimatePresence mode="wait">
          <motion.p
            key={message || messages[msgIdx]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="text-brand-400 text-sm font-medium mb-8"
          >
            {message || messages[msgIdx]}
          </motion.p>
        </AnimatePresence>

        <div className="flex justify-center gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-brand-500"
              animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>

        <p className="text-dark-600 text-xs mt-6">Usually takes 10–20 seconds</p>
      </div>
    </div>
  );
}

// Error screen
function ErrorScreen({ error, onRetry }: { error: string; onRetry: () => void }) {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mx-auto mb-4 text-2xl">
          ⚠️
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">Something went wrong</h2>
        <p className="text-dark-400 text-sm mb-6 leading-relaxed">{error}</p>
        <Button onClick={onRetry} icon={<RefreshCw size={16} />}>
          Try Again
        </Button>
      </div>
    </div>
  );
}

// Empty state
function EmptyState({ onGenerate }: { onGenerate: () => void }) {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 mx-auto mb-4">
          <Sparkles size={28} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">No Build Generated Yet</h2>
        <p className="text-dark-400 text-sm mb-6">
          Enter your budget and preferences to generate your perfect PC build.
        </p>
        <Button onClick={onGenerate} icon={<Sparkles size={16} />}>
          Generate Build
        </Button>
      </div>
    </div>
  );
}
