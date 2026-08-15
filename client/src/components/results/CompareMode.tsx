import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitCompare, Sparkles, X, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { ComponentsGrid } from './ComponentsGrid';
import {
  requestBuild,
  setCompareBuild,
  setCurrentBuild,
  getState,
} from '../../store/buildStore';
import type { PCBuild, BuildFormData } from '../../types';

interface CompareModeProps {
  currentBuild: PCBuild;
  currentFormData: BuildFormData;
  compareBuild: PCBuild | null;
}

export const CompareMode: React.FC<CompareModeProps> = ({
  currentBuild,
  currentFormData,
  compareBuild,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [altBudget, setAltBudget] = useState<number>(
    Math.round(currentFormData.budget * 1.3)
  );

  async function generateAlternative() {
    setIsGenerating(true);
    setError(null);
    try {
      const altFormData: BuildFormData = {
        ...currentFormData,
        budget: altBudget,
      };
      // Store current build to restore after
      const originalBuild = currentBuild;
      const originalFormData = currentFormData;

      await requestBuild(altFormData, (msg) => setLoadingMsg(msg));

      // The requestBuild will set currentBuild in store to the new build
      const state = getState();
      if (state.currentBuild) {
        setCompareBuild(state.currentBuild);
        // Restore the original build as current
        setCurrentBuild(originalBuild, originalFormData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate alternative build');
    } finally {
      setIsGenerating(false);
    }
  }

  function clearCompare() {
    setCompareBuild(null);
    setShowForm(false);
  }

  const priceDiff = compareBuild
    ? compareBuild.estimatedTotalCost - currentBuild.estimatedTotalCost
    : 0;

  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-cyan-500 rounded-full" />
        Compare Builds
      </motion.h2>

      {!compareBuild ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 mx-auto mb-4">
            <GitCompare size={28} />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Compare with Another Build</h3>
          <p className="text-dark-400 text-sm mb-6">
            Generate an alternative build with a different budget to compare side by side.
          </p>

          {!showForm ? (
            <Button
              icon={<Plus size={18} />}
              onClick={() => setShowForm(true)}
            >
              Generate Alternative Build
            </Button>
          ) : (
            <div className="max-w-sm mx-auto space-y-4">
              <div className="space-y-2 text-left">
                <label className="text-sm text-dark-400">Alternative Budget ({currentFormData.currency})</label>
                <input
                  type="number"
                  value={altBudget}
                  onChange={(e) => setAltBudget(Number(e.target.value))}
                  className="input-field"
                  placeholder="Enter budget"
                />
              </div>
              {error && (
                <p className="text-red-400 text-sm">{error}</p>
              )}
              <div className="flex gap-3">
                <Button
                  icon={<Sparkles size={16} />}
                  loading={isGenerating}
                  onClick={generateAlternative}
                  className="flex-1"
                >
                  {isGenerating ? loadingMsg || 'Generating...' : 'Generate'}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Compare header */}
          <div className="glass-card p-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-dark-400 mb-1">Build A (Current)</p>
                  <p className="text-xl font-black text-white">{currentBuild.estimatedTotalCostFormatted}</p>
                </div>
                <div>
                  <p className="text-xs text-dark-400 mb-1">Build B (Alternative)</p>
                  <p className="text-xl font-black text-white">{compareBuild.estimatedTotalCostFormatted}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className={`px-4 py-2 rounded-xl text-sm font-bold border ${
                  priceDiff > 0
                    ? 'text-red-400 bg-red-500/10 border-red-500/20'
                    : priceDiff < 0
                    ? 'text-green-400 bg-green-500/10 border-green-500/20'
                    : 'text-dark-400 bg-dark-700/30 border-white/5'
                }`}>
                  {priceDiff > 0 ? `Build B costs ${Math.abs(priceDiff).toLocaleString()} more` :
                   priceDiff < 0 ? `Build B saves ${Math.abs(priceDiff).toLocaleString()}` :
                   'Same price'}
                </div>
                <button
                  onClick={clearCompare}
                  className="p-2 rounded-lg text-dark-500 hover:text-white hover:bg-dark-700/50 transition-all"
                  aria-label="Close compare"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Side-by-side labels */}
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="py-3 rounded-xl bg-brand-500/10 border border-brand-500/20">
              <p className="text-sm font-bold text-brand-400">Build A — Current</p>
              <p className="text-xs text-dark-400">{currentBuild.estimatedTotalCostFormatted}</p>
            </div>
            <div className="py-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
              <p className="text-sm font-bold text-purple-400">Build B — Alternative</p>
              <p className="text-xs text-dark-400">{compareBuild.estimatedTotalCostFormatted}</p>
            </div>
          </div>

          {/* Build A components with compare */}
          <div>
            <p className="text-sm font-semibold text-brand-400 mb-3">Build A Components</p>
            <ComponentsGrid build={currentBuild} compareBuild={compareBuild} compareMode />
          </div>

          <div>
            <p className="text-sm font-semibold text-purple-400 mb-3">Build B Components</p>
            <ComponentsGrid build={compareBuild} compareBuild={currentBuild} compareMode />
          </div>
        </motion.div>
      )}
    </div>
  );
};
