import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { marketSegments, orbitalEconomy2026 } from '../data/orbitalEconomy2026';

const TICKER_EVENTS = [
  { tag: 'LAUNCH', text: 'Starlink Group 12-8 — 23 sats to LEO', time: '2h ago' },
  { tag: 'DEPLOY', text: 'Kuiper Protoflight-4 enters commissioning', time: '6h ago' },
  { tag: 'CAPTURE', text: 'ClearSpace validates debris rendezvous protocol', time: '1d ago' },
  { tag: 'FUNDING', text: '$1.2B ISAM servicing round closes', time: '2d ago' },
  { tag: 'REG', text: 'FCC approves Gen3 Starlink frequency allocation', time: '3d ago' },
  { tag: 'LAUNCH', text: 'Kuiper Atlas V rideshare — 2 sats deployed', time: '4d ago' },
];

interface OrbitIntelTickerProps {
  selectedIndex: number;
}

export default function OrbitIntelTicker({ selectedIndex }: OrbitIntelTickerProps) {
  const [activeEvent, setActiveEvent] = useState(0);
  const operator = orbitalEconomy2026[selectedIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveEvent((prev) => (prev + 1) % TICKER_EVENTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/3 p-4 border-b lg:border-b-0 lg:border-r border-slate-100">
          <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em] mb-2">
            Live Orbit Intel
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            >
              <span className="inline-block text-[9px] font-bold text-amber-800 bg-amber-100 border border-amber-200 px-2 py-0.5 mb-1.5">
                {TICKER_EVENTS[activeEvent].tag}
              </span>
              <p className="text-sm font-semibold text-slate-800 leading-snug">
                {TICKER_EVENTS[activeEvent].text}
              </p>
              <p className="text-[10px] font-light text-slate-400 mt-1">
                {TICKER_EVENTS[activeEvent].time}
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="flex gap-1 mt-3">
            {TICKER_EVENTS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveEvent(i)}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  activeEvent === i ? 'bg-amber-500' : 'bg-slate-200 hover:bg-amber-200'
                }`}
                aria-label={`Event ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="lg:w-1/3 p-4 border-b lg:border-b-0 lg:border-r border-slate-100">
          <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em] mb-2">
            Market Segment Mix
          </p>
          <div className="space-y-2">
            {marketSegments.map((seg) => (
              <div key={seg.id}>
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="font-light text-slate-500">{seg.label}</span>
                  <span className="font-semibold text-amber-700">{seg.share}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${seg.share}%` }}
                    transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: seg.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/3 p-4">
          <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em] mb-2">
            Selected Operator Pulse
          </p>
          <motion.div
            key={operator.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-50 border border-slate-100 p-3"
          >
            <p className="text-xs font-bold text-slate-800">{operator.operator}</p>
            <p className="text-[10px] font-light text-slate-400 mt-0.5">{operator.status}</p>
            <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-200">
              <div>
                <p className="text-[9px] font-light text-slate-400">Launches/mo</p>
                <p className="text-sm font-bold text-amber-700">{operator.launchesPerMonth}</p>
              </div>
              <div>
                <p className="text-[9px] font-light text-slate-400">$/Sat</p>
                <p className="text-sm font-bold text-amber-700">
                  ${operator.costPerSatMillion.toFixed(1)}M
                </p>
              </div>
              <div>
                <p className="text-[9px] font-light text-slate-400">Orbit</p>
                <p className="text-sm font-bold text-amber-700">{operator.orbitRing}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
