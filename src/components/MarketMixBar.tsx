import { useState } from 'react';
import { motion } from 'framer-motion';
import { orbitalEconomy2026 } from '../data/orbitalEconomy2026';
import { formatBillions } from '../lib/utils';

const SEGMENT_COLORS = ['#fbbf24', '#f59e0b', '#d97706'];

export default function MarketMixBar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = orbitalEconomy2026.reduce((s, op) => s + op.investmentBillion, 0);

  return (
    <div className="px-4 pb-3">
      <div className="bg-white border border-slate-200 shadow-sm px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.15em]">
            Capital Allocation by Segment
          </p>
          {hoveredIndex !== null && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[11px] font-semibold text-amber-800"
            >
              {orbitalEconomy2026[hoveredIndex].market} ·{' '}
              {formatBillions(orbitalEconomy2026[hoveredIndex].investmentBillion)}
            </motion.span>
          )}
        </div>
        <div className="flex h-3 rounded-sm overflow-hidden border border-slate-100">
          {orbitalEconomy2026.map((op, i) => {
            const pct = (op.investmentBillion / total) * 100;
            return (
              <motion.div
                key={op.id}
                className="relative cursor-pointer transition-opacity"
                style={{
                  width: `${pct}%`,
                  backgroundColor: SEGMENT_COLORS[i],
                  opacity: hoveredIndex === null || hoveredIndex === i ? 1 : 0.4,
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{ scaleY: 1.3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            );
          })}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
          {orbitalEconomy2026.map((op, i) => (
            <div key={op.id} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: SEGMENT_COLORS[i] }}
              />
              <span className="text-[10px] font-light text-slate-500">{op.operator}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
