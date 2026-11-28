export const SkeletonCatalogo = ({ cantidad = 6 }: { cantidad?: number }) => (
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: cantidad }, (_, i) => (
      <div key={i} className="animate-pulse overflow-hidden rounded-lg bg-white shadow-md">
        <div className="h-44 bg-gray-200" />
        <div className="flex flex-col gap-3 p-5">
          <div className="h-5 w-3/4 rounded bg-gray-200" />
          <div className="h-4 w-1/2 rounded bg-gray-200" />
          <div className="h-9 w-full rounded bg-gray-200" />
        </div>
      </div>
    ))}
  </div>
);

export const EstadoCarga = ({ mensaje }: { mensaje: string }) => (
  <div className="flex items-center justify-center gap-3 rounded-lg bg-white p-8 text-gray-600 shadow">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
    {mensaje}
  </div>
);
