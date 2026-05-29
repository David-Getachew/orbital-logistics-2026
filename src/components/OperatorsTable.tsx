import type { OrbitalOperator } from '../data/orbitalEconomy2026';
import { formatBillions, formatNumber } from '../lib/utils';
import StatusBadge from './StatusBadge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface OperatorsTableProps {
  operators: OrbitalOperator[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function OperatorsTable({
  operators,
  selectedIndex,
  onSelect,
}: OperatorsTableProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-3 pb-2 border-b border-slate-100">
        <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em]">
          Operator Registry
        </p>
        <p className="text-[11px] font-light text-slate-400 mt-0.5">
          Click a row to sync the orbital map
        </p>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Operator</TableHead>
            <TableHead>Market</TableHead>
            <TableHead className="text-right">Deployed</TableHead>
            <TableHead className="text-right">Target</TableHead>
            <TableHead className="text-right">Invest.</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {operators.map((op, i) => (
            <TableRow
              key={op.id}
              onClick={() => onSelect(i)}
              className={`cursor-pointer ${
                selectedIndex === i
                  ? 'bg-amber-50/80 border-l-2 border-l-amber-500'
                  : ''
              }`}
              data-state={selectedIndex === i ? 'selected' : undefined}
            >
              <TableCell className="font-semibold text-slate-800">{op.operator}</TableCell>
              <TableCell className="font-light text-slate-500 max-w-[120px] truncate">
                {op.market}
              </TableCell>
              <TableCell className="text-right font-bold text-amber-700 tabular-nums">
                {formatNumber(op.satsDeployed)}
              </TableCell>
              <TableCell className="text-right tabular-nums">{formatNumber(op.targetSats)}</TableCell>
              <TableCell className="text-right tabular-nums">{formatBillions(op.investmentBillion)}</TableCell>
              <TableCell>
                <StatusBadge status={op.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
