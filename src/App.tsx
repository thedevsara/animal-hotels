// src/App.tsx
import React from 'react';
// Usamos HashRouter para resolver o erro de navegação em localhost
import { HashRouter as Router, Routes, Route } from 'react-router-dom'; 

import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

import LoginPage from './pages/Auth/LoginPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import TutoresListPage from './pages/Tutores/TutoresListPage'; 
import TutorDetailsPage from './pages/Tutores/TutorDetailsPage'; 

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {}
          <Route index element={<LoginPage />} />

          {}
          {

          }
          <Route path="/" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />

          {}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />

          {/* Rotas Protegidas de CRUD */}
          <Route path="/tutores" element={
            <ProtectedRoute>
              <TutoresListPage />
            </ProtectedRoute>
          } />

          <Route path="/tutores/:tutorId" element={
            <ProtectedRoute>
              <TutorDetailsPage />
            </ProtectedRoute>
          } />

        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;