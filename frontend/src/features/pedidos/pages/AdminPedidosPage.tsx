import { useState } from "react";
import { useUsuarios } from "@/features/usuarios";
import { handleApiError } from "@/shared/api/handleApiError";
import { EstadoCarga, EstadoError, EstadoVacio } from "@/shared/components";
import { Encabezado } from "@/shared/components/Encabezado";
import { BadgeEstado } from "@/shared/ui/BadgeEstado";
import { Modal } from "@/shared/ui/Modal";
import { formatearPrecio } from "@/shared/utils/formato";
import { PedidoDetalle } from "../components/PedidoDetalle";
import { TablaPedidos } from "../components/TablaPedidos";
import { useCambiarEstadoPedido, usePedidos } from "../hooks/usePedidos";
import type { EstadoPedido, Pedido } from "../types/pedido.types";

export const AdminPedidosPage = () => {
  const [filtroEstado, setFiltroEstado] = useState<EstadoPedido | "">("");
  const [detalle, setDetalle] = useState<Pedido | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const { data, isLoading, isError, error } = usePedidos({ skip: 0, limit: 100, estado: filtroEstado || undefined });
  const cambiarEstado = useCambiarEstadoPedido();
  const { usuarios } = useUsuarios();
  const nombreCliente = (id: number) => usuarios.find((u) => u.id === id)?.full_name ?? `Usuario #${id}`;

  const aplicar = (pedido: Pedido, estado: EstadoPedido) => {
    if (estado === "CANCELADO" && !window.confirm(`¿Cancelar el pedido #${pedido.id}? Se restituye el stock.`)) return;
    setMensaje(null);
    cambiarEstado.mutate(
      { id: pedido.id, estado },
      {
        onSuccess: (p) => setMensaje(`Pedido #${p.id} actualizado a ${p.estado}.`),
        onError: (e) => setMensaje(handleApiError(e)),
      },
    );
  };

  return (
    <>
      <Encabezado titulo="Pedidos" subtitulo="Avanzá o cancelá los pedidos según su estado">
        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value as EstadoPedido | "")}
          className="rounded border border-gray-300 bg-white px-3 py-2"
        >
          <option value="">Todos los estados</option>
          <option value="PENDIENTE">Pendientes</option>
          <option value="EN_PREPARACION">En preparación</option>
          <option value="ENTREGADO">Entregados</option>
          <option value="CANCELADO">Cancelados</option>
        </select>
      </Encabezado>

      {mensaje && <p className="mb-4 rounded bg-brand-light p-3 text-sm font-semibold text-brand">{mensaje}</p>}
      {isLoading && <EstadoCarga mensaje="Cargando pedidos..." />}
      {isError && <EstadoError mensaje={handleApiError(error)} />}
      {data && data.items.length === 0 && <EstadoVacio mensaje="No hay pedidos con ese estado." />}
      {data && data.items.length > 0 && (
        <TablaPedidos
          pedidos={data.items}
          nombreCliente={nombreCliente}
          enProceso={cambiarEstado.isPending}
          onDetalle={setDetalle}
          onCambiarEstado={aplicar}
        />
      )}

      {detalle && (
        <Modal titulo={`Pedido #${detalle.id}`} onClose={() => setDetalle(null)}>
          <div className="flex items-center justify-between">
            <p className="font-semibold">Cliente: {nombreCliente(detalle.usuario_id)}</p>
            <BadgeEstado estado={detalle.estado} />
          </div>
          <PedidoDetalle pedido={detalle} />
          <p className="mt-4 text-right text-lg font-extrabold text-brand">Total: {formatearPrecio(detalle.total)}</p>
        </Modal>
      )}
    </>
  );
};