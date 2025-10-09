import http from './http';
import { Produto, ProdutoCreateDto, ProdutoUpdateDto } from '@/types/produto';

export const produtosApi = {
  getAll: async (): Promise<Produto[]> => {
    const response = await http.get('/api/v1/produtos');
    return response.data;
  },

  getById: async (id: string): Promise<Produto> => {
    const response = await http.get(`/api/v1/produtos/${id}`);
    return response.data;
  },

  create: async (data: ProdutoCreateDto): Promise<Produto> => {
    const response = await http.post('/api/v1/produtos', data);
    return response.data;
  },

  update: async (id: string, data: ProdutoUpdateDto): Promise<Produto> => {
    const response = await http.put(`/api/v1/produtos/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await http.delete(`/api/v1/produtos/${id}`);
  },
};
