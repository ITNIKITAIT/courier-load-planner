import { cn } from '@/lib/utils';
import type { SlotLoad } from '../model/types';

interface Props {
  slotLoad: SlotLoad | undefined;
  hourlyLimit: number;
  onClick: () => void;
}

export function BoardCell({ slotLoad, hourlyLimit, onClick }: Props) {
  const load = slotLoad?.load ?? 0;
  const overload = slotLoad?.overload ?? 0;
  const orderCount = slotLoad?.orders.length ?? 0;
  const isOverloaded = overload > 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-full min-h-14 w-full flex-col items-center justify-center gap-0.5 rounded-md border p-1.5 text-xs transition-colors hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        isOverloaded
          ? 'border-destructive/40 bg-destructive/10 hover:bg-destructive/20'
          : 'border-border bg-card',
      )}>
      <span
        className={cn(
          'font-medium tabular-nums',
          isOverloaded && 'text-destructive',
        )}>
        {load}/{hourlyLimit}
      </span>

      {orderCount > 0 && (
        <span className="text-muted-foreground">
          {orderCount} {orderCount === 1 ? 'order' : 'orders'}
        </span>
      )}

      {isOverloaded && (
        <span className="font-semibold text-destructive">+{overload}</span>
      )}
    </button>
  );
}
