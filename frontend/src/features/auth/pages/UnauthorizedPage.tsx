import { Link } from "react-router-dom";

export const UnauthorizedPage = () => (
  <div className="flex flex-col items-center gap-4 py-16 text-center">
    <h1 className="text-4xl font-extrabold">Acceso denegado</h1>
    <p className="text-gray-600">No tenés permisos para ver esta página.</p>
    <Link to="/" className="rounded bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-hover">
      Volver al catálogo
    </Link>
  </div>
);
