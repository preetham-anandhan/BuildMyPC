import React from 'react';
import { motion } from 'framer-motion';

interface FloatingCardProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  x: number;
  y: number;
  delay?: number;
  className?: string;
}

export const FloatingCard: React.FC<FloatingCardProps> = ({
  icon,
  label,
  value,
  x,
  y,
  delay = 0,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -12, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: {
          duration: 3 + delay,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay,
        },
      }}
      style={{ left: `${x}%`, top: `${y}%` }}
      className={`
        absolute hidden lg:flex items-center gap-3
        bg-dark-800/80 backdrop-blur-xl border border-white/10
        rounded-2xl px-4 py-3 shadow-card
        ${className}
      `}
    >
      <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-brand-600/20 flex items-center justify-center text-brand-400">
        {icon}
      </div>
      <div>
        <p className="text-xs text-dark-400 font-medium">{label}</p>
        {value && <p className="text-sm text-white font-semibold">{value}</p>}
      </div>
    </motion.div>
  );
};
