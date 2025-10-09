import http from './http';
import { Pedido, PedidoCreateDto, PedidoUpdateDto } from '@/types/pedido';

export const pedidosApi = {
  getAll: async (): Promise<Pedido[]> => {
    const response = await http.get('/api/v1/pedidos');
    return response.data;
  },

  getById: async (id: string): Promise<Pedido> => {
    const response = await http.get(`/api/v1/pedidos/${id}`);
    return response.data;
  },

  create: async (data: PedidoCreateDto): Promise<Pedido> => {
    const response = await http.post('/api/v1/pedidos', data);
    return response.data;
  },

  update: async (id: string, data: PedidoUpdateDto): Promise<Pedido> => {
    const response = await http.put(`/api/v1/pedidos/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await http.delete(`/api/v1/pedidos/${id}`);
  },
};
