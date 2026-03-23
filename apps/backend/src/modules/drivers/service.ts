import { query } from '../../db/query.js';
import { HttpError } from '../../utils/http-error.js';

export async function listDrivers() {
  const result = await query(
    `SELECT d.*, u.full_name, u.email, u.phone
     FROM drivers d
     JOIN users u ON u.id = d.user_id
     ORDER BY d.created_at DESC`
  );

  return result.rows.map((row: any) => ({
    id: row.id,
    userId: row.user_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    vehicleModel: row.vehicle_model,
    vehiclePlate: row.vehicle_plate,
    vehicleColor: row.vehicle_color,
    isOnline: row.is_online,
    isApproved: row.is_approved,
    latitude: row.latitude,
    longitude: row.longitude,
    rating: row.rating
  }));
}

export async function approveDriver(driverId: string) {
  const result = await query(
    `UPDATE drivers
     SET is_approved = true, updated_at = now()
     WHERE id = $1
     RETURNING *`,
    [driverId]
  );
  if (!result.rows.length) throw new HttpError(404, 'Motorista nao encontrado');
  return result.rows[0];
}

export async function blockDriver(driverId: string) {
  const result = await query(
    `UPDATE drivers
     SET is_approved = false, is_online = false, updated_at = now()
     WHERE id = $1
     RETURNING *`,
    [driverId]
  );
  if (!result.rows.length) throw new HttpError(404, 'Motorista nao encontrado');
  return result.rows[0];
}

export async function updateDriverLocation(driverId: string, input: { latitude: number; longitude: number; isOnline?: boolean }) {
  const result = await query(
    `UPDATE drivers
     SET latitude = $2,
         longitude = $3,
         is_online = COALESCE($4, is_online),
         updated_at = now()
     WHERE id = $1
     RETURNING *`,
    [driverId, input.latitude, input.longitude, input.isOnline ?? null]
  );
  if (!result.rows.length) throw new HttpError(404, 'Motorista nao encontrado');
  return result.rows[0];
}
