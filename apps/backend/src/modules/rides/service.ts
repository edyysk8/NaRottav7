import { query } from '../../db/query.js';
import { estimatePrice } from '../../utils/pricing.js';
import { haversineKm } from '../../utils/geo.js';
import { HttpError } from '../../utils/http-error.js';
import { findBestDriver } from '../matching/service.js';
import { writeAuditLog } from '../../utils/audit.js';

function estimateDuration(distanceKm: number) {
  return Number((distanceKm / 0.45).toFixed(2));
}

export async function estimateRide(input: {
  originLat: number;
  originLng: number;
  destinationLat: number;
  destinationLng: number;
}) {
  const distanceKm = haversineKm(input.originLat, input.originLng, input.destinationLat, input.destinationLng);
  const durationMin = estimateDuration(distanceKm);
  const price = estimatePrice(distanceKm, durationMin);

  return {
    distanceKm: Number(distanceKm.toFixed(2)),
    durationMin,
    price
  };
}

export async function createRide(input: any) {
  const estimated = await estimateRide(input);

  const rideResult = await query(
    `INSERT INTO rides (
      passenger_id, origin_label, origin_lat, origin_lng,
      destination_label, destination_lat, destination_lng,
      status, estimated_distance_km, estimated_duration_min, estimated_price
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,'searching',$8,$9,$10)
    RETURNING *`,
    [
      input.passengerId,
      input.originLabel ?? null,
      input.originLat,
      input.originLng,
      input.destinationLabel ?? null,
      input.destinationLat,
      input.destinationLng,
      estimated.distanceKm,
      estimated.durationMin,
      estimated.price
    ]
  );

  const ride = rideResult.rows[0];

  await query(
    `INSERT INTO ride_events (ride_id, event_type, payload)
     VALUES ($1, 'ride.created', $2)`,
    [ride.id, JSON.stringify({ status: 'searching' })]
  );

  const bestDriver = await findBestDriver(input.originLat, input.originLng);
  if (bestDriver) {
    await query(
      `UPDATE rides SET driver_id = $2, status = 'assigned', updated_at = now() WHERE id = $1`,
      [ride.id, bestDriver.id]
    );

    await query(
      `INSERT INTO ride_events (ride_id, event_type, payload)
       VALUES ($1, 'ride.assigned', $2)`,
      [ride.id, JSON.stringify({ driverId: bestDriver.id })]
    );
  }

  return getRideById(ride.id);
}

export async function getRideById(rideId: string) {
  const result = await query(
    `SELECT * FROM rides WHERE id = $1`,
    [rideId]
  );
  if (!result.rows.length) throw new HttpError(404, 'Corrida nao encontrada');
  return result.rows[0];
}

export async function listRides() {
  const result = await query(`SELECT * FROM rides ORDER BY created_at DESC`);
  return result.rows;
}

async function updateRideStatus(rideId: string, nextStatus: string, extra: Record<string, unknown> = {}) {
  const ride = await getRideById(rideId);

  const transitions: Record<string, string[]> = {
    searching: ['assigned', 'cancelled'],
    assigned: ['arriving', 'cancelled'],
    arriving: ['in_progress', 'cancelled'],
    in_progress: ['completed', 'cancelled'],
    completed: [],
    cancelled: []
  };

  if (!(transitions[ride.status] || []).includes(nextStatus)) {
    throw new HttpError(400, `Transicao invalida de ${ride.status} para ${nextStatus}`);
  }

  await query(
    `UPDATE rides
     SET status = $2, updated_at = now()
     WHERE id = $1`,
    [rideId, nextStatus]
  );

  await query(
    `INSERT INTO ride_events (ride_id, event_type, payload)
     VALUES ($1, $2, $3)`,
    [rideId, `ride.${nextStatus}`, JSON.stringify(extra)]
  );

  return getRideById(rideId);
}

export async function markArriving(rideId: string) {
  return updateRideStatus(rideId, 'arriving');
}

export async function startRide(rideId: string) {
  return updateRideStatus(rideId, 'in_progress');
}

export async function completeRide(rideId: string) {
  const ride = await getRideById(rideId);
  const finalPrice = ride.estimated_price;
  await query(`UPDATE rides SET final_price = $2 WHERE id = $1`, [rideId, finalPrice]);
  return updateRideStatus(rideId, 'completed', { finalPrice });
}

export async function cancelRide(rideId: string, input: { cancelledBy: string; reason: string }) {
  const ride = await getRideById(rideId);
  if (['completed', 'cancelled'].includes(ride.status)) {
    throw new HttpError(400, 'Corrida ja finalizada');
  }

  await query(
    `UPDATE rides
     SET status = 'cancelled',
         cancelled_by = $2,
         cancel_reason = $3,
         updated_at = now()
     WHERE id = $1`,
    [rideId, input.cancelledBy, input.reason]
  );

  await query(
    `INSERT INTO ride_events (ride_id, event_type, payload)
     VALUES ($1, 'ride.cancelled', $2)`,
    [rideId, JSON.stringify(input)]
  );

  await writeAuditLog({
    action: 'ride.cancelled',
    entity: 'ride',
    entityId: rideId,
    metadata: input
  });

  return getRideById(rideId);
}

export async function getRideTimeline(rideId: string) {
  const result = await query(
    `SELECT * FROM ride_events WHERE ride_id = $1 ORDER BY created_at ASC`,
    [rideId]
  );
  return result.rows;
}
