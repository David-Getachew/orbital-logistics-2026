import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  monthsToTarget,
  orbitalEconomy2026,
  type OrbitalOperator,
} from '../data/orbitalEconomy2026';
import { formatNumber } from '../lib/utils';

interface LaunchCadenceSimulatorProps {
  operator: OrbitalOperator;
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function LaunchCadenceSimulator({
  operator,
  selectedIndex,
  onSelect,
}: LaunchCadenceSimulatorProps) {
  const [cadence, setCadence] = useState(operator.launchesPerMonth);

  useEffect(() => {
    setCadence(operator.launchesPerMonth);
  }, [operator.id, operator.launchesPerMonth]);

  const months = monthsToTarget(operator, cadence);
  const remaining = operator.targetSats - operator.satsDeployed;
  const satsPerLaunch =
    operator.id === 'clearspace' ? 1 : operator.id === 'kuiper' ? 2 : 23;

  return (
    <div className="bg-white border border-slate-200 shadow-sm p-4 h-full flex flex-col">
      <div className="mb-3">
        <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em]">
          Launch Cadence Simulator
        </p>
        <p className="text-[11px] font-light text-slate-400 mt-0.5">
          Drag slider to model time-to-full-deployment
        </p>
      </div>

      <div className="flex gap-2 mb-4">
        {orbitalEconomy2026.map((op, i) => (
          <button
            key={op.id}
            type="button"
            onClick={() => {
              onSelect(i);
              setCadence(op.launchesPerMonth);
            }}
            className={`flex-1 py-1.5 text-[10px] font-semibold border transition-all ${
              selectedIndex === i
                ? 'gold-gradient text-white border-transparent shadow-sm'
                : 'bg-white border-slate-200 text-slate-500 hover:border-amber-200'
            }`}
          >
            {op.id === 'starlink' ? 'Starlink' : op.id === 'kuiper' ? 'Kuiper' : 'ClearSpace'}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="mb-4">
          <div className="flex justify-between items-baseline mb-2">
            <label htmlFor="cadence-slider" className="text-xs font-light text-slate-500">
              Launches per month
            </label>
            <motion.span
              key={cadence}
              initial={{ scale: 1.2, color: '#d97706' }}
              animate={{ scale: 1, color: '#b45309' }}
              className="text-2xl font-bold tabular-nums"
            >
              {cadence}
            </motion.span>
          </div>
          <input
            id="cadence-slider"
            type="range"
            min={1}
            max={operator.id === 'clearspace' ? 6 : operator.id === 'kuiper' ? 30 : 60}
            value={cadence}
            onChange={(e) => setCadence(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-amber-600 bg-amber-100"
          />
          <div className="flex justify-between text-[9px] font-light text-slate-400 mt-1">
            <span>Conservative</span>
            <span>Aggressive</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 border border-slate-100 p-3">
            <p className="text-[10px] font-light text-slate-400 uppercase tracking-wide">
              Remaining Fleet
            </p>
            <p className="text-xl font-bold text-amber-700 tabular-nums">
              {formatNumber(remaining)}
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-100 p-3">
            <p className="text-[10px] font-light text-slate-400 uppercase tracking-wide">
              Est. Months to Target
            </p>
            <p className="text-xl font-bold text-amber-700 tabular-nums">
              {months === Infinity ? '—' : months}
            </p>
          </div>
        </div>

        <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden relative">
          <motion.div
            key={`${operator.id}-base`}
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min(100, (operator.satsDeployed / operator.targetSats) * 100)}%`,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="h-full gold-gradient rounded-full absolute left-0 top-0"
          />
          <motion.div
            key={`${operator.id}-${cadence}-proj`}
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min(100, ((operator.satsDeployed + cadence * satsPerLaunch * 6) / operator.targetSats) * 100)}%`,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.1 }}
            className="h-full rounded-full absolute left-0 top-0 opacity-35"
            style={{ background: 'linear-gradient(to right, #fbbf24, #fef3c7)' }}
          />
        </div>
        <p className="text-[10px] font-light text-slate-400 mt-1.5">
          Gold overlay projects +6 months at current cadence ({satsPerLaunch} sats/launch)
        </p>
      </div>
    </div>
  );
}
