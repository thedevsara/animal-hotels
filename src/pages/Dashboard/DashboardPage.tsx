// src/pages/Dashboard/DashboardPage.tsx
import React from 'react';
import Layout from '../../components/layout/Layout';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom'; // Mantido: Link do Router
import Card from 'react-bootstrap/Card';
// Removemos a importação de Button para evitar o conflito 'as={Link}'

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return null; 

  return (
    <Layout>
      <Card className="shadow-lg border-0 mt-5 mx-auto" style={{ maxWidth: '38rem' }}> 
        <Card.Body className="p-5 border-top border-primary border-4">
          <Card.Title className="fs-2 fw-bold mb-3 text-dark">
            Bem-vindo(a), {user.email}!
          </Card.Title>
          <Card.Text className="mb-4 text-secondary">
            Esta é a sua área de gestão principal da plataforma.
          </Card.Text>
          
          {}
          <Link 
            to="/tutores" 
            className="btn btn-primary fw-bold py-2 px-4 shadow-sm text-decoration-none" 
          >
            Gerenciar Tutores e Animais →
          </Link>
        </Card.Body>
      </Card>
    </Layout>
  );
};

export default DashboardPage;