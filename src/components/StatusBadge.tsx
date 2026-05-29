import { cn } from '../lib/utils';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap',
        className,
      )}
    >
      {status}
    </span>
  );
}
