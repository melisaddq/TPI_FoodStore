import { api } from "@/shared/api/axiosInstance";
import type { FiltrosProductos, Producto, ProductoInput, ProductosPaginados, StockInput } from "../types/producto.types";

export const getProductos = async (filtros: FiltrosProductos): Promise<ProductosPaginados> =>
  (await api.get<ProductosPaginados>("/productos", { params: filtros })).data;

export const createProducto = async (data: ProductoInput): Promise<Producto> =>
  (await api.post<Producto>("/productos", data)).data;

export const updateProducto = async ({ id, data }: { id: number; data: ProductoInput }): Promise<Producto> =>
  (await api.put<Producto>(`/productos/${id}`, data)).data;

export const updateStock = async ({ id, data }: { id: number; data: StockInput }): Promise<Producto> =>
  (await api.patch<Producto>(`/productos/${id}/stock`, data)).data;

export const deleteProducto = async (id: number): Promise<void> => {
  await api.delete(`/productos/${id}`);
};
