import { useState } from 'react';

import type { Courier } from '@/features/couriers/model/types';
import type { CourierDayView, DayViewData, SelectedCell } from '../model/types';
import { CourierRow } from './courier-row';
import { CellDetailModal } from './cell-detail-modal';

interface Props {
  data: DayViewData;
  allCouriers: Courier[];
}

export function DayBoard({ data, allCouriers }: Props) {
  const [selectedCell, setSelectedCell] = useState<SelectedCell | null>(null);

  const handleCellClick = (courier: CourierDayView, hour: number) => {
    const slotLoad = courier.loadBySlot[hour] ?? {
      load: 0,
      overload: 0,
      orders: [],
    };
    setSelectedCell({ courier, hour, slotLoad });
  };

  return (
    <>
      <div className="overflow-x-auto rounded-lg border">
        <div
          className="grid min-w-[720px]"
          style={{
            gridTemplateColumns: `180px repeat(${data.slots.length}, minmax(80px, 1fr))`,
          }}>
          <div className="flex items-center border-b border-r bg-muted/50 px-3 py-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Courier
            </span>
          </div>
          {data.slots.map((hour) => (
            <div
              key={hour}
              className="flex items-center justify-center border-b border-r bg-muted/50 px-2 py-2 last:border-r-0">
              <span className="text-xs font-medium text-muted-foreground">
                {hour}:00
              </span>
            </div>
          ))}

          {data.couriers.map((courier) => (
            <CourierRow
              key={courier.id}
              courier={courier}
              slots={data.slots}
              onCellClick={(hour) => handleCellClick(courier, hour)}
            />
          ))}

          {data.couriers.length === 0 && (
            <div
              className="col-span-full flex items-center justify-center py-12 text-sm text-muted-foreground"
              style={{ gridColumn: `span ${data.slots.length + 1}` }}>
              No couriers yet — add one to get started
            </div>
          )}
        </div>
      </div>

      {selectedCell && (
        <CellDetailModal
          open={true}
          onClose={() => setSelectedCell(null)}
          courierName={selectedCell.courier.name}
          hour={selectedCell.hour}
          slotLoad={selectedCell.slotLoad}
          couriers={allCouriers}
          date={data.date}
          currentCourierId={selectedCell.courier.id}
        />
      )}
    </>
  );
}
