// src/pages/Tutores/TutorDetailsPage.tsx
import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import api from '../../api';
import type { Tutor, Animal } from '../../types';
import AnimalForm from '../../components/common/AnimalForm'; 

const TutorDetailsPage: React.FC = () => {
  const { tutorId } = useParams<{ tutorId: string }>(); 
  const [tutor, setTutor] = useState<Tutor | null>(null);
  const [animais, setAnimais] = useState<Animal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // NOVO: Estado para edição do animal
  const [isEditingModalOpen, setIsEditingModalOpen] = useState(false);
  const [animalToEdit, setAnimalToEdit] = useState<Animal | null>(null); 

  const fetchData = useCallback(async () => {
    if (!tutorId) return;
    try {
      setIsLoading(true);
      const tutorRes = await api.get<Tutor>(`/tutores/${tutorId}`);
      setTutor(tutorRes.data);
      const animaisRes = await api.get<Animal[]>(`/animais?tutorId=${tutorId}`);
      setAnimais(animaisRes.data);
    } catch (error) {
      console.error("Erro ao carregar dados do tutor:", error);
    } finally {
      setIsLoading(false);
    }
  }, [tutorId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDeleteAnimal = async (animalId: string) => {
    if (window.confirm('Tem certeza que deseja remover este animal?')) {
      try {
        await api.delete(`/animais/${animalId}`); 
        fetchData(); 
      } catch (error) {
        console.error("Erro ao deletar animal:", error);
      }
    }
  };
  
  const handleEditAnimal = (animal: Animal) => {
      setAnimalToEdit(animal);
      setIsEditingModalOpen(true);
  }
  
  const handleCloseModal = () => {
      setIsEditingModalOpen(false);
      setAnimalToEdit(null);
  }

  if (isLoading) return <Layout><div className="text-center p-8">Carregando detalhes...</div></Layout>;
  if (!tutor) return <Layout><div className="text-center p-8">Tutor não encontrado.</div></Layout>;

  return (
    <Layout>
      <Link to="/tutores" className="text-indigo-600 hover:underline mb-4 block">
        ← Voltar para a Lista de Tutores
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Formulário de Criação (sempre visível) */}
        <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-indigo-600">
                <h2 className="text-2xl font-bold mb-4">Detalhes do Tutor</h2>
                <p><strong>Nome:</strong> {tutor.nome}</p>
                <p><strong>Email:</strong> {tutor.email}</p>
                <p><strong>Telefone:</strong> {tutor.telefone}</p>
            </div>
            
            {/* Componente para CRIAÇÃO DE ANIMAL */}
            <AnimalForm tutorId={tutorId!} animal={null} onSuccess={fetchData} onClose={() => {}} />
        </div>
        
        {/* Coluna de Animais Cadastrados */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Animais de {tutor.nome} ({animais.length})</h2>
          
          <div className="space-y-4">
            {animais.length === 0 ? (
              <p className="text-gray-500">Nenhum animal cadastrado para este tutor.</p>
            ) : (
              animais.map((animal) => (
                <div key={animal.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center hover:shadow-lg transition">
                  <div>
                    <h3 className="font-semibold text-lg">{animal.nome} ({animal.especie})</h3>
                    <p className="text-sm text-gray-600">Raça: {animal.raca} | Idade: {animal.idade} ano(s)</p>
                  </div>
                  <div className="space-x-3">
                    <button 
                        onClick={() => handleEditAnimal(animal)}
                        className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                    >
                        Editar
                    </button>
                    <button 
                      onClick={() => handleDeleteAnimal(animal.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* MODAL DE EDIÇÃO DE ANIMAL */}
      {isEditingModalOpen && (
          <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex justify-center items-center z-50">
              <div className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-md">
                  <AnimalForm 
                      tutorId={tutorId!} 
                      animal={animalToEdit} 
                      onSuccess={fetchData} 
                      onClose={handleCloseModal}
                  />
              </div>
          </div>
      )}
    </Layout>
  );
};

export default TutorDetailsPage;