import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Plus, Pencil, Trash2, Search, Eye } from "lucide-react";
import { toast } from "react-hot-toast";
import { pedidosApi } from "@/api/pedidos";
import { Pedido } from "@/types/pedido";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { PedidoForm } from "./PedidoForm";
import { PedidoDetail } from "./PedidoDetail";

export function PedidosList() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [filteredPedidos, setFilteredPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPedido, setSelectedPedido] = useState<Pedido | null>(null);
  const [pedidoToDelete, setPedidoToDelete] = useState<string | null>(null);

  const loadPedidos = async () => {
    try {
      setLoading(true);
      const data = await pedidosApi.getAll();
      setPedidos(data);
      setFilteredPedidos(data);
    } catch (error) {
      toast.error("Erro ao carregar pedidos");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPedidos();
  }, []);

  useEffect(() => {
    const filtered = pedidos.filter(
      (pedido) =>
        pedido.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (pedido.clienteNome &&
          pedido.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredPedidos(filtered);
  }, [searchTerm, pedidos]);

  const handleEdit = (pedido: Pedido) => {
    setSelectedPedido(pedido);
    setFormOpen(true);
  };

  const handleView = (pedido: Pedido) => {
    setSelectedPedido(pedido);
    setDetailOpen(true);
  };

  const handleDelete = async () => {
    if (!pedidoToDelete) return;

    try {
      await pedidosApi.delete(pedidoToDelete);
      toast.success("Pedido excluído com sucesso");
      loadPedidos();
    } catch (error) {
      toast.error("Erro ao excluir pedido");
      console.error(error);
    } finally {
      setDeleteDialogOpen(false);
      setPedidoToDelete(null);
    }
  };

  const openDeleteDialog = (id: string) => {
    setPedidoToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleFormSuccess = () => {
    setFormOpen(false);
    setSelectedPedido(null);
    loadPedidos();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Carregando pedidos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por ID ou cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Pedido
        </Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Valor Total</TableHead>
              <TableHead>Qtd. Itens</TableHead>
              <TableHead>Data Criação</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPedidos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  Nenhum pedido encontrado
                </TableCell>
              </TableRow>
            ) : (
              filteredPedidos.map((pedido) => (
                <TableRow key={pedido.id}>
                  <TableCell className="font-mono text-sm">
                    {pedido.id.substring(0, 8)}...
                  </TableCell>
                  <TableCell className="font-medium">
                    {pedido.clienteNome || "-"}
                  </TableCell>
                  <TableCell>
                    R${" "}
                    {pedido.valorTotal
                      ? pedido.valorTotal.toFixed(2).replace(".", ",")
                      : "0,00"}
                  </TableCell>
                  <TableCell>{pedido.itens?.length || 0}</TableCell>
                  <TableCell>
                    {pedido.dataCriacao
                      ? format(new Date(pedido.dataCriacao), "dd/MM/yyyy HH:mm")
                      : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleView(pedido)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(pedido)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openDeleteDialog(pedido.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <PedidoForm
        open={formOpen}
        onOpenChange={setFormOpen}
        pedido={selectedPedido}
        onSuccess={handleFormSuccess}
      />

      <PedidoDetail
        open={detailOpen}
        onOpenChange={setDetailOpen}
        pedido={selectedPedido}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDelete}
        title="Excluir Pedido"
        description="Deseja realmente excluir este pedido? Esta ação não pode ser desfeita."
      />
    </div>
  );
}
