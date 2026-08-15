import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Cpu, HardDrive, Zap, Monitor, MemoryStick,
  Sparkles, Play, ChevronDown,
  Fan
} from 'lucide-react';
import { Button } from '../ui/Button';
import { FloatingCard } from './FloatingCard';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  const floatingCards = [
    { icon: <Cpu size={18} />, label: 'Best CPU', value: 'Ryzen 7 7700X', x: 4, y: 15, delay: 0.2 },
    { icon: <Monitor size={18} />, label: 'Gaming FPS', value: '144+ FPS', x: 75, y: 12, delay: 0.5 },
    { icon: <HardDrive size={18} />, label: 'NVMe SSD', value: '1TB Gen4', x: 6, y: 62, delay: 0.8 },
    { icon: <Zap size={18} />, label: 'Power Draw', value: '350W TDP', x: 76, y: 58, delay: 0.3 },
    { icon: <MemoryStick size={18} />, label: 'RAM', value: '32GB DDR5', x: 78, y: 80, delay: 0.7 },
    { icon: <Fan size={18} />, label: 'Temps', value: '65°C avg', x: 2, y: 83, delay: 1.0 },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-dark-950">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-[#0d1b3e] to-dark-950" />

        {/* Animated glow orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px]"
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Radial fade overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-dark-950/80" />
      </div>

      {/* Floating component cards */}
      {floatingCards.map((card) => (
        <FloatingCard key={card.label} {...card} />
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium mb-8"
        >
          <Sparkles size={14} className="text-brand-400" />
          Powered by GPT-4 AI
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-6"
        >
          Build the{' '}
          <span className="bg-gradient-to-r from-brand-400 via-blue-300 to-purple-400 bg-clip-text text-transparent text-glow">
            Best PC
          </span>
          <br />
          Within Your Budget
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          AI generates optimized gaming and productivity PC builds in seconds.
          Enter your budget, select your preferences, and get a perfect build — instantly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="xl"
            icon={<Sparkles size={20} />}
            onClick={() => navigate('/build')}
            className="w-full sm:w-auto"
          >
            Generate Build
          </Button>
          <Button
            variant="secondary"
            size="xl"
            icon={<Play size={18} />}
            onClick={() => navigate('/demo')}
            className="w-full sm:w-auto"
          >
            See Demo
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center"
        >
          {[
            { value: '10,000+', label: 'Builds Generated' },
            { value: '< 15s', label: 'Generation Time' },
            { value: '95%', label: 'User Satisfaction' },
            { value: 'GPT-4o', label: 'AI Model' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-dark-500 mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-dark-500"
      >
        <span className="text-xs">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
};
