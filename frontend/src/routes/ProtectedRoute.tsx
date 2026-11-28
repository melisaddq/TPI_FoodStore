import { Navigate, Outlet, useLocation } from "react-router-dom";
import type { Rol } from "@/features/auth/types/auth.types";
import { useAuthStore } from "@/store/authStore";
import { EstadoCarga } from "@/shared/components";

interface ProtectedRouteProps {
  allowedRoles?: Rol[];
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const usuario = useAuthStore((s) => s.usuario);
  const cargando = useAuthStore((s) => s.cargando);
  const location = useLocation();

  if (cargando && !usuario) return <EstadoCarga mensaje="Verificando sesión..." />;

  if (!usuario) return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  if (allowedRoles && !allowedRoles.includes(usuario.role)) return <Navigate to="/unauthorized" replace />;

  return <Outlet />;
};
