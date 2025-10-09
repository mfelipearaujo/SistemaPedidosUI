import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { produtosApi } from "@/api/produtos";
import { Produto, ProdutoCreateDto, ProdutoUpdateDto } from "@/types/produto";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface ProdutoFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  produto: Produto | null;
  onSuccess: () => void;
}

export function ProdutoForm({
  open,
  onOpenChange,
  produto,
  onSuccess,
}: ProdutoFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    preco: "",
    estoque: "",
    codigo: "",
    ativo: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (produto) {
      setFormData({
        nome: produto.nome,
        descricao: produto.descricao || "",
        preco: (produto.preco ?? "").toString(),
        estoque: (produto.estoque ?? "").toString(),
        codigo: produto.codigo,
        ativo: produto.ativo,
      });
    } else {
      setFormData({
        nome: "",
        descricao: "",
        preco: "",
        estoque: "",
        codigo: "",
        ativo: true,
      });
    }
    setErrors({});
  }, [produto, open]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nome.trim()) {
      newErrors.nome = "Nome é obrigatório";
    }

    if (!formData.codigo.trim()) {
      newErrors.codigo = "Código é obrigatório";
    }

    if (!formData.preco.trim()) {
      newErrors.preco = "Preço é obrigatório";
    } else if (parseFloat(formData.preco) <= 0) {
      newErrors.preco = "Preço deve ser maior que zero";
    }

    if (!formData.estoque.trim()) {
      newErrors.estoque = "Estoque é obrigatório";
    } else if (parseInt(formData.estoque) < 0) {
      newErrors.estoque = "Estoque não pode ser negativo";
    }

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

      if (produto) {
        const updateData: ProdutoUpdateDto = {
          id: produto.id,
          nome: formData.nome,
          descricao: formData.descricao || null,
          preco: parseFloat(formData.preco),
          estoque: parseInt(formData.estoque),
          codigo: formData.codigo,
          ativo: formData.ativo,
        };
        await produtosApi.update(produto.id, updateData);
        toast.success("Produto atualizado com sucesso");
      } else {
        const createData: ProdutoCreateDto = {
          nome: formData.nome,
          descricao: formData.descricao || null,
          preco: parseFloat(formData.preco),
          estoque: parseInt(formData.estoque),
          codigo: formData.codigo,
          ativo: formData.ativo,
        };
        await produtosApi.create(createData);
        toast.success("Produto criado com sucesso");
      }

      onSuccess();
    } catch (error) {
      toast.error(produto ? "Erro ao atualizar produto" : "Erro ao criar produto");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {produto ? "Editar Produto" : "Novo Produto"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome *</Label>
              <Input
                id="nome"
                value={formData.nome}
                onChange={(e) =>
                  setFormData({ ...formData, nome: e.target.value })
                }
                className={errors.nome ? "border-destructive" : ""}
              />
              {errors.nome && (
                <p className="text-sm text-destructive">{errors.nome}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="codigo">Código *</Label>
              <Input
                id="codigo"
                value={formData.codigo}
                onChange={(e) =>
                  setFormData({ ...formData, codigo: e.target.value })
                }
                className={errors.codigo ? "border-destructive" : ""}
              />
              {errors.codigo && (
                <p className="text-sm text-destructive">{errors.codigo}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="preco">Preço *</Label>
              <Input
                id="preco"
                type="number"
                step="0.01"
                value={formData.preco}
                onChange={(e) =>
                  setFormData({ ...formData, preco: e.target.value })
                }
                className={errors.preco ? "border-destructive" : ""}
              />
              {errors.preco && (
                <p className="text-sm text-destructive">{errors.preco}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="estoque">Estoque *</Label>
              <Input
                id="estoque"
                type="number"
                value={formData.estoque}
                onChange={(e) =>
                  setFormData({ ...formData, estoque: e.target.value })
                }
                className={errors.estoque ? "border-destructive" : ""}
              />
              {errors.estoque && (
                <p className="text-sm text-destructive">{errors.estoque}</p>
              )}
            </div>

            <div className="col-span-2 space-y-2">
              <Label htmlFor="descricao">Descrição</Label>
              <Textarea
                id="descricao"
                value={formData.descricao}
                onChange={(e) =>
                  setFormData({ ...formData, descricao: e.target.value })
                }
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="ativo"
                checked={formData.ativo}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, ativo: checked })
                }
              />
              <Label htmlFor="ativo">Produto Ativo</Label>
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
