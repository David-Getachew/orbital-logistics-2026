import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { deploymentTrajectory, orbitalEconomy2026, shortName } from '../data/orbitalEconomy2026';
import { formatNumber } from '../lib/utils';

const OPERATOR_KEYS = ['starlink', 'kuiper', 'clearspace'] as const;
const COLORS = ['#d97706', '#f59e0b', '#fbbf24'];

interface DeploymentTrajectoryProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function DeploymentTrajectory({
  selectedIndex,
  onSelect,
}: DeploymentTrajectoryProps) {
  const [visible, setVisible] = useState<boolean[]>([true, true, true]);

  const toggle = (i: number) => {
    setVisible((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  };

  return (
    <div className="bg-white border border-slate-200 shadow-sm p-4 h-full flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em]">
            Deployment Trajectory
          </p>
          <p className="text-[11px] font-light text-slate-400 mt-0.5">
            Toggle operators · Click legend to sync selection
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {orbitalEconomy2026.map((op, i) => (
          <div key={op.id} className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => {
                onSelect(i);
                if (!visible[i]) toggle(i);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold border transition-all ${
                selectedIndex === i
                  ? 'bg-amber-50 border-amber-400 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-amber-200'
              } ${!visible[i] ? 'opacity-40' : ''}`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: COLORS[i] }}
              />
              {shortName(op)}
            </button>
            <button
              type="button"
              onClick={() => toggle(i)}
              className="px-1 py-1 text-[10px] text-slate-300 hover:text-amber-600"
              aria-label={`Toggle ${shortName(op)} visibility`}
            >
              {visible[i] ? '●' : '○'}
            </button>
          </div>
        ))}
      </div>

      <div className="flex-1 min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={deploymentTrajectory} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="period"
              tick={{ fontSize: 9, fill: '#64748b' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #fcd34d',
                borderRadius: '4px',
                fontSize: '11px',
                color: '#334155',
              }}
              formatter={(value, name) => [formatNumber(Number(value ?? 0)), String(name)]}
            />
            {OPERATOR_KEYS.map((key, i) =>
              visible[i] ? (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={orbitalEconomy2026[i].operator}
                  stroke={COLORS[i]}
                  fill={COLORS[i]}
                  fillOpacity={selectedIndex === i ? 0.25 : 0.1}
                  strokeWidth={selectedIndex === i ? 2.5 : 1.5}
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: COLORS[i],
                    stroke: '#fff',
                    strokeWidth: 2,
                    onClick: () => onSelect(i),
                  }}
                />
              ) : null,
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={selectedIndex}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="text-[11px] font-light text-slate-500 mt-2 pt-2 border-t border-slate-100"
        >
          <span className="font-semibold text-amber-700">
            {orbitalEconomy2026[selectedIndex].operator}
          </span>{' '}
          — {formatNumber(orbitalEconomy2026[selectedIndex].satsDeployed)} satellites deployed
          as of Q1 2026
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
