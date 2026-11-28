import { api } from "@/shared/api/axiosInstance";
import type { RegistroData, Usuario } from "../types/auth.types";

export const requestLogin = async (username: string, password: string): Promise<void> => {

  await api.post("/auth/token", new URLSearchParams({ username, password }));
};

export const requestMe = async (): Promise<Usuario> => (await api.get<Usuario>("/auth/me")).data;

export const requestLogout = async (): Promise<void> => {
  await api.post("/auth/logout");
};

export const requestRegister = async (data: RegistroData): Promise<Usuario> =>
  (await api.post<Usuario>("/auth/register", data)).data;
