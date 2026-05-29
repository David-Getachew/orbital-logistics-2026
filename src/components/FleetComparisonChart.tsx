import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { orbitalEconomy2026, shortName } from '../data/orbitalEconomy2026';
import { formatNumber } from '../lib/utils';

interface FleetComparisonChartProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function FleetComparisonChart({
  selectedIndex,
  onSelect,
}: FleetComparisonChartProps) {
  const chartData = orbitalEconomy2026.map((op, i) => ({
    index: i,
    name: shortName(op),
    deployed: op.satsDeployed,
    remaining: op.targetSats - op.satsDeployed,
    target: op.targetSats,
  }));

  return (
    <div className="bg-white border border-slate-200 shadow-sm p-4 h-full flex flex-col">
      <div className="mb-3">
        <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em]">
          Fleet Comparison
        </p>
        <p className="text-[11px] font-light text-slate-400 mt-0.5">
          Click a bar to highlight an operator on the orbital map
        </p>
      </div>
      <div className="flex-1 min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={4} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 10, fill: '#64748b' }}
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
              cursor={{ fill: '#fffbeb' }}
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #fcd34d',
                borderRadius: '4px',
                fontSize: '11px',
                color: '#334155',
              }}
              formatter={(value, name) => [
                formatNumber(Number(value ?? 0)),
                name === 'deployed' ? 'Deployed' : 'Remaining',
              ]}
            />
            <Bar
              dataKey="deployed"
              stackId="fleet"
              radius={[0, 0, 0, 0]}
              onClick={(_, i) => onSelect(i)}
              className="cursor-pointer"
            >
              {chartData.map((entry, i) => (
                <Cell
                  key={entry.name}
                  fill={selectedIndex === i ? '#d97706' : '#f59e0b'}
                  opacity={selectedIndex === i ? 1 : 0.75}
                />
              ))}
            </Bar>
            <Bar
              dataKey="remaining"
              stackId="fleet"
              radius={[4, 4, 0, 0]}
              onClick={(_, i) => onSelect(i)}
              className="cursor-pointer"
            >
              {chartData.map((entry, i) => (
                <Cell
                  key={entry.name}
                  fill={selectedIndex === i ? '#fef3c7' : '#f8fafc'}
                  stroke={selectedIndex === i ? '#fcd34d' : '#e2e8f0'}
                  strokeWidth={1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-amber-600" />
          <span className="text-[10px] font-light text-slate-500">Deployed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-amber-100 border border-amber-200" />
          <span className="text-[10px] font-light text-slate-500">Remaining capacity</span>
        </div>
      </div>
    </div>
  );
}
