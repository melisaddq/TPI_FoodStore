import axios from "axios";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { requestLogin, requestLogout, requestMe } from "@/features/auth/api/auth";
import type { Usuario } from "@/features/auth/types/auth.types";

interface AuthState {
  usuario: Usuario | null;
  cargando: boolean;
  enviando: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
}

const mensajeDeError = (e: unknown): string => {
  if (axios.isAxiosError(e) && typeof e.response?.data?.detail === "string") return e.response.data.detail;
  return "No se pudo iniciar sesión";
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      usuario: null,
      cargando: true,
      enviando: false,
      error: null,

      login: async (username, password) => {
        set({ enviando: true, error: null });
        try {
          await requestLogin(username, password);
          set({ usuario: await requestMe() });
          return true;
        } catch (e) {
          set({ usuario: null, error: mensajeDeError(e) });
          return false;
        } finally {
          set({ enviando: false });
        }
      },

      logout: async () => {
        try {
          await requestLogout();
        } finally {
          set({ usuario: null });
        }
      },

      checkSession: async () => {
        try {
          set({ usuario: await requestMe() });
        } catch {
          set({ usuario: null });
        } finally {
          set({ cargando: false });
        }
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ usuario: state.usuario }),
    },
  ),
);

export const useEsAdmin = () => useAuthStore((s) => s.usuario?.role === "admin");
