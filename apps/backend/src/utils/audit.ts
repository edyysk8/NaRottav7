import { query } from '../db/query.js';

export async function writeAuditLog(input: {
  actorUserId?: string | null;
  action: string;
  entity: string;
  entityId: string;
  metadata?: unknown;
}) {
  await query(
    `INSERT INTO audit_logs (actor_user_id, action, entity, entity_id, metadata)
     VALUES ($1, $2, $3, $4, $5)`,
    [input.actorUserId ?? null, input.action, input.entity, input.entityId, input.metadata ?? null]
  );
}
