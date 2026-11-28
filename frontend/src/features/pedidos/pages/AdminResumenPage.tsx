import { handleApiError } from "@/shared/api/handleApiError";
import { Encabezado } from "@/shared/components/Encabezado";
import { EstadoCarga, EstadoError } from "@/shared/components";
import { formatearPrecio } from "@/shared/utils/formato";
import { TarjetaResumen } from "../components/TarjetaResumen";
import { useResumenPedidos } from "../hooks/usePedidos";


export const AdminResumenPage = () => {
  const { data, isLoading, isError, error } = useResumenPedidos();

  return (
    <>
      <Encabezado titulo="Resumen del negocio" subtitulo="Indicadores de los pedidos" />
      {isLoading && <EstadoCarga mensaje="Calculando indicadores..." />}
      {isError && <EstadoError mensaje={handleApiError(error)} />}
      {data && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <TarjetaResumen titulo="Pedidos de hoy" valor={data.pedidos_hoy} color="border-brand" />
          <TarjetaResumen titulo="Pendientes" valor={data.pendientes} color="border-amber-400" />
          <TarjetaResumen titulo="En preparación" valor={data.en_preparacion} color="border-blue-400" />
          <TarjetaResumen titulo="Entregados" valor={data.entregados} color="border-green-500" />
          <TarjetaResumen titulo="Cancelados" valor={data.cancelados} color="border-gray-400" />
          <TarjetaResumen titulo="Ingresos (entregados)" valor={formatearPrecio(data.ingresos_entregados)} color="border-acento" />
        </div>
      )}
    </>
  );
};
