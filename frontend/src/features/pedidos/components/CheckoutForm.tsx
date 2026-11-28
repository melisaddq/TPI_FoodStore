import { useForm } from "@tanstack/react-form";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { formatearPrecio } from "@/shared/utils/formato";
import type { FormaPago } from "../types/pedido.types";

export interface DatosEntrega {
  direccion_entrega: string;
  forma_pago: FormaPago;
  notas: string;
}

interface CheckoutFormProps {
  total: number;
  enviando: boolean;
  errorApi: string | null;
  onConfirmar: (datos: DatosEntrega) => void;
}

export const CheckoutForm = ({ total, enviando, errorApi, onConfirmar }: CheckoutFormProps) => {
  const defaultValues: DatosEntrega = { direccion_entrega: "", forma_pago: "EFECTIVO", notas: "" };

  const form = useForm({
    defaultValues,
    onSubmit: ({ value }) => onConfirmar(value),
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="flex flex-col gap-4"
    >
      <form.Field
        name="direccion_entrega"
        validators={{
          onBlur: ({ value }) => {
            const largo = value.trim().length;
            if (largo < 5) return "La dirección debe tener al menos 5 caracteres";
            if (largo > 200) return "La dirección no puede superar los 200 caracteres";
            return undefined;
          },
        }}
      >
        {(field) => (
          <Input
            label="Dirección de entrega"
            placeholder="Calle, número, piso y departamento"
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            errores={field.state.meta.errors}
          />
        )}
      </form.Field>

      <form.Field name="forma_pago">
        {(field) => (
          <fieldset className="flex flex-col gap-2 text-sm font-semibold text-gray-700">
            Forma de pago
            <div className="flex gap-4 font-normal">
              {(["EFECTIVO", "TRANSFERENCIA"] as const).map((opcion) => (
                <label key={opcion} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="forma_pago"
                    checked={field.state.value === opcion}
                    onChange={() => field.handleChange(opcion)}
                    className="accent-brand"
                  />
                  {opcion === "EFECTIVO" ? "Efectivo" : "Transferencia"}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </form.Field>

      <form.Field name="notas">
        {(field) => (
          <label className="flex flex-col gap-1 text-sm font-semibold text-gray-700">
            Notas (opcional)
            <textarea
              rows={3}
              placeholder="Ej.: tocar timbre 2B"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="rounded border border-gray-300 px-3 py-2 font-normal focus:border-brand focus:outline-none"
            />
          </label>
        )}
      </form.Field>

      {errorApi && <p className="rounded bg-red-50 p-2 text-sm text-red-600">{errorApi}</p>}

      <Button type="submit" disabled={enviando}>
        {enviando ? "Enviando pedido..." : `Confirmar pedido por ${formatearPrecio(total)}`}
      </Button>
    </form>
  );
};