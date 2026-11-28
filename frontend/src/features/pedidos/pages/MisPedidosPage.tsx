import { useState } from "react";
import { handleApiError } from "@/shared/api/handleApiError";
import { Encabezado } from "@/shared/components/Encabezado";
import { EstadoCarga, EstadoError, EstadoVacio } from "@/shared/components";
import { Paginacion } from "@/shared/components/Paginacion";
import { BadgeEstado } from "@/shared/ui/BadgeEstado";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { formatearFecha, formatearPrecio } from "@/shared/utils/formato";
import { PedidoDetalle } from "../components/PedidoDetalle";
import { useCancelarPedido, usePedidos } from "../hooks/usePedidos";
import type { Pedido } from "../types/pedido.types";

const POR_PAGINA = 5;

export const MisPedidosPage = () => {
  const [pagina, setPagina] = useState(0);
  const [abierto, setAbierto] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const { data, isLoading, isError, error } = usePedidos({ skip: pagina * POR_PAGINA, limit: POR_PAGINA });
  const cancelar = useCancelarPedido();

  const handleCancelar = (pedido: Pedido) => {
    if (!window.confirm(`¿Cancelar el pedido #${pedido.id}? El stock se restituye.`)) return;
    setMensaje(null);
    cancelar.mutate(pedido.id, {
      onSuccess: () => setMensaje(`Pedido #${pedido.id} cancelado.`),
      onError: (e) => setMensaje(handleApiError(e)),
    });
  };

  return (
    <>
      <Encabezado titulo="Mis pedidos" subtitulo="Podés cancelar un pedido mientras esté pendiente" />

      {mensaje && <p className="mb-4 rounded bg-brand-light p-3 text-sm font-semibold text-brand">{mensaje}</p>}
      {isLoading && <EstadoCarga mensaje="Cargando tus pedidos..." />}
      {isError && <EstadoError mensaje={handleApiError(error)} />}
      {data && data.items.length === 0 && <EstadoVacio mensaje="Todavía no hiciste ningún pedido." />}

      <div className="flex flex-col gap-4">
        {data?.items.map((pedido) => (
          <Card key={pedido.id}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-lg font-extrabold">Pedido #{pedido.id}</p>
                <p className="text-sm text-gray-500">{formatearFecha(pedido.created_at)}</p>
              </div>
              <BadgeEstado estado={pedido.estado} />
              <p className="text-xl font-extrabold text-brand">{formatearPrecio(pedido.total)}</p>
              <div className="flex gap-2">
                <Button variante="outline" onClick={() => setAbierto(abierto === pedido.id ? null : pedido.id)}>
                  {abierto === pedido.id ? "Ocultar detalle" : "Ver detalle"}
                </Button>
                {pedido.estado === "PENDIENTE" && (
                  <Button variante="danger" onClick={() => handleCancelar(pedido)} disabled={cancelar.isPending}>
                    Cancelar
                  </Button>
                )}
              </div>
            </div>
            {abierto === pedido.id && <PedidoDetalle pedido={pedido} />}
          </Card>
        ))}
      </div>

      {data && <Paginacion pagina={pagina} totalPaginas={Math.ceil(data.total / POR_PAGINA)} onCambiar={setPagina} />}
    </>
  );
};
