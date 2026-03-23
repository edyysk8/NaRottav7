import { env } from '../../config/env.js';

export async function mapsRoutes(app: any) {
  app.get('/maps/directions', async (request: any) => {
    const { originLng, originLat, destinationLng, destinationLat } = request.query;

    const url = `${env.OSRM_BASE_URL}/route/v1/driving/${originLng},${originLat};${destinationLng},${destinationLat}?overview=false`;

    const response = await fetch(url);
    const data = await response.json();

    const route = data.routes?.[0] ?? null;
    return {
      provider: env.MAP_PROVIDER,
      distanceMeters: route?.distance ?? 0,
      durationSeconds: route?.duration ?? 0
    };
  });
}
