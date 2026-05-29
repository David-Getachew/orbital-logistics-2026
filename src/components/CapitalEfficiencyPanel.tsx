import { useState } from 'react';
import { motion } from 'framer-motion';
import { orbitalEconomy2026 } from '../data/orbitalEconomy2026';
import { formatBillions } from '../lib/utils';

interface CapitalEfficiencyPanelProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function CapitalEfficiencyPanel({
  selectedIndex,
  onSelect,
}: CapitalEfficiencyPanelProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const maxCost = Math.max(...orbitalEconomy2026.map((op) => op.costPerSatMillion));

  return (
    <div className="bg-white border border-slate-200 shadow-sm p-4 h-full flex flex-col">
      <div className="mb-3">
        <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em]">
          Capital Efficiency
        </p>
        <p className="text-[11px] font-light text-slate-400 mt-0.5">
          Investment per satellite · Hover or click to compare
        </p>
      </div>

      <div className="flex-1 space-y-3">
        {orbitalEconomy2026.map((op, i) => {
          const pct = (op.costPerSatMillion / maxCost) * 100;
          const isActive = selectedIndex === i;
          const isHovered = hoveredIndex === i;

          return (
            <button
              key={op.id}
              type="button"
              onClick={() => onSelect(i)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`w-full text-left p-3 border transition-all ${
                isActive
                  ? 'border-amber-400 bg-amber-50/60 shadow-sm'
                  : 'border-slate-100 bg-slate-50/50 hover:border-amber-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-xs font-semibold text-slate-800">{op.operator}</p>
                  <p className="text-[10px] font-light text-slate-400">{op.market}</p>
                </div>
                <div className="text-right">
                  <motion.p
                    animate={{ scale: isHovered || isActive ? 1.05 : 1 }}
                    className="text-lg font-bold text-amber-700 tabular-nums"
                  >
                    ${op.costPerSatMillion.toFixed(2)}M
                  </motion.p>
                  <p className="text-[9px] font-light text-slate-400">per satellite</p>
                </div>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 100, damping: 18 }}
                  className="h-full rounded-full"
                  style={{
                    background: isActive
                      ? 'linear-gradient(to right, #d97706, #f59e0b)'
                      : 'linear-gradient(to right, #fcd34d, #fbbf24)',
                  }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-[9px] font-light text-slate-400">
                  {formatBillions(op.investmentBillion)} total
                </span>
                <span className="text-[9px] font-semibold text-amber-700">
                  {Math.round((op.satsDeployed / op.targetSats) * 100)}% deployed
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
