import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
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
import type { SlotLoad } from '../model/types';
import { UNASSIGNED_VALUE } from '@/features/orders/model/schema';

interface Props {
  open: boolean;
  onClose: () => void;
  courierName: string;
  hour: number;
  slotLoad: SlotLoad;
  couriers: Courier[];
  date: string;
  currentCourierId: string;
}

function toSelectValue(courierId: string | null): string {
  return courierId ?? UNASSIGNED_VALUE;
}

function fromSelectValue(value: string): string | null {
  return value === UNASSIGNED_VALUE ? null : value;
}

interface OrderRowProps {
  order: Order;
  couriers: Courier[];
  isPending: boolean;
  onAssign: (id: string, courierId: string | null) => void;
}

function OrderRow({ order, couriers, isPending, onAssign }: OrderRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border p-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{order.workUnits} work units</p>
        <p className="text-xs text-muted-foreground">
          ID: {order.id.slice(0, 8)}…
        </p>
      </div>

      <Select
        value={toSelectValue(order.courierId)}
        onValueChange={(v) => onAssign(order.id, fromSelectValue(String(v)))}
        disabled={isPending}>
        <SelectTrigger size="sm" className="w-36 shrink-0">
          <SelectValue placeholder={UNASSIGNED_VALUE}>
            {order.courierId === UNASSIGNED_VALUE
              ? UNASSIGNED_VALUE
              : couriers.find((c) => c.id === order.courierId)?.name}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={UNASSIGNED_VALUE}>{UNASSIGNED_VALUE}</SelectItem>
          {couriers.map((c) => (
            <SelectItem key={c.id} value={c.id}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function CellDetailModal({
  open,
  onClose,
  courierName,
  hour,
  slotLoad,
  couriers,
  date,
  currentCourierId,
}: Props) {
  const { mutate, isPending } = useAssignOrder(date);

  const handleAssign = (orderId: string, courierId: string | null) => {
    mutate({ id: orderId, dto: { courierId } });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {courierName} — {hour}:00
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-2">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>
              Load:{' '}
              <span className="font-medium text-foreground">
                {slotLoad.load}
              </span>
            </span>
            <span>
              Limit:{' '}
              <span className="font-medium text-foreground">
                {couriers.find((c) => c.id === currentCourierId)?.hourlyLimit ??
                  '—'}
              </span>
            </span>
            {slotLoad.overload > 0 && (
              <span className="font-semibold text-destructive">
                Overload: +{slotLoad.overload}
              </span>
            )}
          </div>

          {slotLoad.orders.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">
              No orders in this slot
            </p>
          ) : (
            <div className="space-y-2">
              {slotLoad.orders.map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  couriers={couriers}
                  isPending={isPending}
                  onAssign={handleAssign}
                />
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
