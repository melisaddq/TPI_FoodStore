import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Usuario } from "@/features/auth/types/auth.types";
import { activarUsuario, desactivarUsuario, getUsuarios } from "../api/usuarios";

const SIN_USUARIOS: Usuario[] = [];

export const useUsuarios = () => {
  const queryClient = useQueryClient();
  const invalidar = () => queryClient.invalidateQueries({ queryKey: ["usuarios"] });

  const query = useQuery({ queryKey: ["usuarios"], queryFn: getUsuarios });

  return {
    usuarios: query.data ?? SIN_USUARIOS,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    activar: useMutation({ mutationFn: activarUsuario, onSuccess: invalidar }),
    desactivar: useMutation({ mutationFn: desactivarUsuario, onSuccess: invalidar }),
  };
};
