import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProducto, deleteProducto, getProductos, updateProducto, updateStock } from "../api/productos";
import type { FiltrosProductos } from "../types/producto.types";

export const useProductos = (filtros: FiltrosProductos) =>
  useQuery({
    queryKey: ["productos", filtros],
    queryFn: () => getProductos(filtros),
    placeholderData: keepPreviousData,
  });

export const useProductoMutaciones = () => {
  const queryClient = useQueryClient();
  const invalidar = () => queryClient.invalidateQueries({ queryKey: ["productos"] });

  return {
    crear: useMutation({ mutationFn: createProducto, onSuccess: invalidar }),
    editar: useMutation({ mutationFn: updateProducto, onSuccess: invalidar }),
    cambiarStock: useMutation({ mutationFn: updateStock, onSuccess: invalidar }),
    eliminar: useMutation({ mutationFn: deleteProducto, onSuccess: invalidar }),
  };
};
