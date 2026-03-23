import { z } from 'zod';

export const estimateRideSchema = z.object({
  originLabel: z.string().optional(),
  originLat: z.number(),
  originLng: z.number(),
  destinationLabel: z.string().optional(),
  destinationLat: z.number(),
  destinationLng: z.number()
});

export const createRideSchema = estimateRideSchema.extend({
  passengerId: z.string().uuid()
});

export const assignRideSchema = z.object({
  driverId: z.string().uuid()
});

export const cancelRideSchema = z.object({
  cancelledBy: z.string(),
  reason: z.string().min(3)
});
