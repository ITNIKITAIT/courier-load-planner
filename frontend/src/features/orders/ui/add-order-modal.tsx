import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { useGetCouriers } from '@/features/couriers/actions/hooks';
import {
  addOrderSchema,
  emptyOrderValues,
  HOURS,
  UNASSIGNED_VALUE,
} from '../model/schema';
import type { AddOrderFormValues } from '../model/types';
import { useCreateOrder } from '../actions/hooks';

interface Props {
  open: boolean;
  onClose: () => void;
  defaultDate: string;
}

export function AddOrderModal({ open, onClose, defaultDate }: Props) {
  const form = useForm<AddOrderFormValues>({
    resolver: zodResolver(addOrderSchema),
    defaultValues: emptyOrderValues(defaultDate),
  });

  const { data: couriers = [] } = useGetCouriers();

  const { mutate, isPending } = useCreateOrder(() => {
    form.reset(emptyOrderValues(defaultDate));
    onClose();
  });

  const handleSubmit = form.handleSubmit((values) => {
    mutate({
      date: values.date,
      scheduledHour: Number(values.scheduledHour),
      workUnits: Number(values.workUnits),
      courierId:
        values.courierId === UNASSIGNED_VALUE ? null : values.courierId,
    });
  });

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      form.reset(emptyOrderValues(defaultDate));
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Order</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="scheduledHour"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Scheduled hour</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select hour" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {HOURS.map((h) => (
                        <SelectItem key={h} value={String(h)}>
                          {h}:00
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="workUnits"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Work units</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={1}
                      step={1}
                      placeholder="e.g. 3"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="courierId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Courier</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder={UNASSIGNED_VALUE}>
                          {field.value === UNASSIGNED_VALUE
                            ? UNASSIGNED_VALUE
                            : couriers.find((c) => c.id === field.value)?.name}
                        </SelectValue>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={UNASSIGNED_VALUE}>
                        Unassigned
                      </SelectItem>
                      {couriers.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isPending}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Adding…' : 'Add Order'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
