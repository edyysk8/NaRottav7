import { requireRole } from '../../middleware/auth.js';
import { getAuditLogs, getDashboard } from './service.js';

export async function adminRoutes(app: any) {
  app.get('/admin/dashboard', { preHandler: [requireRole(['admin', 'operator', 'support'])] }, async () => {
    return { metrics: await getDashboard() };
  });

  app.get('/admin/audit', { preHandler: [requireRole(['admin'])] }, async () => {
    return { items: await getAuditLogs() };
  });
}
