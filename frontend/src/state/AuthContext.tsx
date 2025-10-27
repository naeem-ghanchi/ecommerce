import { createContext } from 'react';

export type User = { id: number; email: string; name?: string } | null;

export type AuthContextType = {
  user: User;
  setUser: (u: User) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  logout: () => {},
});
