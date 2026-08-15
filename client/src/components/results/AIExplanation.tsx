import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, AlertTriangle, TrendingUp,
  ChevronDown, ChevronUp, Lightbulb, ThumbsUp
} from 'lucide-react';
import type { PCBuild } from '../../types';

interface AIExplanationProps {
  build: PCBuild;
}

function Section({
  icon, title, color, children, defaultOpen = true
}: {
  icon: React.ReactNode;
  title: string;
  color: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-white/5 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 bg-dark-700/30 hover:bg-dark-700/50 transition-colors"
      >
        <div className={`flex items-center gap-2 font-semibold text-sm ${color}`}>
          {icon}
          <span className="text-white">{title}</span>
        </div>
        {open ? <ChevronUp size={16} className="text-dark-500" /> : <ChevronDown size={16} className="text-dark-500" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const AIExplanation: React.FC<AIExplanationProps> = ({ build }) => {
  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-brand-500 rounded-full" />
        Why This Build?
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 space-y-4"
      >
        {/* AI Reasoning */}
        <Section
          icon={<Sparkles size={16} />}
          title="AI Reasoning"
          color="text-brand-400"
          defaultOpen
        >
          <p className="text-dark-300 text-sm leading-relaxed">{build.reasoning}</p>
        </Section>

        {/* Warnings */}
        {build.warnings.length > 0 && (
          <Section
            icon={<AlertTriangle size={16} />}
            title="Warnings & Bottlenecks"
            color="text-yellow-400"
            defaultOpen
          >
            <ul className="space-y-2">
              {build.warnings.map((w, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-dark-300">
                  <AlertTriangle size={13} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                  {w}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* Upgrade Suggestions */}
        {build.upgradeSuggestions.length > 0 && (
          <Section
            icon={<TrendingUp size={16} />}
            title="Upgrade Path"
            color="text-green-400"
            defaultOpen
          >
            <ul className="space-y-2">
              {build.upgradeSuggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-dark-300">
                  <TrendingUp size={13} className="text-green-500 flex-shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* AI Tips */}
        {build.aiTips && build.aiTips.length > 0 && (
          <Section
            icon={<Lightbulb size={16} />}
            title="Pro Tips"
            color="text-purple-400"
            defaultOpen={false}
          >
            <ul className="space-y-2">
              {build.aiTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-dark-300">
                  <ThumbsUp size={13} className="text-purple-400 flex-shrink-0 mt-0.5" />
                  {tip}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* Build stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          {build.noiseLevel && (
            <div className="p-3 rounded-xl bg-dark-700/30 border border-white/5 text-center">
              <p className="text-xs text-dark-500 mb-1">Noise Level</p>
              <p className="text-sm font-semibold text-white">{build.noiseLevel}</p>
            </div>
          )}
          {build.thermalRating && (
            <div className="p-3 rounded-xl bg-dark-700/30 border border-white/5 text-center">
              <p className="text-xs text-dark-500 mb-1">Thermal Rating</p>
              <p className="text-sm font-semibold text-white">{build.thermalRating}</p>
            </div>
          )}
          {build.upgradeScore !== undefined && (
            <div className="p-3 rounded-xl bg-dark-700/30 border border-white/5 text-center">
              <p className="text-xs text-dark-500 mb-1">Upgrade Score</p>
              <p className="text-sm font-semibold text-green-400">{build.upgradeScore}/100</p>
            </div>
          )}
          {build.estimatedPowerConsumption && (
            <div className="p-3 rounded-xl bg-dark-700/30 border border-white/5 text-center">
              <p className="text-xs text-dark-500 mb-1">TDP</p>
              <p className="text-sm font-semibold text-orange-400">{build.estimatedPowerConsumption}W</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
