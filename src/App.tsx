import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { orbitalEconomy2026 } from './data/orbitalEconomy2026';
import AnalyticsDeck from './components/AnalyticsDeck';
import ConnectionBeam from './components/ConnectionBeam';
import ConstellationData from './components/ConstellationData';
import EconomyKPIStrip from './components/EconomyKPIStrip';
import MarketMixBar from './components/MarketMixBar';
import OrbitalRings from './components/OrbitalRings';

export default function App() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeOperator = orbitalEconomy2026[selectedIndex];

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);

  return (
    <div className="bg-slate-50 text-slate-800 font-sans min-h-screen">
      <header className="px-6 pt-5 pb-3 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em] mb-1">
            2026 LEO Space Economy
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
            Orbital Logistics
          </h1>
          <p className="text-sm font-light text-slate-500 mt-1 max-w-xl">
            Interactive topology of commercial satellite constellations, fleet deployment
            progress, and capital allocation across the low Earth orbit economy.
          </p>
        </div>
        <Link
          to="/docs"
          className="shrink-0 gold-gradient text-white text-xs font-semibold px-4 py-2.5 rounded-sm shadow-sm hover:opacity-90 transition-opacity ring-offset-2 hover:ring-2 hover:ring-amber-500"
        >
          How It Works →
        </Link>
      </header>

      <EconomyKPIStrip />
      <MarketMixBar />

      <div
        ref={stageRef}
        className="relative flex flex-col lg:flex-row gap-3 px-4 pb-3"
        style={{ minHeight: 'calc(100vh - 380px)' }}
      >
        <ConnectionBeam
          containerRef={stageRef}
          nodeRefs={nodeRefs}
          cardRef={cardRef}
          selectedIndex={selectedIndex}
        />

        <div className="lg:w-[58%] min-h-[400px] bg-white border border-slate-200 shadow-sm">
          <OrbitalRings
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
            nodeRefs={nodeRefs}
          />
        </div>

        <div className="lg:w-[42%] min-h-[400px]">
          <ConstellationData
            ref={cardRef}
            operator={activeOperator}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
          />
        </div>
      </div>

      <AnalyticsDeck
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
        activeOperator={activeOperator}
      />

      <footer className="px-6 py-3 text-center text-[10px] text-slate-400 border-t border-slate-200">
        Orbital Logistics · Portfolio Infographic · Data embedded locally · No external APIs
      </footer>
    </div>
  );
}
