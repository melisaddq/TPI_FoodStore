import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { handleApiError } from "@/shared/api/handleApiError";
import { EstadoVacio } from "@/shared/components";
import { Encabezado } from "@/shared/components/Encabezado";
import { Card } from "@/shared/ui/Card";
import { formatearPrecio } from "@/shared/utils/formato";
import { CheckoutForm, type DatosEntrega } from "../components/CheckoutForm";
import { useCrearPedido } from "../hooks/usePedidos";

export const CheckoutPage = () => {
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total());
  const vaciar = useCartStore((s) => s.vaciar);
  const crearPedido = useCrearPedido();
  const navigate = useNavigate();
  const [errorApi, setErrorApi] = useState<string | null>(null);

  const confirmar = (datos: DatosEntrega) => {
    setErrorApi(null);
    crearPedido.mutate(
      {
        items: items.map((i) => ({ producto_id: i.producto_id, cantidad: i.cantidad })),
        forma_pago: datos.forma_pago,
        direccion_entrega: datos.direccion_entrega.trim(),
        notas: datos.notas.trim() || null,
      },
      {
        onSuccess: () => {
          vaciar();
          navigate("/mis-pedidos");
        },
        onError: (e) => setErrorApi(handleApiError(e)),
      },
    );
  };

  if (items.length === 0) {
    return (
      <>
        <Encabezado titulo="Confirmar pedido" />
        <EstadoVacio mensaje="No hay productos en el carrito." />
        <div className="mt-6 text-center">
          <Link to="/" className="font-semibold text-brand hover:underline">Ver el catálogo</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Encabezado titulo="Confirmar pedido" subtitulo="Completá los datos de entrega" />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CheckoutForm total={total} enviando={crearPedido.isPending} errorApi={errorApi} onConfirmar={confirmar} />
        </Card>

        <Card className="flex h-fit flex-col gap-3">
          <h2 className="text-xl font-extrabold">Tu pedido</h2>
          {items.map((i) => (
            <div key={i.producto_id} className="flex justify-between text-sm">
              <span>
                {i.cantidad} × {i.nombre}
              </span>
              <span className="font-semibold">{formatearPrecio(i.precio_unitario * i.cantidad)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-gray-200 pt-3 text-lg">
            <span>Total</span>
            <span className="font-extrabold text-brand">{formatearPrecio(total)}</span>
          </div>
        </Card>
      </div>
    </>
  );
};