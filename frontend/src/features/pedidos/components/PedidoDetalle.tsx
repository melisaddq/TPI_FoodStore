import { formatearPrecio } from "@/shared/utils/formato";
import type { Pedido } from "../types/pedido.types";

export const PedidoDetalle = ({ pedido }: { pedido: Pedido }) => (
  <div className="mt-4 rounded bg-crema p-4 text-sm">
    <table className="w-full text-left">
      <thead className="text-xs uppercase tracking-wide text-gray-500">
        <tr>
          <th className="py-1">Producto</th>
          <th className="py-1 text-right">Precio</th>
          <th className="py-1 text-right">Cant.</th>
          <th className="py-1 text-right">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        {pedido.items.map((item) => (
          <tr key={item.producto_id} className="border-t border-gray-200">
            <td className="py-2">{item.nombre_producto}</td>
            <td className="py-2 text-right">{formatearPrecio(item.precio_unitario)}</td>
            <td className="py-2 text-right">{item.cantidad}</td>
            <td className="py-2 text-right font-semibold">{formatearPrecio(item.subtotal)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="mt-3 text-gray-600">
      <strong>Entrega:</strong> {pedido.direccion_entrega} · <strong>Pago:</strong>{" "}
      {pedido.forma_pago === "EFECTIVO" ? "Efectivo" : "Transferencia"}
      {pedido.notas && (
        <>
          {" "}· <strong>Notas:</strong> {pedido.notas}
        </>
      )}
    </p>
  </div>
);
