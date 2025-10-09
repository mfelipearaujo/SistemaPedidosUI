export interface Cliente {
  id: string;
  nome: string;
  email: string;
  cpf: number;
  telefone?: string;
  endereco?: string;
  dataCadastro?: string;
  ativo: boolean;
}

export interface ClienteCreateDto {
  nome: string;
  email: string;
  cpf: number;
  telefone?: string | null;
  endereco?: string | null;
  ativo: boolean;
}

export interface ClienteUpdateDto {
  id: string;
  nome: string;
  email: string;
  cpf: number;
  telefone?: string | null;
  endereco?: string | null;
  ativo: boolean;
}
