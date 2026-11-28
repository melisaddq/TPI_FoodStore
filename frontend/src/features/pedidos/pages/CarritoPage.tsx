import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { Encabezado } from "@/shared/components/Encabezado";
import { EstadoVacio } from "@/shared/components";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { formatearPrecio } from "@/shared/utils/formato";

export const CarritoPage = () => {
  const items = useCartStore((s) => s.items);
  const cambiarCantidad = useCartStore((s) => s.cambiarCantidad);
  const quitar = useCartStore((s) => s.quitar);
  const vaciar = useCartStore((s) => s.vaciar);
  const total = useCartStore((s) => s.total());
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <>
        <Encabezado titulo="Tu carrito" />
        <EstadoVacio mensaje="Tu carrito está vacío." />
        <div className="mt-6 text-center">
          <Link to="/" className="font-semibold text-brand hover:underline">
            Ver el catálogo
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Encabezado titulo="Tu carrito" subtitulo="Se guarda aunque recargues la página">
        <Button variante="secondary" onClick={vaciar}>Vaciar carrito</Button>
      </Encabezado>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {items.map((item) => (
            <Card key={item.producto_id} className="flex flex-wrap items-center gap-4">
              {item.imagen_url && <img src={item.imagen_url} alt="" className="h-16 w-20 rounded object-cover" />}
              <div className="min-w-40 flex-1">
                <p className="font-bold">{item.nombre}</p>
                <p className="text-sm text-gray-500">{formatearPrecio(item.precio_unitario)} c/u</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Restar uno"
                  onClick={() => cambiarCantidad(item.producto_id, item.cantidad - 1)}
                  disabled={item.cantidad <= 1}
                  className="h-8 w-8 rounded-full bg-gray-200 font-bold hover:bg-gray-300 disabled:opacity-50"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold">{item.cantidad}</span>
                <button
                  type="button"
                  aria-label="Sumar uno"
                  onClick={() => cambiarCantidad(item.producto_id, item.cantidad + 1)}
                  disabled={item.cantidad >= item.stock}
                  className="h-8 w-8 rounded-full bg-gray-200 font-bold hover:bg-gray-300 disabled:opacity-50"
                >
                  +
                </button>
              </div>
              <p className="w-28 text-right font-extrabold">{formatearPrecio(item.precio_unitario * item.cantidad)}</p>
              <button type="button" onClick={() => quitar(item.producto_id)} className="text-sm text-red-600 hover:underline">
                Quitar
              </button>
            </Card>
          ))}
        </div>

        <Card className="flex h-fit flex-col gap-4">
          <h2 className="text-xl font-extrabold">Resumen</h2>
          <div className="flex justify-between text-lg">
            <span>Total</span>
            <span className="font-extrabold text-brand">{formatearPrecio(total)}</span>
          </div>
          <Button onClick={() => navigate("/checkout")}>Confirmar pedido</Button>
          <Link to="/" className="text-center text-sm font-semibold text-brand hover:underline">
            Seguir comprando
          </Link>
        </Card>
      </div>
    </>
  );
};
