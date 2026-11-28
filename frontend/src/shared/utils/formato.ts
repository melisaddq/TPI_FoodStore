export const formatearPrecio = (valor: number): string =>
  valor.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

export const formatearFecha = (iso: string): string =>
  new Date(iso).toLocaleString("es-AR", { dateStyle: "short", timeStyle: "short" });
