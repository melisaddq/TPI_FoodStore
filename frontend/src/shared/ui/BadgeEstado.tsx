import type { EstadoPedido } from "@/features/pedidos/types/pedido.types";

const ESTILOS: Record<EstadoPedido, string> = {
  PENDIENTE: "bg-amber-100 text-amber-800",
  EN_PREPARACION: "bg-blue-100 text-blue-800",
  ENTREGADO: "bg-green-100 text-green-800",
  CANCELADO: "bg-gray-200 text-gray-600",
};

const TEXTOS: Record<EstadoPedido, string> = {
  PENDIENTE: "Pendiente",
  EN_PREPARACION: "En preparación",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

export const BadgeEstado = ({ estado }: { estado: EstadoPedido }) => (
  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${ESTILOS[estado]}`}>{TEXTOS[estado]}</span>
);
