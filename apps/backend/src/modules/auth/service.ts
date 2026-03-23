import bcrypt from 'bcryptjs';
import { query } from '../../db/query.js';
import { HttpError } from '../../utils/http-error.js';

export async function registerUser(input: {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
  role: string;
}) {
  const existing = await query('SELECT id FROM users WHERE email = $1', [input.email]);
  if (existing.rows.length) throw new HttpError(409, 'Email ja cadastrado');

  const hash = await bcrypt.hash(input.password, 10);
  const result = await query(
    `INSERT INTO users (full_name, email, phone, password_hash, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, full_name, email, phone, role, is_active, created_at`,
    [input.fullName, input.email, input.phone ?? null, hash, input.role]
  );

  const user = result.rows[0];
  if (input.role === 'driver') {
    await query(
      `INSERT INTO drivers (user_id, is_online, is_approved)
       VALUES ($1, false, false)`,
      [user.id]
    );
  }

  return user;
}

export async function validateLogin(email: string, password: string) {
  const result = await query('SELECT * FROM users WHERE email = $1', [email]);
  const user = result.rows[0];
  if (!user) throw new HttpError(401, 'Credenciais invalidas');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new HttpError(401, 'Credenciais invalidas');

  return user;
}
