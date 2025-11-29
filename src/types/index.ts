export interface Tutor {
  id: string;
  nome: string;
  email: string;
  telefone: string;
}

export interface Animal {
  id: string;
  nome: string;
  especie: 'gato' | 'cachorro';
  raca: string;
  idade: number;
  fotoUrl?: string;
  tutorId: string;
}

export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  id: string;
  email: string;
  password?: string; 
  token: string;
}