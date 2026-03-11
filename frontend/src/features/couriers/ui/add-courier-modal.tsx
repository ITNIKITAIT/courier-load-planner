import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { addCourierSchema } from '../model/schema';
import type { AddCourierFormValues } from '../model/types';
import { useCreateCourier } from '../actions/hooks';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/shared/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function AddCourierModal({ open, onClose }: Props) {
  const form = useForm<AddCourierFormValues>({
    resolver: zodResolver(addCourierSchema),
    defaultValues: { name: '', hourlyLimit: '' },
  });

  const { mutate, isPending } = useCreateCourier(() => {
    form.reset();
    onClose();
  });

  const handleSubmit = form.handleSubmit((values) => {
    mutate({
      name: values.name.trim(),
      hourlyLimit: Number(values.hourlyLimit),
    });
  });

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      form.reset();
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Courier</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Alice" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="hourlyLimit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hourly limit</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={1}
                      step={1}
                      placeholder="e.g. 5"
                      {...field}
                    />
                  </FormControl>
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
                {isPending ? 'Adding…' : 'Add Courier'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
