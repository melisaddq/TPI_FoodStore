import { useForm } from "@tanstack/react-form";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { Input } from "@/shared/ui/Input";

export const LoginPage = () => {
  const usuario = useAuthStore((s) => s.usuario);
  const login = useAuthStore((s) => s.login);
  const error = useAuthStore((s) => s.error);
  const enviando = useAuthStore((s) => s.enviando);
  const navigate = useNavigate();
  const location = useLocation();
  const destino = (location.state as { from?: string } | null)?.from ?? "/";

  const form = useForm({
    defaultValues: { username: "", password: "" },
    onSubmit: async ({ value }) => {
      const ok = await login(value.username.trim(), value.password);
      if (!ok) return;
      const esAdmin = useAuthStore.getState().usuario?.role === "admin";
      navigate(esAdmin ? "/admin/resumen" : destino, { replace: true });
    },
  });

  if (usuario) return <Navigate to={destino} replace />;

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-sm">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="flex flex-col gap-4"
        >
          <h1 className="text-2xl font-extrabold">Iniciar sesión</h1>

          <form.Field
            name="username"
            validators={{ onBlur: ({ value }) => (!value.trim() ? "El usuario es obligatorio" : undefined) }}
          >
            {(field) => (
              <Input
                label="Usuario"
                autoComplete="username"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                errores={field.state.meta.errors}
              />
            )}
          </form.Field>

          <form.Field
            name="password"
            validators={{ onBlur: ({ value }) => (!value ? "La contraseña es obligatoria" : undefined) }}
          >
            {(field) => (
              <Input
                label="Contraseña"
                type="password"
                autoComplete="current-password"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                errores={field.state.meta.errors}
              />
            )}
          </form.Field>

          {error && <p className="rounded bg-red-50 p-2 text-sm text-red-600">{error}</p>}

          <Button type="submit" disabled={enviando}>
            {enviando ? "Ingresando..." : "Ingresar"}
          </Button>

          <p className="text-center text-sm text-gray-600">
            ¿No tenés cuenta?{" "}
            <Link to="/register" className="font-semibold text-brand hover:underline">
              Registrate
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};
