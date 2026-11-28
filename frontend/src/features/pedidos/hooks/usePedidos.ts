import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cambiarEstadoPedido, cancelarPedido, crearPedido, getPedidos, getResumen, type FiltrosPedidos } from "../api/pedidos";

const useInvalidarPedidos = () => {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ["pedidos"] });
    queryClient.invalidateQueries({ queryKey: ["productos"] });
    queryClient.invalidateQueries({ queryKey: ["resumen"] });
  };
};

export const usePedidos = (filtros: FiltrosPedidos) =>
  useQuery({
    queryKey: ["pedidos", filtros],
    queryFn: () => getPedidos(filtros),
    placeholderData: keepPreviousData,
  });

export const useCrearPedido = () => {
  const invalidar = useInvalidarPedidos();
  return useMutation({ mutationFn: crearPedido, onSuccess: invalidar });
};

export const useCambiarEstadoPedido = () => {
  const invalidar = useInvalidarPedidos();
  return useMutation({ mutationFn: cambiarEstadoPedido, onSuccess: invalidar });
};

export const useCancelarPedido = () => {
  const invalidar = useInvalidarPedidos();
  return useMutation({ mutationFn: cancelarPedido, onSuccess: invalidar });
};

export const useResumenPedidos = () => useQuery({ queryKey: ["resumen"], queryFn: getResumen });
