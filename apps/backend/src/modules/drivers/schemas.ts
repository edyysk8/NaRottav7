import { z } from 'zod';

export const updateLocationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  isOnline: z.boolean().optional()
});
