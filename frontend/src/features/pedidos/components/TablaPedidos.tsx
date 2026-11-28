import { createColumnHelper } from "@tanstack/react-table";
import { TablaDatos } from "@/shared/components/TablaDatos";
import { useTabla } from "@/shared/components/useTabla";
import { BadgeEstado } from "@/shared/ui/BadgeEstado";
import { Button } from "@/shared/ui/Button";
import { formatearFecha, formatearPrecio } from "@/shared/utils/formato";
import type { EstadoPedido, Pedido } from "../types/pedido.types";

const columnHelper = createColumnHelper<Pedido>();

const SIGUIENTE: Partial<Record<EstadoPedido, { estado: EstadoPedido; texto: string }>> = {
  PENDIENTE: { estado: "EN_PREPARACION", texto: "Preparar" },
  EN_PREPARACION: { estado: "ENTREGADO", texto: "Entregar" },
};

interface TablaPedidosProps {
  pedidos: Pedido[];
  nombreCliente: (id: number) => string;
  enProceso: boolean;
  onDetalle: (pedido: Pedido) => void;
  onCambiarEstado: (pedido: Pedido, estado: EstadoPedido) => void;
}

export const TablaPedidos = ({ pedidos, nombreCliente, enProceso, onDetalle, onCambiarEstado }: TablaPedidosProps) => {
  const columns = [
    columnHelper.accessor("id", { header: "#" }),
    columnHelper.accessor("created_at", { header: "Fecha", cell: (info) => formatearFecha(info.getValue()) }),
    columnHelper.accessor("usuario_id", { header: "Cliente", cell: (info) => nombreCliente(info.getValue()) }),
    columnHelper.accessor("total", { header: "Total", cell: (info) => formatearPrecio(info.getValue()) }),
    columnHelper.accessor("estado", { header: "Estado", cell: (info) => <BadgeEstado estado={info.getValue()} /> }),
    columnHelper.display({
      id: "acciones",
      header: "Acciones",
      cell: ({ row }) => {
        const pedido = row.original;
        const siguiente = SIGUIENTE[pedido.estado];
        const terminal = pedido.estado === "ENTREGADO" || pedido.estado === "CANCELADO";
        return (
          <div className="flex flex-wrap justify-end gap-2">
            <Button variante="outline" className="px-3 py-1 text-sm" onClick={() => onDetalle(pedido)}>Detalle</Button>
            {siguiente && (
              <Button className="px-3 py-1 text-sm" onClick={() => onCambiarEstado(pedido, siguiente.estado)} disabled={enProceso}>
                {siguiente.texto}
              </Button>
            )}
            {!terminal && (
              <Button variante="danger" className="px-3 py-1 text-sm" onClick={() => onCambiarEstado(pedido, "CANCELADO")} disabled={enProceso}>
                Cancelar
              </Button>
            )}
          </div>
        );
      },
    }),
  ];

  const table = useTabla(pedidos, columns, 10);

  return <TablaDatos table={table} />;
};