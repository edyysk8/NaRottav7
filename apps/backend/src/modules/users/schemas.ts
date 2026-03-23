import { z } from 'zod';

export const createUserSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(6),
  role: z.enum(['admin', 'operator', 'support', 'driver', 'passenger'])
});
