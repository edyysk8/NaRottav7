import { requireRole } from '../../middleware/auth.js';
import { approveDriver, blockDriver, listDrivers, updateDriverLocation } from './service.js';
import { updateLocationSchema } from './schemas.js';

export async function driverRoutes(app: any) {
  app.get('/drivers', { preHandler: [requireRole(['admin', 'operator', 'support'])] }, async () => {
    return { items: await listDrivers() };
  });

  app.post('/drivers/:id/approve', { preHandler: [requireRole(['admin', 'operator'])] }, async (request: any) => {
    return { driver: await approveDriver(request.params.id) };
  });

  app.post('/drivers/:id/block', { preHandler: [requireRole(['admin', 'operator'])] }, async (request: any) => {
    return { driver: await blockDriver(request.params.id) };
  });

  app.post('/drivers/:id/location', async (request: any) => {
    const body = updateLocationSchema.parse(request.body);
    return {
      driver: await updateDriverLocation(request.params.id, {
        latitude: body.latitude,
        longitude: body.longitude,
        isOnline: body.isOnline
      })
    };
  });
}
