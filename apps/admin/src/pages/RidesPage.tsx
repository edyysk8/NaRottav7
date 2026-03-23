import { useEffect, useState } from 'react';
import { api } from '../api';
import Layout from '../components/Layout';

export default function RidesPage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    api('/rides').then((data) => setItems(data.items)).catch(console.error);
  }, []);

  return (
    <Layout>
      <h1>Corridas</h1>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Status</th><th>Passageiro</th><th>Motorista</th><th>Estimado</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id.slice(0, 8)}</td>
                <td>{item.status}</td>
                <td>{item.passenger_id}</td>
                <td>{item.driver_id || '-'}</td>
                <td>R$ {item.estimated_price ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
