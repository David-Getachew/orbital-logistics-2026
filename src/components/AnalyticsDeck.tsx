import FleetComparisonChart from './FleetComparisonChart';
import DeploymentTrajectory from './DeploymentTrajectory';
import LaunchCadenceSimulator from './LaunchCadenceSimulator';
import CapitalEfficiencyPanel from './CapitalEfficiencyPanel';
import OrbitIntelTicker from './OrbitIntelTicker';
import type { OrbitalOperator } from '../data/orbitalEconomy2026';

interface AnalyticsDeckProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
  activeOperator: OrbitalOperator;
}

export default function AnalyticsDeck({
  selectedIndex,
  onSelect,
  activeOperator,
}: AnalyticsDeckProps) {
  return (
    <section className="px-4 pb-4 space-y-3">
      <div className="px-2 pt-2">
        <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em]">
          Sector Intelligence
        </p>
        <h2 className="text-lg font-bold text-slate-900 mt-0.5">
          Deep Analytics & Simulation
        </h2>
        <p className="text-xs font-light text-slate-500 mt-1 max-w-2xl">
          Explore fleet comparisons, deployment trajectories, capital efficiency, and launch
          cadence projections. All widgets sync with your orbital map selection.
        </p>
      </div>

      <OrbitIntelTicker selectedIndex={selectedIndex} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 min-h-[280px]">
        <FleetComparisonChart selectedIndex={selectedIndex} onSelect={onSelect} />
        <DeploymentTrajectory selectedIndex={selectedIndex} onSelect={onSelect} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 min-h-[320px]">
        <LaunchCadenceSimulator
          operator={activeOperator}
          selectedIndex={selectedIndex}
          onSelect={onSelect}
        />
        <CapitalEfficiencyPanel selectedIndex={selectedIndex} onSelect={onSelect} />
      </div>
    </section>
  );
}
