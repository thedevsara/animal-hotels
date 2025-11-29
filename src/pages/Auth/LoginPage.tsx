// src/pages/Auth/LoginPage.tsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form'; 
import type { SubmitHandler } from 'react-hook-form';
import { useAuth } from '../../contexts/AuthContext';
// Importação de componentes Bootstrap (Opcional, mas útil)
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';

interface LoginFormInputs {
  email: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>();
  const { login } = useAuth();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    setIsLoading(true);
    setError('');
    try {
      await login(data.email, data.password);
      window.location.href = '/#/dashboard'; 
    } catch { 
      setError('Falha no login. Verifique e-mail e senha.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // CORREÇÃO DE LAYOUT: d-flex e min-vh-100 centralizam e cobrem a tela
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light"> 
      
      {/* Usamos o componente Card do Bootstrap para o formulário */}
      <Card style={{ width: '22rem' }} className="shadow-lg border-0 rounded-4">
        <Card.Body className="p-4 p-md-5">
          <Card.Title className="text-center mb-4 fs-3 fw-bold text-primary">
            AnimalHotels Login
          </Card.Title>
          <Form onSubmit={handleSubmit(onSubmit)}>
            
            {/* Campo E-mail */}
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label className="fw-semibold">E-mail</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="admin@pet.com"
                {...register("email", { required: true })}
              />
              {errors.email && <div className="text-danger small mt-1">E-mail é obrigatório</div>}
            </Form.Group>

            {/* Campo Senha */}
            <Form.Group className="mb-4" controlId="formBasicPassword">
              <Form.Label className="fw-semibold">Senha</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="123"
                {...register("password", { required: true })}
              />
              {errors.password && <div className="text-danger small mt-1">Senha é obrigatória</div>}
            </Form.Group>
            
            {/* Mensagem de Erro */}
            {error && <div className="alert alert-danger p-2 small">{error}</div>}

            {/* Botão Entrar */}
            <Button 
              variant="primary" 
              type="submit" 
              className="w-100 fw-bold" 
              disabled={isLoading}
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
            
            <p className="mt-4 text-center text-muted small">
                Use: <strong>admin@pet.com</strong> / <strong>123</strong>
            </p>
          </Form>
        </Card.Body>
      </Card>
      
    </div>
  );
};

export default LoginPage;