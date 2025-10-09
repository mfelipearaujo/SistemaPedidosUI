export interface ItemPedido {
  produtoId: string;
  quantidade: number;
  produtoNome?: string;
  precoUnitario?: number;
}

export interface Pedido {
  id: string;
  clienteId: string;
  clienteNome?: string;
  observacoes?: string;
  valorTotal?: number;
  dataCriacao?: string;
  itens: ItemPedido[];
}

export interface PedidoCreateDto {
  clienteId: string;
  observacoes?: string | null;
  itens: {
    produtoId: string;
    quantidade: number;
  }[];
}

export interface PedidoUpdateDto {
  clienteId: string;
  observacoes?: string | null;
  itens: {
    produtoId: string;
    quantidade: number;
  }[];
}
