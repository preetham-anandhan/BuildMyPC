import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BarChart3, Shield, Zap, Globe, Download } from 'lucide-react';

const features = [
  {
    icon: <Sparkles size={22} />,
    title: 'AI-Powered Recommendations',
    description: 'GPT-4 analyzes thousands of components and benchmarks to find the perfect build for your needs.',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
    border: 'border-brand-500/20',
  },
  {
    icon: <BarChart3 size={22} />,
    title: 'Real FPS Estimates',
    description: 'Get accurate FPS predictions for popular games like Cyberpunk 2077, Valorant, CS2, and more.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
  {
    icon: <Shield size={22} />,
    title: 'Compatibility Guaranteed',
    description: 'Every build is checked for component compatibility — no mismatched sockets or incompatible RAM.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: <Zap size={22} />,
    title: 'Budget Optimized',
    description: 'AI maximizes performance per rupee/dollar, squeezing every bit of value from your budget.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  {
    icon: <Globe size={22} />,
    title: 'Multi-Currency Support',
    description: 'Build in INR, USD, or EUR. Get region-aware component pricing for your market.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  {
    icon: <Download size={22} />,
    title: 'Export & Share',
    description: 'Save builds locally, export as PDF, copy to clipboard, or share with a unique URL.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium mb-6">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Everything you need to build{' '}
            <span className="gradient-text">the perfect PC</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            From AI-powered component selection to real-world performance estimates,
            BuildMyPC AI handles every aspect of PC building.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`
                relative p-6 rounded-2xl border backdrop-blur-sm
                bg-dark-800/40 border-white/5
                hover:border-brand-500/20 transition-all duration-300
              `}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center ${feature.color} mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
