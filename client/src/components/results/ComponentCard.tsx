import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { PCComponent } from '../../types';

interface ComponentCardProps {
  name: string;
  component: PCComponent;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  index: number;
  compareComponent?: PCComponent;
  compareMode?: boolean;
}

export const ComponentCard: React.FC<ComponentCardProps> = ({
  name,
  component,
  icon,
  color,
  bgColor,
  borderColor,
  index,
  compareComponent,
  compareMode = false,
}) => {
  const isCheaper = compareMode && compareComponent
    ? component.price < compareComponent.price
    : false;
  const isExpensive = compareMode && compareComponent
    ? component.price > compareComponent.price
    : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      className={`
        relative group bg-dark-800/60 backdrop-blur-xl border rounded-2xl p-5
        transition-all duration-300 overflow-hidden
        ${borderColor} hover:shadow-card-hover
        ${compareMode && isCheaper ? 'ring-1 ring-green-500/40' : ''}
        ${compareMode && isExpensive ? 'ring-1 ring-red-500/30' : ''}
      `}
    >
      {/* Hover glow */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${bgColor} blur-xl`} />

      {/* Compare badge */}
      {compareMode && isCheaper && (
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs font-medium border border-green-500/30">
          Cheaper
        </div>
      )}
      {compareMode && isExpensive && (
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-medium border border-red-500/30">
          Pricier
        </div>
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${bgColor} border ${borderColor} flex items-center justify-center ${color}`}>
            {icon}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-dark-400 uppercase tracking-wide mb-0.5">{name}</p>
            <h3 className="text-sm font-bold text-white leading-snug line-clamp-2">{component.name}</h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-dark-400 leading-relaxed mb-4 line-clamp-2">
          {component.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className={`text-lg font-bold ${color}`}>{component.priceFormatted}</span>
          <a
            href={`https://www.amazon.in/s?k=${encodeURIComponent(component.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-dark-500 hover:text-brand-400 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={11} />
            Search
          </a>
        </div>

        {/* Compare price diff */}
        {compareMode && compareComponent && (
          <div className={`mt-3 pt-3 border-t border-white/5 text-xs font-medium ${isCheaper ? 'text-green-400' : isExpensive ? 'text-red-400' : 'text-dark-500'}`}>
            {isCheaper && `Saves ${Math.abs(component.price - compareComponent.price).toLocaleString()}`}
            {isExpensive && `Costs ${Math.abs(component.price - compareComponent.price).toLocaleString()} more`}
            {!isCheaper && !isExpensive && 'Same price'}
          </div>
        )}
      </div>
    </motion.div>
  );
};
