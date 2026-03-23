import { useEffect, useState } from 'react';
import { api } from '../api';
import Layout from '../components/Layout';

export default function UsersPage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    api('/users').then((data) => setItems(data.items)).catch(console.error);
  }, []);

  return (
    <Layout>
      <h1>Usuários</h1>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Nome</th><th>Email</th><th>Role</th><th>Ativo</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.fullName}</td>
                <td>{item.email}</td>
                <td>{item.role}</td>
                <td>{item.isActive ? 'Sim' : 'Não'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
