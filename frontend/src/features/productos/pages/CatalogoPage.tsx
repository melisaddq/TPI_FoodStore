import { useDeferredValue, useState } from "react";
import { useCategorias } from "@/features/categorias";
import { handleApiError } from "@/shared/api/handleApiError";
import { Encabezado } from "@/shared/components/Encabezado";
import { EstadoError, EstadoVacio } from "@/shared/components";
import { Paginacion } from "@/shared/components/Paginacion";
import { SkeletonCatalogo } from "@/shared/components/Skeleton";
import { ProductoCard } from "../components/ProductoCard";
import { useProductos } from "../hooks/useProductos";

const POR_PAGINA = 6;

export const CatalogoPage = () => {
  const [pagina, setPagina] = useState(0);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaId, setCategoriaId] = useState<number | undefined>(undefined);
  const busquedaDiferida = useDeferredValue(busqueda);

  const { categorias } = useCategorias();
  const { data, isLoading, isError, error } = useProductos({
    skip: pagina * POR_PAGINA,
    limit: POR_PAGINA,
    search: busquedaDiferida.trim() || undefined,
    categoria_id: categoriaId,
  });

  const totalPaginas = data ? Math.ceil(data.total / POR_PAGINA) : 0;

  return (
    <>
      <Encabezado titulo="Nuestra carta" subtitulo="Pastas caseras hechas en el día" />

      <div className="mb-6 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setPagina(0);
          }}
          className="min-w-60 flex-1 rounded border border-gray-300 bg-white px-3 py-2 focus:border-brand focus:outline-none"
        />
        <select
          value={categoriaId ?? ""}
          onChange={(e) => {
            setCategoriaId(e.target.value ? Number(e.target.value) : undefined);
            setPagina(0);
          }}
          className="rounded border border-gray-300 bg-white px-3 py-2 focus:border-brand focus:outline-none"
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <SkeletonCatalogo />}
      {isError && <EstadoError mensaje={handleApiError(error)} />}
      {data && data.items.length === 0 && <EstadoVacio mensaje="No encontramos productos con esos filtros." />}

      {data && data.items.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} />
            ))}
          </div>
          <Paginacion pagina={pagina} totalPaginas={totalPaginas} onCambiar={setPagina} />
        </>
      )}
    </>
  );
};
