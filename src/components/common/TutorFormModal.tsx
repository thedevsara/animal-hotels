// src/components/common/TutorFormModal.tsx
import React from 'react';
import { useForm } from 'react-hook-form'; 
import type { SubmitHandler } from 'react-hook-form';
import api from '../../api';
import type { Tutor } from '../../types';

// IMPORTAÇÕES ESSENCIAIS DO BOOTSTRAP
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

interface TutorFormInputs {
  nome: string;
  email: string;
  telefone: string;
}

interface TutorFormModalProps {
  isOpen: boolean;
  onClose: (didUpdate?: boolean) => void;
  tutor: Tutor | null; 
}

const TutorFormModal: React.FC<TutorFormModalProps> = ({ isOpen, onClose, tutor }) => {
  const { register, handleSubmit, reset } = useForm<TutorFormInputs>({
    defaultValues: tutor || { nome: '', email: '', telefone: '' }
  });

  React.useEffect(() => {
    reset(tutor || { nome: '', email: '', telefone: '' });
  }, [tutor, isOpen, reset]);

  // Se não estiver aberto, o Modal do React Bootstrap já se encarrega de não renderizar.
  // Não precisamos do if (!isOpen) return null; aqui, o Modal cuida do 'show'.

  const onSubmit: SubmitHandler<TutorFormInputs> = async (data) => {
    try {
      if (tutor) {
        await api.put(`/tutores/${tutor.id}`, data); 
      } else {
        await api.post('/tutores', data); 
      }
      onClose(true); // Fecha e indica atualização
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      alert("Erro ao salvar tutor.");
      onClose(false);
    }
  };

  return (
    // ⚠️ COMPONENTE MODAL DO BOOTSTRAP: Centraliza e cria a sobreposição
    <Modal show={isOpen} onHide={() => onClose()} centered>
      
      <Modal.Header closeButton>
        <Modal.Title>{tutor ? 'Editar Tutor' : 'Novo Tutor'}</Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Body>
          
          <Form.Group className="mb-3" controlId="formNome">
            <Form.Label>Nome</Form.Label>
            <Form.Control type="text" {...register("nome", { required: true })} />
          </Form.Group>
          
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>E-mail</Form.Label>
            <Form.Control type="email" {...register("email", { required: true })} />
          </Form.Group>
          
          <Form.Group className="mb-3" controlId="formTelefone">
            <Form.Label>Telefone</Form.Label>
            <Form.Control type="tel" {...register("telefone")} />
          </Form.Group>
          
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="secondary" onClick={() => onClose()}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit">
            Salvar
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default TutorFormModal;