interface PaginacionProps {
  pagina: number;
  totalPaginas: number;
  onCambiar: (pagina: number) => void;
}

export const Paginacion = ({ pagina, totalPaginas, onCambiar }: PaginacionProps) => {
  if (totalPaginas <= 1) return null;
  const clase = "rounded bg-gray-200 px-3 py-1 text-gray-700 hover:bg-gray-300 disabled:opacity-50";
  return (
    <div className="mt-6 flex items-center justify-center gap-3 text-sm">
      <button type="button" className={clase} disabled={pagina === 0} onClick={() => onCambiar(pagina - 1)}>
        Anterior
      </button>
      <span>
        Página {pagina + 1} de {totalPaginas}
      </span>
      <button type="button" className={clase} disabled={pagina >= totalPaginas - 1} onClick={() => onCambiar(pagina + 1)}>
        Siguiente
      </button>
    </div>
  );
};
