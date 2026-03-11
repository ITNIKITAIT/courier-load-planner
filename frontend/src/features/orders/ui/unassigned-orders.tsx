import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { useAssignOrder } from '@/features/orders/actions/hooks';
import type { Courier } from '@/features/couriers/model/types';
import type { Order } from '@/features/orders/model/types';

interface Props {
  orders: Order[];
  couriers: Courier[];
  date: string;
}

export function UnassignedOrders({ orders, couriers, date }: Props) {
  const { mutate, isPending } = useAssignOrder(date);

  const handleAssign = (orderId: string, courierId: string) => {
    mutate({ id: orderId, dto: { courierId } });
  };

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Unassigned orders ({orders.length})
      </h2>

      {orders.length === 0 ? (
        <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
          No unassigned orders for this date
        </p>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between gap-3 rounded-lg border p-3">
              <div className="min-w-0">
                <p className="text-sm font-medium">{order.scheduledHour}:00</p>
                <p className="text-xs text-muted-foreground">
                  {order.workUnits} work units
                </p>
              </div>

              <Select
                onValueChange={(v) => handleAssign(order.id, String(v))}
                disabled={isPending}>
                <SelectTrigger size="sm" className="w-32 shrink-0">
                  <SelectValue placeholder="Assign to…" />
                </SelectTrigger>
                <SelectContent>
                  {couriers.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
