import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().default(10000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  DATABASE_URL: z.string().min(1),
  DATABASE_SSL: z.string().optional().transform((v) => v === 'true'),
  REDIS_URL: z.string().min(1),
  JWT_SECRET: z.string().min(1),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  MAP_PROVIDER: z.string().default('osrm'),
  OSRM_BASE_URL: z.string().default('https://router.project-osrm.org'),
  ADMIN_EMAIL: z.string().default('admin@narotta.com'),
  ADMIN_PASSWORD: z.string().default('123456')
});

export const env = envSchema.parse(process.env);
