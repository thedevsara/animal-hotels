// src/components/common/AnimalForm.tsx
import React from 'react';
import { useForm } from 'react-hook-form'; 
import type { SubmitHandler } from 'react-hook-form';
import api from '../../api';
import type { Animal } from '../../types';
import { Form, Button, Card } from 'react-bootstrap'; // Importar componentes Bootstrap

interface AnimalFormInputs {
  nome: string;
  especie: string;
  raca: string;
  idade: number;
}

interface AnimalFormProps {
  tutorId: string;
  animal: Animal | null;
  onSuccess: (didUpdate: boolean) => void;
  onClose: () => void;
}

const AnimalForm: React.FC<AnimalFormProps> = ({ tutorId, animal, onSuccess, onClose }) => {
  const isEditing = !!animal;
  const { register, handleSubmit, reset } = useForm<AnimalFormInputs>({
    defaultValues: animal || { nome: '', especie: '', raca: '', idade: 1 }
  });

  React.useEffect(() => {
    reset(animal || { nome: '', especie: '', raca: '', idade: 1 });
  }, [animal, reset]);

  const onSubmit: SubmitHandler<AnimalFormInputs> = async (data) => {
    try {
      const dataWithTutor = { ...data, tutorId: tutorId };
      if (isEditing) {
        await api.put(`/animais/${animal!.id}`, dataWithTutor); 
      } else {
        await api.post('/animais', dataWithTutor); 
      }
      onSuccess(true);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      alert(`Erro ao ${isEditing ? 'atualizar' : 'cadastrar'} animal.`);
      onSuccess(false); // Indica que houve um erro, mas fecha o formulário
    }
  };


  const formContent = (
    <Form onSubmit={handleSubmit(onSubmit)}>
        <h5 className="fw-bold mb-3">{isEditing ? 'Editar Animal' : 'Cadastrar Novo Animal'}</h5>
        
        <Form.Group className="mb-3" controlId="animalNome">
            <Form.Label>Nome</Form.Label>
            <Form.Control type="text" {...register("nome", { required: true })} />
        </Form.Group>
        
        <div className="row">
            <Form.Group className="mb-3 col-6" controlId="animalEspecie">
                <Form.Label>Espécie</Form.Label>
                <Form.Control type="text" {...register("especie", { required: true })} />
            </Form.Group>
            <Form.Group className="mb-3 col-6" controlId="animalRaca">
                <Form.Label>Raça</Form.Label>
                <Form.Control type="text" {...register("raca")} />
            </Form.Group>
        </div>

        <Form.Group className="mb-3" controlId="animalIdade">
            <Form.Label>Idade (anos)</Form.Label>
            <Form.Control type="number" min="0" {...register("idade", { required: true, valueAsNumber: true })} />
        </Form.Group>

        <div className="d-flex justify-content-end gap-2 mt-4">
            {isEditing && (
                <Button variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>
            )}
            <Button variant="success" type="submit">
                {isEditing ? 'Atualizar Animal' : 'Salvar Animal'}
            </Button>
        </div>
    </Form>
  );

 
  return isEditing ? formContent : (
      <Card className="shadow-sm">
          <Card.Body>
              {formContent}
          </Card.Body>
      </Card>
  );
};

export default AnimalForm;