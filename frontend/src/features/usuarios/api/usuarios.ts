import { api } from "@/shared/api/axiosInstance";
import type { Usuario } from "@/features/auth/types/auth.types";

const URL = "/admin/usuarios";

export const getUsuarios = async (): Promise<Usuario[]> => (await api.get<Usuario[]>(URL)).data;

export const activarUsuario = async (id: number): Promise<Usuario> =>
  (await api.post<Usuario>(`${URL}/${id}/activar`)).data;

export const desactivarUsuario = async (id: number): Promise<Usuario> =>
  (await api.post<Usuario>(`${URL}/${id}/desactivar`)).data;
