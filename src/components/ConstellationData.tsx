import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import {
  RadialBar,
  RadialBarChart,
  PolarAngleAxis,
  Tooltip,
} from 'recharts';
import {
  deploymentPct,
  orbitalEconomy2026,
  type OrbitalOperator,
} from '../data/orbitalEconomy2026';
import { formatBillions, formatNumber } from '../lib/utils';
import OperatorsTable from './OperatorsTable';
import StatusBadge from './StatusBadge';

interface ConstellationDataProps {
  operator: OrbitalOperator;
  selectedIndex: number;
  onSelect: (index: number) => void;
}

const ConstellationData = forwardRef<HTMLDivElement, ConstellationDataProps>(
  function ConstellationData({ operator, selectedIndex, onSelect }, ref) {
    const pct = deploymentPct(operator);
    const remaining = operator.targetSats - operator.satsDeployed;

    const chartData = [
      { name: 'Deployed', value: operator.satsDeployed, fill: '#d97706' },
      { name: 'Remaining', value: remaining, fill: '#fef3c7' },
    ];

    return (
      <div className="h-full flex flex-col gap-3">
        <motion.div
          ref={ref}
          key={operator.id}
          initial={{ opacity: 0, x: 24, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="bg-white border border-slate-200 shadow-sm p-5 flex-shrink-0"
          data-card-anchor
        >
          <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em] mb-1">
            Constellation Intel
          </p>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">
            {operator.operator}
          </h2>
          <p className="text-sm font-light text-slate-500 mt-1">{operator.market}</p>

          <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-slate-100">
            <div>
              <p className="text-[10px] font-light text-slate-400 uppercase tracking-wide">
                Investment
              </p>
              <p className="text-lg font-bold text-amber-700">
                {formatBillions(operator.investmentBillion)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-light text-slate-400 uppercase tracking-wide">
                Status
              </p>
              <StatusBadge status={operator.status} className="mt-0.5" />
            </div>
          </div>

          <p className="text-3xl font-bold text-amber-700 mt-4 tabular-nums">
            {formatNumber(operator.satsDeployed)}
            <span className="text-lg font-light text-slate-400 mx-1">/</span>
            {formatNumber(operator.targetSats)}
            <span className="text-sm font-light text-slate-500 ml-2">satellites</span>
          </p>

          <div className="relative flex justify-center mt-2">
            <RadialBarChart
              width={240}
              height={240}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="90%"
              barSize={14}
              data={chartData}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, operator.targetSats]}
                tick={false}
                axisLine={false}
              />
              <RadialBar
                background={{ fill: '#f8fafc' }}
                dataKey="value"
                cornerRadius={6}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #fcd34d',
                  borderRadius: '4px',
                  fontSize: '11px',
                  color: '#334155',
                }}
                formatter={(value, name) => [
                  formatNumber(Number(value ?? 0)),
                  String(name ?? ''),
                ]}
              />
            </RadialBarChart>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-3xl font-bold text-amber-700">{pct}%</p>
                <p className="text-[10px] font-light text-slate-400 uppercase tracking-wide">
                  Deployed
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex-1 min-h-0 bg-white border border-slate-200 shadow-sm overflow-hidden">
          <OperatorsTable
            operators={orbitalEconomy2026}
            selectedIndex={selectedIndex}
            onSelect={onSelect}
          />
        </div>
      </div>
    );
  },
);

export default ConstellationData;
