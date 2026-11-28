import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "react-router-dom";
import { handleApiError } from "@/shared/api/handleApiError";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { Input } from "@/shared/ui/Input";
import { requestRegister } from "../api/auth";

const requerido = (mensaje: string) => ({ value }: { value: string }) => (!value.trim() ? mensaje : undefined);

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [errorApi, setErrorApi] = useState<string | null>(null);

  const form = useForm({
    defaultValues: { username: "", full_name: "", email: "", password: "" },
    onSubmit: async ({ value }) => {
      setErrorApi(null);
      try {
        await requestRegister({ ...value, username: value.username.trim() });
        navigate("/login", { state: { registrado: true } });
      } catch (e) {
        setErrorApi(handleApiError(e));
      }
    },
  });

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
          <h1 className="text-2xl font-extrabold">Crear cuenta</h1>

          <form.Field
            name="username"
            validators={{
              onBlur: ({ value }) => (value.trim().length < 3 ? "Mínimo 3 caracteres" : undefined),
            }}
          >
            {(field) => (
              <Input label="Usuario" value={field.state.value} onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)} errores={field.state.meta.errors} />
            )}
          </form.Field>

          <form.Field name="full_name" validators={{ onBlur: requerido("El nombre es obligatorio") }}>
            {(field) => (
              <Input label="Nombre y apellido" value={field.state.value} onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)} errores={field.state.meta.errors} />
            )}
          </form.Field>

          <form.Field
            name="email"
            validators={{ onBlur: ({ value }) => (!/^\S+@\S+\.\S+$/.test(value) ? "Ingresá un email válido" : undefined) }}
          >
            {(field) => (
              <Input label="Email" type="email" value={field.state.value} onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)} errores={field.state.meta.errors} />
            )}
          </form.Field>

          <form.Field
            name="password"
            validators={{ onBlur: ({ value }) => (value.length < 8 ? "La contraseña debe tener al menos 8 caracteres" : undefined) }}
          >
            {(field) => (
              <Input label="Contraseña" type="password" value={field.state.value} onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)} errores={field.state.meta.errors} />
            )}
          </form.Field>

          {errorApi && <p className="rounded bg-red-50 p-2 text-sm text-red-600">{errorApi}</p>}

          <Button type="submit">Registrarme</Button>

          <p className="text-center text-sm text-gray-600">
            ¿Ya tenés cuenta?{" "}
            <Link to="/login" className="font-semibold text-brand hover:underline">
              Iniciá sesión
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};
