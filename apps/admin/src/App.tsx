import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import UsersPage from './pages/UsersPage';
import DriversPage from './pages/DriversPage';
import RidesPage from './pages/RidesPage';
import MapPage from './pages/MapPage';

function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('narotta_token');
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
      <Route path="/usuarios" element={<PrivateRoute><UsersPage /></PrivateRoute>} />
      <Route path="/motoristas" element={<PrivateRoute><DriversPage /></PrivateRoute>} />
      <Route path="/corridas" element={<PrivateRoute><RidesPage /></PrivateRoute>} />
      <Route path="/mapa" element={<PrivateRoute><MapPage /></PrivateRoute>} />
    </Routes>
  );
}
