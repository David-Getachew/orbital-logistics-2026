import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import {
  activeOperators,
  totalDeployed,
  totalInvestment,
  totalTarget,
} from '../data/orbitalEconomy2026';
import { formatBillions, formatNumber } from '../lib/utils';

function AnimatedCounter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const spring = useSpring(0, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString('en-US'),
  );
  const [text, setText] = useState('0');

  useEffect(() => {
    spring.set(value);
    return display.on('change', (v) => setText(v));
  }, [value, spring, display]);

  return <span>{text}</span>;
}

const KPI_ITEMS = [
  {
    label: 'Satellites Deployed',
    value: totalDeployed,
    format: 'number' as const,
    suffix: '',
  },
  {
    label: 'Fleet Target',
    value: totalTarget,
    format: 'number' as const,
    suffix: '',
  },
  {
    label: 'Aggregate Investment',
    value: totalInvestment,
    format: 'currency' as const,
    suffix: 'B',
  },
  {
    label: 'Active Operators',
    value: activeOperators,
    format: 'number' as const,
    suffix: '',
  },
];

export default function EconomyKPIStrip() {
  return (
    <div className="px-4 pb-3">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {KPI_ITEMS.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
            className="bg-white border border-slate-200 shadow-sm px-4 py-3 relative overflow-hidden group hover:border-amber-200 transition-colors"
          >
            <div className="absolute bottom-0 left-0 right-0 h-0.5 gold-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.15em] mb-1">
              {item.label}
            </p>
            <p className="text-2xl font-bold text-amber-700 tabular-nums">
              {item.format === 'currency' ? (
                <>
                  $<AnimatedCounter value={item.value} decimals={1} />
                  {item.suffix}
                </>
              ) : (
                <>
                  <AnimatedCounter value={item.value} />
                  {item.suffix}
                </>
              )}
            </p>
            <p className="text-[10px] font-light text-slate-400 mt-0.5">
              {item.format === 'number' && item.label !== 'Active Operators'
                ? `${formatNumber(item.value)} units tracked`
                : item.label === 'Active Operators'
                  ? 'Commercial LEO programs'
                  : `${formatBillions(item.value)} capital deployed`}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
