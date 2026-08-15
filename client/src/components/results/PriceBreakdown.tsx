import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import type { PCBuild } from '../../types';
import { getBuildComponentPrices } from '../../utils/formatters';

interface PriceBreakdownProps {
  build: PCBuild;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: { name: string; price: number; color: string; percentage: number } }>;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-dark-800 border border-white/10 rounded-xl px-4 py-3 shadow-xl">
        <p className="text-white font-semibold text-sm">{data.name}</p>
        <p className="text-dark-300 text-xs mt-1">{data.price.toLocaleString()}</p>
        <p className="text-brand-400 text-xs font-medium">{data.percentage.toFixed(1)}%</p>
      </div>
    );
  }
  return null;
};

export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({ build }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const components = getBuildComponentPrices(build);
  const total = components.reduce((sum, c) => sum + c.price, 0);
  const remaining = Math.max(0, build.estimatedTotalCost - total);

  const chartData = components.map((c) => ({
    name: c.name,
    price: c.price,
    color: c.color,
    percentage: total > 0 ? (c.price / build.estimatedTotalCost) * 100 : 0,
  }));

  if (remaining > 0) {
    chartData.push({
      name: 'Other / Tax',
      price: remaining,
      color: '#475569',
      percentage: (remaining / build.estimatedTotalCost) * 100,
    });
  }

  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-green-500 rounded-full" />
        Price Breakdown
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Pie Chart */}
          <div className="w-full lg:w-72 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="price"
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      opacity={activeIndex === null || activeIndex === index ? 1 : 0.4}
                      stroke="transparent"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend + Table */}
          <div className="flex-1 w-full">
            <div className="space-y-3">
              {chartData.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${activeIndex === i ? 'bg-dark-700/50' : 'hover:bg-dark-700/30'}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-dark-300 flex-1 font-medium">{item.name}</span>
                  <span className="text-sm text-white font-semibold">
                    {build.currency === 'INR' ? '₹' : build.currency === 'USD' ? '$' : '€'}
                    {item.price.toLocaleString()}
                  </span>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${item.color}20`, color: item.color }}
                  >
                    {item.percentage.toFixed(1)}%
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-dark-400 font-medium">Total Build Cost</span>
              <span className="text-xl font-black text-white">{build.estimatedTotalCostFormatted}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
