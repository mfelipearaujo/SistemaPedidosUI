import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import { pedidosApi } from "@/api/pedidos";
import { clientesApi } from "@/api/clientes";
import { produtosApi } from "@/api/produtos";
import { Pedido, PedidoCreateDto, PedidoUpdateDto } from "@/types/pedido";
import { Cliente } from "@/types/cliente";
import { Produto } from "@/types/produto";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface PedidoFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pedido: Pedido | null;
  onSuccess: () => void;
}

interface ItemForm {
  produtoId: string;
  quantidade: number;
}

export function PedidoForm({
  open,
  onOpenChange,
  pedido,
  onSuccess,
}: PedidoFormProps) {
  const [loading, setLoading] = useState(false);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [formData, setFormData] = useState({
    clienteId: "",
    observacoes: "",
    itens: [] as ItemForm[],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      loadClientes();
      loadProdutos();
    }
  }, [open]);

  useEffect(() => {
    if (pedido) {
      setFormData({
        clienteId: pedido.clienteId,
        observacoes: pedido.observacoes || "",
        itens: (pedido.itens || []).map((item) => ({
          produtoId: item.produtoId,
          quantidade: item.quantidade,
        })),
      });
    } else {
      setFormData({
        clienteId: "",
        observacoes: "",
        itens: [],
      });
    }
    setErrors({});
  }, [pedido, open]);

  const loadClientes = async () => {
    try {
      const data = await clientesApi.getAll();
      setClientes(data.filter((c) => c.ativo));
    } catch (error) {
      toast.error("Erro ao carregar clientes");
      console.error(error);
    }
  };

  const loadProdutos = async () => {
    try {
      const data = await produtosApi.getAll();
      setProdutos(data.filter((p) => p.ativo));
    } catch (error) {
      toast.error("Erro ao carregar produtos");
      console.error(error);
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      itens: [...formData.itens, { produtoId: "", quantidade: 1 }],
    });
  };

  const removeItem = (index: number) => {
    const newItens = formData.itens.filter((_, i) => i !== index);
    setFormData({ ...formData, itens: newItens });
  };

  const updateItem = (index: number, field: keyof ItemForm, value: string | number) => {
    const newItens = [...formData.itens];
    newItens[index] = { ...newItens[index], [field]: value };
    setFormData({ ...formData, itens: newItens });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.clienteId) {
      newErrors.clienteId = "Cliente é obrigatório";
    }

    if (formData.itens.length === 0) {
      newErrors.itens = "Adicione pelo menos um item ao pedido";
    }

    formData.itens.forEach((item, index) => {
      if (!item.produtoId) {
        newErrors[`item${index}produto`] = "Produto é obrigatório";
      }
      if (item.quantidade < 1) {
        newErrors[`item${index}quantidade`] = "Quantidade deve ser maior que zero";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      setLoading(true);

      if (pedido) {
        const updateData: PedidoUpdateDto = {
          clienteId: formData.clienteId,
          observacoes: formData.observacoes || null,
          itens: formData.itens,
        };
        await pedidosApi.update(pedido.id, updateData);
        toast.success("Pedido atualizado com sucesso");
      } else {
        const createData: PedidoCreateDto = {
          clienteId: formData.clienteId,
          observacoes: formData.observacoes || null,
          itens: formData.itens,
        };
        await pedidosApi.create(createData);
        toast.success("Pedido criado com sucesso");
      }

      onSuccess();
    } catch (error) {
      toast.error(pedido ? "Erro ao atualizar pedido" : "Erro ao criar pedido");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {pedido ? "Editar Pedido" : "Novo Pedido"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="clienteId">Cliente *</Label>
            <Select
              value={formData.clienteId}
              onValueChange={(value) =>
                setFormData({ ...formData, clienteId: value })
              }
            >
              <SelectTrigger className={errors.clienteId ? "border-destructive" : ""}>
                <SelectValue placeholder="Selecione um cliente" />
              </SelectTrigger>
              <SelectContent>
                {clientes.map((cliente) => (
                  <SelectItem key={cliente.id} value={cliente.id}>
                    {cliente.nome} - {cliente.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.clienteId && (
              <p className="text-sm text-destructive">{errors.clienteId}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="observacoes">Observações</Label>
            <Textarea
              id="observacoes"
              value={formData.observacoes}
              onChange={(e) =>
                setFormData({ ...formData, observacoes: e.target.value })
              }
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Itens do Pedido *</Label>
              <Button type="button" variant="outline" size="sm" onClick={addItem}>
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Item
              </Button>
            </div>

            {errors.itens && (
              <p className="text-sm text-destructive">{errors.itens}</p>
            )}

            <div className="space-y-3 border rounded-lg p-4">
              {formData.itens.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Nenhum item adicionado
                </p>
              ) : (
                formData.itens.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-12 gap-2 items-start p-3 border rounded-lg"
                  >
                    <div className="col-span-7 space-y-2">
                      <Label>Produto</Label>
                      <Select
                        value={item.produtoId}
                        onValueChange={(value) =>
                          updateItem(index, "produtoId", value)
                        }
                      >
                        <SelectTrigger
                          className={
                            errors[`item${index}produto`] ? "border-destructive" : ""
                          }
                        >
                          <SelectValue placeholder="Selecione um produto" />
                        </SelectTrigger>
                        <SelectContent>
                          {produtos.map((produto) => (
                            <SelectItem key={produto.id} value={produto.id}>
                              {produto.nome} - R${" "}
                              {produto.preco.toFixed(2).replace(".", ",")}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors[`item${index}produto`] && (
                        <p className="text-sm text-destructive">
                          {errors[`item${index}produto`]}
                        </p>
                      )}
                    </div>

                    <div className="col-span-4 space-y-2">
                      <Label>Quantidade</Label>
                      <Input
                        type="number"
                        min="1"
                        value={item.quantidade}
                        onChange={(e) =>
                          updateItem(index, "quantidade", parseInt(e.target.value) || 0)
                        }
                        className={
                          errors[`item${index}quantidade`] ? "border-destructive" : ""
                        }
                      />
                      {errors[`item${index}quantidade`] && (
                        <p className="text-sm text-destructive">
                          {errors[`item${index}quantidade`]}
                        </p>
                      )}
                    </div>

                    <div className="col-span-1 flex items-end">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(index)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Salvando..." : "Salvar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
