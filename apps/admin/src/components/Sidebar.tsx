import { Car, LayoutDashboard, Map, Shield, Users } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const items = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/usuarios', label: 'Usuários', icon: Users },
  { to: '/motoristas', label: 'Motoristas', icon: Shield },
  { to: '/corridas', label: 'Corridas', icon: Car },
  { to: '/mapa', label: 'Mapa', icon: Map }
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="brand">NaRotta</div>
      <nav className="nav">
        {items.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;
          return (
            <Link key={item.to} to={item.to} className={`nav-item ${active ? 'active' : ''}`}>
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
