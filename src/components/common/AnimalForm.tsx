// src/components/common/AnimalForm.tsx
import React from 'react';
import { useForm } from 'react-hook-form'; 
import type { SubmitHandler } from 'react-hook-form';
import api from '../../api';
import type { Animal } from '../../types';

interface AnimalFormInputs {
  nome: string;
  especie: 'gato' | 'cachorro';
  raca: string;
  idade: number;
}

interface AnimalFormProps {
  tutorId: string;
  animal: Animal | null; // NOVO: Animal a ser editado
  onSuccess: () => void; 
  onClose: () => void; // NOVO: Função para fechar o modal (se for usado em modal)
}

const AnimalForm: React.FC<AnimalFormProps> = ({ tutorId, animal, onSuccess, onClose }) => {
  const { register, handleSubmit, reset } = useForm<AnimalFormInputs>({
    // Usa 'animal' para preencher os valores padrão (defaultValues)
    defaultValues: animal || { especie: 'cachorro', idade: 1 } as AnimalFormInputs
  });

  // Reseta o formulário quando o modal abre/fecha ou o animal muda
  React.useEffect(() => {
    reset(animal || { especie: 'cachorro', idade: 1 } as AnimalFormInputs);
  }, [animal, reset]);

  const onSubmit: SubmitHandler<AnimalFormInputs> = async (data) => {
    try {
      if (animal) {
        // UPDATE (PUT)
        await api.put(`/animais/${animal.id}`, { ...data, tutorId });
        alert('Animal atualizado com sucesso!');
      } else {
        // CREATE (POST)
        const newAnimal: Omit<Animal, 'id' | 'fotoUrl'> = { ...data, tutorId };
        await api.post('/animais', newAnimal);
        alert('Animal cadastrado com sucesso!');
        reset(); 
      }
      onSuccess();
      onClose(); // Fecha após o sucesso
    } catch (error) {
      console.error("Erro ao salvar animal:", error);
      alert("Erro ao salvar animal.");
    }
  };

  const isEditing = !!animal;

  return (
    <div className="bg-white p-6 rounded-lg shadow-xl">
      <h3 className="text-xl font-bold mb-4 text-indigo-700">{isEditing ? 'Editar Animal' : 'Adicionar Novo Animal'}</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        <input 
          className="shadow border rounded w-full py-2 px-3 text-gray-700"
          placeholder="Nome do Animal"
          {...register("nome", { required: "Nome é obrigatório" })}
        />

        <select 
          className="shadow border rounded w-full py-2 px-3 text-gray-700"
          {...register("especie", { required: "Espécie é obrigatória" })}
        >
          <option value="cachorro">Cachorro</option>
          <option value="gato">Gato</option>
        </select>
        
        <input className="shadow border rounded w-full py-2 px-3 text-gray-700" placeholder="Raça" {...register("raca", { required: "Raça é obrigatória" })} />
        <input type="number" className="shadow border rounded w-full py-2 px-3 text-gray-700" placeholder="Idade" {...register("idade", { required: "Idade é obrigatória", valueAsNumber: true })} />

        <div className="flex justify-end space-x-3 mt-6">
            {isEditing && (
                <button type="button" onClick={onClose} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition">
                    Cancelar
                </button>
            )}
            <button 
                type="submit"
                className={`bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition ${isEditing ? 'w-auto' : 'w-full'}`}
            >
                {isEditing ? 'Salvar Edição' : 'Cadastrar Animal'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default AnimalForm;