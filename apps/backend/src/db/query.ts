import { pool } from './index.js';

export async function query<T = any>(sql: string, params: any[] = []) {
  return pool.query<T>(sql, params);
}
