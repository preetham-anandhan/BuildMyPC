import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Monitor, CircuitBoard, MemoryStick, HardDrive, Zap, Box, Fan } from 'lucide-react';
import { ComponentCard } from './ComponentCard';
import type { PCBuild } from '../../types';

interface ComponentsGridProps {
  build: PCBuild;
  compareBuild?: PCBuild | null;
  compareMode?: boolean;
}

const componentConfig = [
  {
    key: 'CPU' as const,
    icon: <Cpu size={18} />,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
  },
  {
    key: 'GPU' as const,
    icon: <Monitor size={18} />,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20',
  },
  {
    key: 'Motherboard' as const,
    icon: <CircuitBoard size={18} />,
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
  },
  {
    key: 'RAM' as const,
    icon: <MemoryStick size={18} />,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
  },
  {
    key: 'Storage' as const,
    icon: <HardDrive size={18} />,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/20',
  },
  {
    key: 'PSU' as const,
    icon: <Zap size={18} />,
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/20',
  },
  {
    key: 'Cabinet' as const,
    icon: <Box size={18} />,
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/20',
  },
  {
    key: 'CPU Cooler' as const,
    icon: <Fan size={18} />,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/20',
  },
];

export const ComponentsGrid: React.FC<ComponentsGridProps> = ({
  build,
  compareBuild,
  compareMode = false,
}) => {
  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-brand-500 rounded-full" />
        Components
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {componentConfig.map((cfg, idx) => {
          const component = build[cfg.key];
          const compareComponent = compareBuild ? compareBuild[cfg.key] : undefined;

          if (!component) return null;

          return (
            <ComponentCard
              key={cfg.key}
              name={cfg.key}
              component={component}
              icon={cfg.icon}
              color={cfg.color}
              bgColor={cfg.bgColor}
              borderColor={cfg.borderColor}
              index={idx}
              compareComponent={compareComponent}
              compareMode={compareMode}
            />
          );
        })}
      </div>
    </div>
  );
};
