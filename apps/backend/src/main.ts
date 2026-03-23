import Fastify from 'fastify';
import cors from '@fastify/cors';
import sensible from '@fastify/sensible';
import jwt from '@fastify/jwt';
import { env } from './config/env.js';
import { HttpError } from './utils/http-error.js';

import { authRoutes } from './modules/auth/routes.js';
import { userRoutes } from './modules/users/routes.js';
import { driverRoutes } from './modules/drivers/routes.js';
import { rideRoutes } from './modules/rides/routes.js';
import { adminRoutes } from './modules/admin/routes.js';
import { mapsRoutes } from './modules/maps/routes.js';

const app = Fastify({ logger: true });

await app.register(sensible);
await app.register(cors, {
  origin: env.CORS_ORIGIN.split(','),
  credentials: true
});
await app.register(jwt, { secret: env.JWT_SECRET });

app.get('/', async () => ({
  ok: true,
  service: 'NaRotta API',
  status: 'online',
  mapProvider: env.MAP_PROVIDER,
  timestamp: new Date().toISOString()
}));

app.get('/health', async () => ({ ok: true }));

await app.register(authRoutes);
await app.register(userRoutes);
await app.register(driverRoutes);
await app.register(rideRoutes);
await app.register(adminRoutes);
await app.register(mapsRoutes);

app.setErrorHandler((error, request, reply) => {
  request.log.error(error);
  if (error instanceof HttpError) {
    return reply.status(error.statusCode).send({ message: error.message });
  }
  const message = error instanceof Error ? error.message : 'Erro interno';
  return reply.status(500).send({ message });
});

app.listen({ port: env.PORT, host: '0.0.0.0' }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});
