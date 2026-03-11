import { useState } from 'react';
import { CalendarIcon, PlusIcon, TruckIcon } from 'lucide-react';

import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { AddCourierModal } from '@/features/couriers/ui/add-courier-modal';
import { AddOrderModal } from '@/features/orders/ui/add-order-modal';
import { useGetDayView } from '../actions/hooks';
import { DayBoard } from './day-board';
import { UnassignedOrders } from '@/features/orders/ui/unassigned-orders';

function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export function DayView() {
  const [date, setDate] = useState(todayISO);
  const [courierModalOpen, setCourierModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  const { data, isLoading, isError, error } = useGetDayView(date);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <h1 className="text-base font-semibold tracking-tight sm:text-lg">
            Courier Load Planner
          </h1>

          <div className="flex items-center gap-2">
            <div className="relative">
              <CalendarIcon className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-8 w-40 pl-8 text-sm"
              />
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setCourierModalOpen(true)}>
              <TruckIcon className="size-3.5" />
              Add Courier
            </Button>

            <Button size="sm" onClick={() => setOrderModalOpen(true)}>
              <PlusIcon className="size-3.5" />
              Add Order
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-screen-xl space-y-8 px-4 py-6 sm:px-6">
        {isLoading && (
          <div className="flex items-center justify-center py-24">
            <span className="animate-pulse text-sm text-muted-foreground">
              Loading…
            </span>
          </div>
        )}

        {isError && (
          <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            Failed to load data: {(error as Error)?.message ?? 'Unknown error'}
          </div>
        )}

        {data && (
          <>
            <DayBoard data={data} allCouriers={data.couriers} />
            <UnassignedOrders
              orders={data.unassignedOrders}
              couriers={data.couriers}
              date={date}
            />
          </>
        )}
      </main>

      <AddCourierModal
        open={courierModalOpen}
        onClose={() => setCourierModalOpen(false)}
      />

      <AddOrderModal
        open={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        defaultDate={date}
      />
    </div>
  );
}
