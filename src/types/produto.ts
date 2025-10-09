export interface Produto {
  id: string;
  nome: string;
  descricao?: string;
  preco: number;
  estoque: number;
  codigo: string;
  dataCadastro?: string;
  ativo: boolean;
}

export interface ProdutoCreateDto {
  nome: string;
  descricao?: string | null;
  preco: number;
  estoque: number;
  codigo: string;
  ativo: boolean;
}

export interface ProdutoUpdateDto {
  id: string;
  nome: string;
  descricao?: string | null;
  preco: number;
  estoque: number;
  codigo: string;
  ativo: boolean;
}
