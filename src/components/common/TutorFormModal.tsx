// src/components/common/TutorFormModal.tsx
import React from 'react';
import { useForm } from 'react-hook-form'; 
import type { SubmitHandler } from 'react-hook-form';
import api from '../../api';
import type { Tutor } from '../../types';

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

  if (!isOpen) return null;

  const onSubmit: SubmitHandler<TutorFormInputs> = async (data) => {
    try {
      if (tutor) {
        await api.put(`/tutores/${tutor.id}`, data); // UPDATE
      } else {
        await api.post('/tutores', data); // CREATE
      }
      alert(`Tutor ${tutor ? 'atualizado' : 'cadastrado'} com sucesso!`);
      onClose(true);
    } catch (error) {
      console.error("Erro ao salvar tutor:", error);
      onClose(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
        <h3 className="text-xl font-bold mb-4">{tutor ? 'Editar Tutor' : 'Novo Tutor'}</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Nome</label>
            <input className="shadow border rounded w-full py-2 px-3 text-gray-700" {...register("nome", { required: true })} />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">E-mail</label>
            <input type="email" className="shadow border rounded w-full py-2 px-3 text-gray-700" {...register("email", { required: true })} />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Telefone</label>
            <input className="shadow border rounded w-full py-2 px-3 text-gray-700" {...register("telefone")} />
          </div>
          <div className="flex justify-end mt-6">
            <button type="button" onClick={() => onClose()} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2">
              Cancelar
            </button>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TutorFormModal;