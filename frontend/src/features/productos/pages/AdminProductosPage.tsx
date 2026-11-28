import { useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { useCategorias } from "@/features/categorias";
import { handleApiError } from "@/shared/api/handleApiError";
import { Encabezado } from "@/shared/components/Encabezado";
import { EstadoCarga, EstadoError, EstadoVacio } from "@/shared/components";
import { TablaDatos } from "@/shared/components/TablaDatos";
import { useTabla } from "@/shared/components/useTabla";
import { Button } from "@/shared/ui/Button";
import { formatearPrecio } from "@/shared/utils/formato";
import { ProductoFormModal } from "../components/ProductoFormModal";
import { StockModal } from "../components/StockModal";
import { useProductoMutaciones, useProductos } from "../hooks/useProductos";
import type { Producto, ProductoInput, StockInput } from "../types/producto.types";

const SIN_PRODUCTOS: Producto[] = [];
const columnHelper = createColumnHelper<Producto>();

type ModalAbierto = { tipo: "form"; producto: Producto | null } | { tipo: "stock"; producto: Producto } | null;

export const AdminProductosPage = () => {
  const { data, isLoading, isError, error } = useProductos({ skip: 0, limit: 100 });
  const { categorias } = useCategorias();
  const { crear, editar, cambiarStock, eliminar } = useProductoMutaciones();
  const [modal, setModal] = useState<ModalAbierto>(null);
  const [errorApi, setErrorApi] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);

  const abrir = (nuevo: ModalAbierto) => {
    setErrorApi(null);
    setModal(nuevo);
  };
  const cerrar = () => setModal(null);
  const opciones = (texto: string) => ({
    onSuccess: () => {
      cerrar();
      setMensaje(texto);
    },
    onError: (e: unknown) => setErrorApi(handleApiError(e)),
  });

  const guardarProducto = (data: ProductoInput) => {
    if (modal?.tipo === "form" && modal.producto) editar.mutate({ id: modal.producto.id, data }, opciones("Producto actualizado."));
    else crear.mutate(data, opciones("Producto creado."));
  };

  const guardarStock = (data: StockInput) => {
    if (modal?.tipo === "stock") cambiarStock.mutate({ id: modal.producto.id, data }, opciones("Stock actualizado."));
  };

  const borrar = (producto: Producto) => {
    if (!window.confirm(`¿Dar de baja "${producto.nombre}"?`)) return;
    eliminar.mutate(producto.id, {
      onSuccess: () => setMensaje("Producto dado de baja."),
      onError: (e) => setMensaje(handleApiError(e)),
    });
  };

  const columns = [
    columnHelper.accessor("imagen_url", {
      header: "Foto",
      enableSorting: false,
      cell: (info) =>
        info.getValue() ? (
          <img src={info.getValue()} alt="" className="h-12 w-16 rounded object-cover" />
        ) : (
          <span className="text-gray-400">—</span>
        ),
    }),
    columnHelper.accessor("nombre", { header: "Nombre" }),
    columnHelper.accessor((p) => p.categoria.nombre, { id: "categoria", header: "Categoría" }),
    columnHelper.accessor("precio_base", { header: "Precio", cell: (info) => formatearPrecio(info.getValue()) }),
    columnHelper.accessor("stock", {
      header: "Stock",
      cell: (info) => <span className={info.getValue() === 0 ? "font-bold text-red-600" : ""}>{info.getValue()}</span>,
    }),
    columnHelper.accessor("disponible", {
      header: "Disponible",
      cell: (info) =>
        info.getValue() ? (
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">Sí</span>
        ) : (
          <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-600">No</span>
        ),
    }),
    columnHelper.display({
      id: "acciones",
      header: "Acciones",
      cell: ({ row }) => (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variante="outline" className="px-3 py-1 text-sm" onClick={() => abrir({ tipo: "stock", producto: row.original })}>Stock</Button>
          <Button className="px-3 py-1 text-sm" onClick={() => abrir({ tipo: "form", producto: row.original })}>Editar</Button>
          <Button variante="danger" className="px-3 py-1 text-sm" onClick={() => borrar(row.original)}>Eliminar</Button>
        </div>
      ),
    }),
  ];

  const productos = data?.items ?? SIN_PRODUCTOS;
  const table = useTabla(productos, columns);

  return (
    <>
      <Encabezado titulo="Productos" subtitulo="Precios, stock y disponibilidad">
        <Button onClick={() => abrir({ tipo: "form", producto: null })} disabled={categorias.length === 0}>
          Nuevo producto
        </Button>
      </Encabezado>

      {mensaje && <p className="mb-4 rounded bg-brand-light p-3 text-sm font-semibold text-brand">{mensaje}</p>}
      {isLoading && <EstadoCarga mensaje="Cargando productos..." />}
      {isError && <EstadoError mensaje={handleApiError(error)} />}
      {data && productos.length === 0 && <EstadoVacio mensaje="Todavía no hay productos." />}
      {productos.length > 0 && <TablaDatos table={table} />}

      {modal?.tipo === "form" && (
        <ProductoFormModal
          producto={modal.producto}
          categorias={categorias}
          errorApi={errorApi}
          enviando={crear.isPending || editar.isPending}
          onSubmit={guardarProducto}
          onClose={cerrar}
        />
      )}
      {modal?.tipo === "stock" && (
        <StockModal producto={modal.producto} errorApi={errorApi} enviando={cambiarStock.isPending} onSubmit={guardarStock} onClose={cerrar} />
      )}
    </>
  );
};
