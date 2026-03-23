import { query } from '../../db/query.js';

export async function getDashboard() {
  const users = await query('SELECT COUNT(*)::int AS total FROM users');
  const drivers = await query('SELECT COUNT(*)::int AS total FROM drivers');
  const rides = await query('SELECT COUNT(*)::int AS total FROM rides');
  const activeRides = await query(`SELECT COUNT(*)::int AS total FROM rides WHERE status IN ('assigned','arriving','in_progress')`);
  const onlineDrivers = await query(`SELECT COUNT(*)::int AS total FROM drivers WHERE is_online = true`);

  return {
    users: users.rows[0].total,
    drivers: drivers.rows[0].total,
    rides: rides.rows[0].total,
    activeRides: activeRides.rows[0].total,
    onlineDrivers: onlineDrivers.rows[0].total
  };
}

export async function getAuditLogs() {
  const result = await query(
    `SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100`
  );
  return result.rows;
}
