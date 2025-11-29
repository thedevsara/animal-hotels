import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

// Importamos os componentes do React Bootstrap
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Button from 'react-bootstrap/Button';

const Header: React.FC = () => {
  const { logout, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) return null; 

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow">
      <div className="container">
        
        <Navbar.Brand>
            <Link to="/dashboard" className="text-white text-xl font-bold hover:text-indigo-400 text-decoration-none">
                AnimalHotels
            </Link>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          
          {}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/tutores" className="text-white">
                Tutores
            </Nav.Link>
          </Nav>
          
          {}
          <Nav>
            <Button variant="danger" onClick={logout} className="text-sm fw-semibold">
                Sair
            </Button>
          </Nav>
          
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
};

export default Header;