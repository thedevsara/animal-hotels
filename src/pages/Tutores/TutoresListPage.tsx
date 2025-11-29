// src/pages/Tutores/TutoresListPage.tsx (Implementação do CRUD)
import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../../components/layout/Layout';
import api from '../../api';
import type { Tutor } from '../../types';
import { Link } from 'react-router-dom';
import TutorFormModal from '../../components/common/TutorFormModal'; // Deve estar criado

const TutoresListPage: React.FC = () => {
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
        await api.delete(`/tutores/${id}`); // DELETE
        fetchTutores(); // Recarrega a lista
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
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-3xl font-extrabold text-indigo-900">Gerenciar Tutores</h1>
        <button
          onClick={() => setIsModalOpen(true)}

          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-md transition duration-200 shadow-md"
        >
          + Novo Tutor
        </button>
      </div>

      {tutores.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-lg shadow-md">
          <p className="text-xl text-gray-500">Nenhum tutor cadastrado. Comece adicionando um!</p>
        </div>
      ) : (
        <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nome</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {tutores.map((tutor) => (
                <tr key={tutor.id} className="hover:bg-gray-50 transition duration-100">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-600">
                    <Link to={`/tutores/${tutor.id}`} className="hover:text-indigo-800 transition duration-150">
                        {tutor.nome}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{tutor.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <button onClick={() => handleEdit(tutor)} className="text-indigo-600 hover:text-indigo-800 transition mr-4">
                      Editar
                    </button>
                    <button onClick={() => handleDelete(tutor.id)} className="text-red-600 hover:text-red-800 transition">
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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