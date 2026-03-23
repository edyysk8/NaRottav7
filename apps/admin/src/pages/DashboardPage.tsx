import { useEffect, useState } from 'react';
import { api } from '../api';
import Layout from '../components/Layout';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    api('/admin/dashboard').then((data) => setMetrics(data.metrics)).catch(console.error);
  }, []);

  return (
    <Layout>
      <h1>Dashboard</h1>
      <div className="grid">
        <div className="card metric"><span>Usuários</span><strong>{metrics?.users ?? '-'}</strong></div>
        <div className="card metric"><span>Motoristas</span><strong>{metrics?.drivers ?? '-'}</strong></div>
        <div className="card metric"><span>Corridas</span><strong>{metrics?.rides ?? '-'}</strong></div>
        <div className="card metric"><span>Ativas</span><strong>{metrics?.activeRides ?? '-'}</strong></div>
        <div className="card metric"><span>Online</span><strong>{metrics?.onlineDrivers ?? '-'}</strong></div>
      </div>
    </Layout>
  );
}
