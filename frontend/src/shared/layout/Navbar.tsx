import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore, useEsAdmin } from "@/store/authStore";
import { useCantidadEnCarrito } from "@/store/cartStore";

const claseLink = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1 text-sm font-semibold transition-colors ${
    isActive ? "bg-acento text-brand" : "bg-white/15 hover:bg-white/25"
  }`;

export const Navbar = () => {
  const usuario = useAuthStore((s) => s.usuario);
  const logout = useAuthStore((s) => s.logout);
  const esAdmin = useEsAdmin();
  const enCarrito = useCantidadEnCarrito();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-brand text-white shadow">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <NavLink to={esAdmin ? "/admin/resumen" : "/"} className="text-2xl font-extrabold">
          Casa de Pastas 🍝
        </NavLink>

        <div className="flex flex-wrap items-center gap-2">
          {esAdmin ? (
            <>
              <NavLink to="/admin/resumen" className={claseLink}>Resumen</NavLink>
              <NavLink to="/admin/pedidos" className={claseLink}>Pedidos</NavLink>
              <NavLink to="/admin/productos" className={claseLink}>Productos</NavLink>
              <NavLink to="/admin/categorias" className={claseLink}>Categorías</NavLink>
              <NavLink to="/admin/usuarios" className={claseLink}>Usuarios</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/" end className={claseLink}>Catálogo</NavLink>
              <NavLink to="/carrito" className={claseLink}>
                Carrito{enCarrito > 0 && <span className="ml-1 rounded-full bg-white px-2 text-brand">{enCarrito}</span>}
              </NavLink>
              {usuario && <NavLink to="/mis-pedidos" className={claseLink}>Mis pedidos</NavLink>}
            </>
          )}

          {usuario ? (
            <div className="ml-2 flex items-center gap-3 border-l border-white/30 pl-4">
              <div className="text-right leading-tight">
                <p className="font-semibold">{usuario.full_name}</p>
                <p className="text-xs text-white/70">{esAdmin ? "Administrador" : "Cliente"}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/70 px-3 py-1 text-sm font-semibold hover:bg-white/10"
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div className="ml-2 flex items-center gap-2 border-l border-white/30 pl-4">
              <NavLink to="/login" className={claseLink}>Ingresar</NavLink>
              <NavLink to="/register" className={claseLink}>Registrarse</NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
