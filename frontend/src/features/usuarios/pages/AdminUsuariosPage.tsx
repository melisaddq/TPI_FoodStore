import { useState } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import type { Usuario } from "@/features/auth";
import { useAuthStore } from "@/store/authStore";
import { handleApiError } from "@/shared/api/handleApiError";
import { Encabezado } from "@/shared/components/Encabezado";
import { EstadoCarga, EstadoError } from "@/shared/components";
import { TablaDatos } from "@/shared/components/TablaDatos";
import { useTabla } from "@/shared/components/useTabla";
import { Button } from "@/shared/ui/Button";
import { useUsuarios } from "../hooks/useUsuarios";


const columnHelper = createColumnHelper<Usuario>();

export const AdminUsuariosPage = () => {
  const yo = useAuthStore((s) => s.usuario);
  const { usuarios, isLoading, isError, error, activar, desactivar } = useUsuarios();
  const [mensaje, setMensaje] = useState<string | null>(null);
  const onError = (e: unknown) => setMensaje(handleApiError(e));

  const columns = [
    columnHelper.accessor("username", { header: "Usuario" }),
    columnHelper.accessor("full_name", { header: "Nombre" }),
    columnHelper.accessor("email", { header: "Email" }),
    columnHelper.accessor("role", { header: "Rol", cell: (info) => (info.getValue() === "admin" ? "Administrador" : "Cliente") }),
    columnHelper.accessor("disabled", {
      header: "Estado",
      cell: (info) =>
        info.getValue() ? (
          <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-600">Desactivado</span>
        ) : (
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">Activo</span>
        ),
    }),
    columnHelper.display({
      id: "acciones",
      header: "Acciones",
      cell: ({ row }) => {
        const u = row.original;
        if (u.id === yo?.id) return <span className="text-sm text-gray-400">(vos)</span>;
        return u.disabled ? (
          <Button className="bg-green-600 px-3 py-1 text-sm hover:bg-green-700" onClick={() => activar.mutate(u.id, { onError })}>
            Activar
          </Button>
        ) : (
          <Button variante="danger" className="px-3 py-1 text-sm" onClick={() => desactivar.mutate(u.id, { onError })}>
            Desactivar
          </Button>
        );
      },
    }),
  ];

  const table = useTabla(usuarios, columns, 10);

  return (
    <>
      <Encabezado titulo="Usuarios" subtitulo="Cuentas registradas y su estado" />
      {mensaje && <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">{mensaje}</p>}
      {isLoading && <EstadoCarga mensaje="Cargando usuarios..." />}
      {isError && <EstadoError mensaje={handleApiError(error)} />}
      {usuarios.length > 0 && <TablaDatos table={table} />}
    </>
  );
};
