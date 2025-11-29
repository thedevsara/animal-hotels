// src/components/layout/Layout.tsx
import React from 'react';
import type { ReactNode } from 'react'; 
import Header from './Header';
import Container from 'react-bootstrap/Container'; // Componente Container do Bootstrap

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    // Usa height: 100% e d-flex flex-column para o layout principal do Bootstrap
    <div className="d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}> 
      <Header />
      {/* Container fluido que se expande, p-5 adiciona padding */}
      <Container fluid className="flex-grow-1 p-5"> 
        {children}
      </Container>
    </div>
  );
};

export default Layout;