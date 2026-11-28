import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/shared/ui/Button";
import { formatearPrecio } from "@/shared/utils/formato";
import type { Producto } from "../types/producto.types";

const IMAGEN_POR_DEFECTO = "https://placehold.co/600x400/e3ede6/2f5d43?text=Casa+de+Pastas";

export const ProductoCard = ({ producto }: { producto: Producto }) => {
  const agregar = useCartStore((s) => s.agregar);
  const enCarrito = useCartStore((s) => s.items.find((i) => i.producto_id === producto.id)?.cantidad ?? 0);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  const disponibles = producto.stock - enCarrito;
  const puedeAgregar = producto.disponible && disponibles > 0;

  const handleAgregar = () => {
    agregar(
      {
        producto_id: producto.id,
        nombre: producto.nombre,
        precio_unitario: producto.precio_base,
        stock: producto.stock,
        imagen_url: producto.imagen_url,
      },
      cantidad,
    );
    setCantidad(1);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1200);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow-md transition hover:shadow-lg">
      <img
        src={producto.imagen_url || IMAGEN_POR_DEFECTO}
        alt={producto.nombre}
        className="h-44 w-full object-cover"
        onError={(e) => {
          e.currentTarget.src = IMAGEN_POR_DEFECTO;
        }}
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="w-fit rounded-full bg-brand-light px-2 py-0.5 text-xs font-semibold text-brand">
          {producto.categoria.nombre}
        </span>
        <h3 className="text-lg font-bold leading-tight">{producto.nombre}</h3>
        {producto.descripcion && <p className="text-sm text-gray-500">{producto.descripcion}</p>}

        <div className="mt-auto flex items-end justify-between pt-2">
          <span className="text-xl font-extrabold text-brand">{formatearPrecio(producto.precio_base)}</span>
          <span className="text-right text-xs text-gray-500">
            {!producto.disponible ? (
              <span className="font-semibold text-red-600">No disponible</span>
            ) : producto.stock === 0 ? (
              <span className="font-semibold text-red-600">Sin stock</span>
            ) : (
              <>Stock: {producto.stock}</>
            )}
            {enCarrito > 0 && <span className="block font-semibold text-brand">En tu carrito: {enCarrito}</span>}
          </span>
        </div>

        {puedeAgregar && (
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Restar uno"
              onClick={() => setCantidad(cantidad - 1)}
              disabled={cantidad <= 1}
              className="h-8 w-8 rounded-full bg-gray-200 font-bold hover:bg-gray-300 disabled:opacity-50"
            >
              −
            </button>
            <span className="w-8 text-center font-semibold">{cantidad}</span>
            <button
              type="button"
              aria-label="Sumar uno"
              onClick={() => setCantidad(cantidad + 1)}
              disabled={cantidad >= disponibles}
              className="h-8 w-8 rounded-full bg-gray-200 font-bold hover:bg-gray-300 disabled:opacity-50"
            >
              +
            </button>
          </div>
        )}

        <Button onClick={handleAgregar} disabled={!puedeAgregar} variante={agregado ? "acento" : "primary"}>
          {agregado ? "¡Agregado! ✓" : !puedeAgregar && enCarrito > 0 ? "Máximo en el carrito" : `Agregar ${cantidad} al carrito`}
        </Button>
      </div>
    </article>
  );
};