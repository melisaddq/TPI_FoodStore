import axios, { type AxiosError } from "axios";
import { useAuthStore } from "@/store/authStore";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1",
  timeout: 10000,
  withCredentials: true,
});

const RUTAS_DE_AUTH = ["/auth/token", "/auth/me"];

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ detail?: unknown }>) => {
    const url = error.config?.url ?? "";
    const esDeAuth = RUTAS_DE_AUTH.some((ruta) => url.includes(ruta));
    const status = error.response?.status;
    const detail = error.response?.data?.detail;

    const sesionVencida = status === 401 && !esDeAuth;
    const cuentaDesactivada = status === 400 && detail === "Cuenta de usuario desactivada" && !esDeAuth;
    if (sesionVencida || cuentaDesactivada) {

      useAuthStore.setState({ usuario: null });
    }
    return Promise.reject(error);
  },
);
