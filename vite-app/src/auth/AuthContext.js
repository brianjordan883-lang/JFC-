import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

// const { user, login, logout } = useAuth();  user = { login, role } | null
export function useAuth() {
  return useContext(AuthContext);
}
