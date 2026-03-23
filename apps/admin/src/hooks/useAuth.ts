import { useEffect, useState } from 'react';
import { api } from '../api';

export function useAuth() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('narotta_token');
    if (!token) return;

    api('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('narotta_token');
        setUser(null);
      });
  }, []);

  return { user, setUser };
}
