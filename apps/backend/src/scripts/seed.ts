import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { pool } from '../db/index.js';

async function run() {
  const existing = await pool.query('SELECT id FROM users WHERE email = $1', [env.ADMIN_EMAIL]);
  if (!existing.rows.length) {
    const hash = await bcrypt.hash(env.ADMIN_PASSWORD, 10);
    await pool.query(
      `INSERT INTO users (full_name, email, phone, password_hash, role)
       VALUES ($1, $2, $3, $4, 'admin')`,
      ['Administrador NaRotta', env.ADMIN_EMAIL, '11999999999', hash]
    );
    console.log('Admin criado com sucesso');
  } else {
    console.log('Admin ja existe');
  }
  await pool.end();
  process.exit(0);
}

run().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
