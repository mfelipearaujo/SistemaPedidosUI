import http from './http';
import { Cliente, ClienteCreateDto, ClienteUpdateDto } from '@/types/cliente';

export const clientesApi = {
  getAll: async (): Promise<Cliente[]> => {
    const response = await http.get('/api/v1/clientes');
    return response.data;
  },

  getById: async (id: string): Promise<Cliente> => {
    const response = await http.get(`/api/v1/clientes/${id}`);
    return response.data;
  },

  create: async (data: ClienteCreateDto): Promise<Cliente> => {
    const response = await http.post('/api/v1/clientes', data);
    return response.data;
  },

  update: async (id: string, data: ClienteUpdateDto): Promise<Cliente> => {
    const response = await http.put(`/api/v1/clientes/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await http.delete(`/api/v1/clientes/${id}`);
  },
};
