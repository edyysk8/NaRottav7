import { requireRole } from '../../middleware/auth.js';
import { listUsers } from './service.js';

export async function userRoutes(app: any) {
  app.get('/users', { preHandler: [requireRole(['admin', 'operator', 'support'])] }, async () => {
    return { items: await listUsers() };
  });
}
