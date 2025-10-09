import { format } from "date-fns";
import { Pedido } from "@/types/pedido";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PedidoDetailProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pedido: Pedido | null;
}

export function PedidoDetail({ open, onOpenChange, pedido }: PedidoDetailProps) {
  if (!pedido) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Detalhes do Pedido</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">ID do Pedido</p>
              <p className="font-mono text-sm">{pedido.id}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Cliente</p>
              <p className="font-medium">{pedido.clienteNome || "-"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Data de Criação</p>
              <p>
                {pedido.dataCriacao
                  ? format(new Date(pedido.dataCriacao), "dd/MM/yyyy HH:mm")
                  : "-"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Valor Total</p>
              <p className="text-lg font-bold text-primary">
                R${" "}
                {pedido.valorTotal
                  ? pedido.valorTotal.toFixed(2).replace(".", ",")
                  : "0,00"}
              </p>
            </div>
          </div>

          {pedido.observacoes && (
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Observações</p>
              <p className="text-sm border rounded-lg p-3 bg-muted/50">
                {pedido.observacoes}
              </p>
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Itens do Pedido ({pedido.itens?.length || 0})
            </p>
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produto</TableHead>
                    <TableHead className="text-center">Quantidade</TableHead>
                    <TableHead className="text-right">Preço Unit.</TableHead>
                    <TableHead className="text-right">Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pedido.itens && pedido.itens.length > 0 ? (
                    pedido.itens.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {item.produtoNome || item.produtoId}
                        </TableCell>
                        <TableCell className="text-center">
                          {item.quantidade}
                        </TableCell>
                        <TableCell className="text-right">
                          {item.precoUnitario
                            ? `R$ ${item.precoUnitario.toFixed(2).replace(".", ",")}`
                            : "-"}
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {item.precoUnitario
                            ? `R$ ${(item.precoUnitario * item.quantidade)
                                .toFixed(2)
                                .replace(".", ",")}`
                            : "-"}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="text-center text-muted-foreground"
                      >
                        Nenhum item no pedido
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
