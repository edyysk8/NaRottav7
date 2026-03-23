import { query } from '../../db/query.js';

export async function listUsers() {
  const result = await query(
    `SELECT id, full_name, email, phone, role, is_active, created_at
     FROM users
     ORDER BY created_at DESC`
  );
  return result.rows.map((row: any) => ({
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    role: row.role,
    isActive: row.is_active,
    createdAt: row.created_at
  }));
}
