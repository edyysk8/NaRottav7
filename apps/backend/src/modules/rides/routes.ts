import { requireRole } from '../../middleware/auth.js';
import { cancelRideSchema, createRideSchema, estimateRideSchema } from './schemas.js';
import {
  cancelRide,
  completeRide,
  createRide,
  estimateRide,
  getRideById,
  getRideTimeline,
  listRides,
  markArriving,
  startRide
} from './service.js';

export async function rideRoutes(app: any) {
  app.get('/rides', { preHandler: [requireRole(['admin', 'operator', 'support'])] }, async () => {
    return { items: await listRides() };
  });

  app.get('/rides/:id', async (request: any) => {
    return { ride: await getRideById(request.params.id) };
  });

  app.post('/rides/estimate', async (request: any) => {
    const body = estimateRideSchema.parse(request.body);
    return {
      estimate: await estimateRide({
        originLat: body.originLat,
        originLng: body.originLng,
        destinationLat: body.destinationLat,
        destinationLng: body.destinationLng
      })
    };
  });

  app.post('/rides', async (request: any) => {
    const body = createRideSchema.parse(request.body);
    return {
      ride: await createRide({
        passengerId: body.passengerId,
        originLabel: body.originLabel,
        originLat: body.originLat,
        originLng: body.originLng,
        destinationLabel: body.destinationLabel,
        destinationLat: body.destinationLat,
        destinationLng: body.destinationLng
      })
    };
  });

  app.post('/rides/:id/arriving', async (request: any) => {
    return { ride: await markArriving(request.params.id) };
  });

  app.post('/rides/:id/start', async (request: any) => {
    return { ride: await startRide(request.params.id) };
  });

  app.post('/rides/:id/complete', async (request: any) => {
    return { ride: await completeRide(request.params.id) };
  });

  app.post('/rides/:id/cancel', async (request: any) => {
    const body = cancelRideSchema.parse(request.body);
    return {
      ride: await cancelRide(request.params.id, {
        cancelledBy: body.cancelledBy,
        reason: body.reason
      })
    };
  });

  app.get('/rides/:id/timeline', async (request: any) => {
    return { items: await getRideTimeline(request.params.id) };
  });
}
