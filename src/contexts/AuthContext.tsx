// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';
import type { User, AuthResponse } from '../types';
import type { ReactNode } from 'react';

interface AuthContextData {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isAuthenticated = !!user;

  useEffect(() => {
    const storagedUser = localStorage.getItem('@AnimalHotels:user');
    const storagedToken = localStorage.getItem('@AnimalHotels:token');

    if (storagedToken && storagedUser) {
      try {
        const parsedUser: User = JSON.parse(storagedUser);
        
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(parsedUser);
        api.defaults.headers.common['Authorization'] = `Bearer ${storagedToken}`;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (e) {
        localStorage.clear();
      }
    }
    setIsLoading(false);
  }, []); 

  const login = async (email: string, password: string) => {
    const response = await api.get<AuthResponse[]>(`/users?email=${email}&password=${password}`);

    if (response.data.length === 0) {
      throw new Error('Credenciais inválidas');
    }

    const { id, token } = response.data[0];
    const loggedUser: User = { id, email }; 

    localStorage.setItem('@AnimalHotels:user', JSON.stringify(loggedUser));
    localStorage.setItem('@AnimalHotels:token', token);

    setUser(loggedUser);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    delete api.defaults.headers.common['Authorization'];
    window.location.href = '/#/login'; 
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}