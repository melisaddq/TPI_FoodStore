import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createCategoria, deleteCategoria, getCategorias, updateCategoria } from "../api/categorias";
import type { Categoria } from "../types/categoria.types";

const SIN_CATEGORIAS: Categoria[] = [];

export const useCategorias = () => {
  const queryClient = useQueryClient();
  const invalidar = () => {
    queryClient.invalidateQueries({ queryKey: ["categorias"] });
    queryClient.invalidateQueries({ queryKey: ["productos"] });
  };

  const query = useQuery({ queryKey: ["categorias"], queryFn: getCategorias });

  const crear = useMutation({ mutationFn: createCategoria, onSuccess: invalidar });
  const editar = useMutation({ mutationFn: updateCategoria, onSuccess: invalidar });
  const eliminar = useMutation({ mutationFn: deleteCategoria, onSuccess: invalidar });

  return {
    categorias: query.data ?? SIN_CATEGORIAS,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    crear,
    editar,
    eliminar,
  };
};
