import { query } from '../../db/query.js';
import { haversineKm } from '../../utils/geo.js';

export async function findBestDriver(pickupLat: number, pickupLng: number) {
  const result = await query(
    `SELECT * FROM drivers
     WHERE is_online = true
       AND is_approved = true
       AND latitude IS NOT NULL
       AND longitude IS NOT NULL`
  );

  const ranked = result.rows
    .map((driver: any) => {
      const distanceKm = haversineKm(pickupLat, pickupLng, Number(driver.latitude), Number(driver.longitude));
      const ratingScore = Number(driver.rating ?? 5);
      const acceptanceScore = Number(driver.acceptance_rate ?? 1);
      const cancelPenalty = Number(driver.cancel_rate ?? 0);
      const score = distanceKm - ratingScore * 0.12 - acceptanceScore * 0.5 + cancelPenalty * 0.8;
      return { ...driver, distanceKm, score };
    })
    .sort((a: any, b: any) => a.score - b.score);

  return ranked[0] ?? null;
}
