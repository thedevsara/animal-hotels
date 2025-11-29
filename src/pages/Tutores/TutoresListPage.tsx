// src/pages/Tutores/TutoresListPage.tsx
import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../../components/layout/Layout';
import api from '../../api';
import type { Tutor } from '../../types';
import { Link } from 'react-router-dom';
import TutorFormModal from '../../components/common/TutorFormModal';
import { Table, Button } from 'react-bootstrap'; // Componentes Bootstrap

const TutoresListPage: React.FC = () => {
  // ... (lógica de estado e funções: fetch, handleDelete, handleEdit, handleCloseModal)

  const [tutores, setTutores] = useState<Tutor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTutor, setEditingTutor] = useState<Tutor | null>(null);

  const fetchTutores = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await api.get<Tutor[]>('/tutores');
      setTutores(response.data);
    } catch (error) {
      console.error("Erro ao carregar tutores:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTutores();
  }, [fetchTutores]);

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este tutor?')) {
      try {
        await api.delete(`/tutores/${id}`); 
        fetchTutores(); 
      } catch (error) {
        console.error("Erro ao deletar tutor:", error);
        alert("Erro ao deletar tutor. Verifique o console.");
      }
    }
  };

  const handleEdit = (tutor: Tutor) => {
    setEditingTutor(tutor);
    setIsModalOpen(true);
  };

  const handleCloseModal = (didUpdate: boolean = false) => {
    setIsModalOpen(false);
    setEditingTutor(null);
    if (didUpdate) {
      fetchTutores();
    }
  };

  if (isLoading) return <Layout><div className="text-center p-8">Carregando tutores...</div></Layout>;

  return (
    <Layout>
      {/* Header da Página com título e botão */}
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
        <h1 className="fw-bold text-dark">Gerenciar Tutores</h1>
        <Button variant="success" onClick={() => setIsModalOpen(true)}>
          + Novo Tutor
        </Button>
      </div>

      {tutores.length === 0 ? (
        <div className="alert alert-info text-center mt-4">
          Nenhum tutor cadastrado. Comece adicionando um!
        </div>
      ) : (
        // Tabela Bootstrap
        <Table striped bordered hover responsive className="shadow-sm mt-4">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th className="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {tutores.map((tutor) => (
                <tr key={tutor.id}>
                  <td>
                    {/* Link para a Fase 4 (Detalhes) */}
                    <Link to={`/tutores/${tutor.id}`} className="fw-semibold text-decoration-none">
                        {tutor.nome}
                    </Link>
                  </td>
                  <td>{tutor.email}</td>
                  <td className="text-center">
                    <Button size="sm" variant="outline-warning" onClick={() => handleEdit(tutor)} className="me-2">
                      Editar
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(tutor.id)}>
                      Excluir
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
      )}
      
      <TutorFormModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        tutor={editingTutor}
      />
    </Layout>
  );
};

export default TutoresListPage;