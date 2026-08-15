import React from 'react';
import { motion } from 'framer-motion';
import { getScoreColor, getScoreLabel } from '../../utils/formatters';

interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  showValue?: boolean;
  showLabel?: boolean;
  height?: 'sm' | 'md' | 'lg';
  color?: string;
  delay?: number;
  animated?: boolean;
}

const heightClasses = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-3.5',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  showValue = true,
  showLabel = true,
  height = 'md',
  color,
  delay = 0,
  animated = true,
}) => {
  const gradientClass = color || getScoreColor(value);
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {(showLabel || showValue) && (
        <div className="flex items-center justify-between mb-2">
          {showLabel && label && (
            <span className="text-sm font-medium text-dark-300">{label}</span>
          )}
          {showValue && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">{getScoreLabel(clampedValue)}</span>
              <span className="text-sm font-bold text-white">{clampedValue}</span>
            </div>
          )}
        </div>
      )}
      <div className={`w-full bg-dark-700 rounded-full overflow-hidden ${heightClasses[height]}`}>
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${gradientClass} relative`}
          initial={animated ? { width: 0 } : { width: `${clampedValue}%` }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
        >
          <div className="absolute inset-0 shimmer opacity-50" />
        </motion.div>
      </div>
    </div>
  );
};
