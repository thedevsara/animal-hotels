// src/pages/Dashboard/DashboardPage.tsx
import React from 'react';
import Layout from '../../components/layout/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return null; 

  return (
    <Layout>
      {}
      <div className="p-10 bg-white shadow-lg rounded-xl border border-gray-200 mt-8 max-w-2xl mx-auto"> 
        <h1 className="text-4xl font-extrabold mb-4 text-indigo-900">Bem-vindo(a), {user.email}!</h1>
        <p className="mb-10 text-lg text-gray-600">
          Esta é a sua área de gestão principal do AnimalHotels.
        </p>
        
        {}
        <Link 
          to="/tutores" 
          className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 shadow-md transform hover:scale-105"
        >
          Gerenciar Tutores e Animais →
        </Link>
      </div>
    </Layout>
  );
};

export default DashboardPage;