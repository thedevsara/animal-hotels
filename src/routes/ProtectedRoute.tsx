// src/routes/ProtectedRoute.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  // Se não estiver autenticado, retorna para a tela de Login
  if (!isAuthenticated) {
    // Navigate é o método preferido do React Router para forçar a navegação
    return <Navigate to="/login" replace />; 
  }

  // Se estiver autenticado, renderiza o componente filho (Dashboard/Tutores)
  return <>{children}</>;
};

export default ProtectedRoute;