// src/components/layout/Header.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { logout, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) return null; 

  return (

    <header className="bg-indigo-900 p-4 border-b border-indigo-700"> 
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="text-xl font-bold text-white hover:text-gray-300 transition duration-150">
          AnimalHotels
        </Link>
        <nav>
          <Link to="/tutores" className="text-white hover:text-indigo-200 mx-4 font-medium transition duration-150">
            Tutores
          </Link>
        </nav>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-1 px-3 rounded-md transition duration-200"
        >
          Sair
        </button>
      </div>
    </header>
  );
};

export default Header;