import { BoardCell } from './board-cell';
import type { CourierDayView } from '../model/types';

interface CourierRowProps {
  courier: CourierDayView;
  slots: number[];
  onCellClick: (hour: number) => void;
}

export function CourierRow({ courier, slots, onCellClick }: CourierRowProps) {
  return (
    <>
      <div className="flex flex-col justify-center border-b border-r px-3 py-2 last-of-type:border-b-0">
        <span className="truncate text-sm font-medium">{courier.name}</span>
        <span className="text-xs text-muted-foreground">
          limit: {courier.hourlyLimit}/h
        </span>
      </div>

      {slots.map((hour) => (
        <div key={hour} className="border-b border-r p-1 last:border-r-0">
          <BoardCell
            slotLoad={courier.loadBySlot[hour]}
            hourlyLimit={courier.hourlyLimit}
            onClick={() => onCellClick(hour)}
          />
        </div>
      ))}
    </>
  );
}
