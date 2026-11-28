import { useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { handleApiError } from "@/shared/api/handleApiError";
import { Encabezado } from "@/shared/components/Encabezado";
import { EstadoCarga, EstadoError, EstadoVacio } from "@/shared/components";
import { TablaDatos } from "@/shared/components/TablaDatos";
import { useTabla } from "@/shared/components/useTabla";
import { Button } from "@/shared/ui/Button";
import { CategoriaFormModal } from "../components/CategoriaFormModal";
import { useCategorias } from "../hooks/useCategorias";
import type { Categoria, CategoriaInput } from "../types/categoria.types";

const columnHelper = createColumnHelper<Categoria>();

export const AdminCategoriasPage = () => {
  const { categorias, isLoading, isError, error, crear, editar, eliminar } = useCategorias();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [seleccionada, setSeleccionada] = useState<Categoria | null>(null);
  const [errorApi, setErrorApi] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);

  const abrir = (categoria: Categoria | null) => {
    setSeleccionada(categoria);
    setErrorApi(null);
    setModalAbierto(true);
  };
  const cerrar = () => setModalAbierto(false);

  const guardar = (data: CategoriaInput) => {
    const opciones = {
      onSuccess: () => {
        cerrar();
        setMensaje(seleccionada ? "Categoría actualizada." : "Categoría creada.");
      },
      onError: (e: unknown) => setErrorApi(handleApiError(e)),
    };
    if (seleccionada) editar.mutate({ id: seleccionada.id, data }, opciones);
    else crear.mutate(data, opciones);
  };

  const borrar = (categoria: Categoria) => {
    if (!window.confirm(`¿Dar de baja la categoría "${categoria.nombre}"?`)) return;
    eliminar.mutate(categoria.id, {
      onSuccess: () => setMensaje("Categoría dada de baja."),
      onError: (e) => setMensaje(handleApiError(e)),
    });
  };

  const columns = [
    columnHelper.accessor("nombre", { header: "Nombre" }),
    columnHelper.accessor("descripcion", { header: "Descripción", enableSorting: false }),
    columnHelper.display({
      id: "acciones",
      header: "Acciones",
      cell: ({ row }) => (
        <div className="flex justify-end gap-2">
          <Button className="px-3 py-1 text-sm" onClick={() => abrir(row.original)}>Editar</Button>
          <Button variante="danger" className="px-3 py-1 text-sm" onClick={() => borrar(row.original)}>Eliminar</Button>
        </div>
      ),
    }),
  ];

  const table = useTabla(categorias, columns);

  return (
    <>
      <Encabezado titulo="Categorías" subtitulo="Organizan el catálogo">
        <Button onClick={() => abrir(null)}>Nueva categoría</Button>
      </Encabezado>

      {mensaje && <p className="mb-4 rounded bg-brand-light p-3 text-sm font-semibold text-brand">{mensaje}</p>}
      {isLoading && <EstadoCarga mensaje="Cargando categorías..." />}
      {isError && <EstadoError mensaje={handleApiError(error)} />}
      {!isLoading && !isError && categorias.length === 0 && <EstadoVacio mensaje="Todavía no hay categorías." />}
      {categorias.length > 0 && <TablaDatos table={table} />}

      {modalAbierto && (
        <CategoriaFormModal
          categoria={seleccionada}
          errorApi={errorApi}
          enviando={crear.isPending || editar.isPending}
          onSubmit={guardar}
          onClose={cerrar}
        />
      )}
    </>
  );
};
