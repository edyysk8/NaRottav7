import { useEffect, useState } from 'react';
import { api } from '../api';
import Layout from '../components/Layout';

export default function DriversPage() {
  const [items, setItems] = useState<any[]>([]);

  async function load() {
    const data = await api('/drivers');
    setItems(data.items);
  }

  useEffect(() => { load().catch(console.error); }, []);

  async function approve(id: string) {
    await api(`/drivers/${id}/approve`, { method: 'POST' });
    load();
  }

  async function block(id: string) {
    await api(`/drivers/${id}/block`, { method: 'POST' });
    load();
  }

  return (
    <Layout>
      <h1>Motoristas</h1>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Nome</th><th>Email</th><th>Aprovado</th><th>Online</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.fullName}</td>
                <td>{item.email}</td>
                <td>{item.isApproved ? 'Sim' : 'Não'}</td>
                <td>{item.isOnline ? 'Sim' : 'Não'}</td>
                <td className="actions">
                  <button onClick={() => approve(item.id)}>Aprovar</button>
                  <button className="secondary" onClick={() => block(item.id)}>Bloquear</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
