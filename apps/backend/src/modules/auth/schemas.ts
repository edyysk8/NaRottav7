import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(6),
  role: z.enum(['admin', 'operator', 'support', 'driver', 'passenger']).default('passenger')
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
