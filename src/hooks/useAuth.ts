import { useCallback, useState } from 'react';
import type { User } from '../types/user';

const defaultUser: User = {
  id: 'user-1',
  name: 'Cleria Lima',
  initials: 'CL',
  role: 'Admin',
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(defaultUser);

  const signIn = useCallback(async () => {
    setUser({
      id: 'user-1',
      name: 'Cleria Lima',
      initials: 'CL',
      role: 'Admin',
    });
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  return {
    user,
    isAuthenticated: Boolean(user),
    signIn,
    signOut,
  };
}
