import { useForm } from "@tanstack/react-form";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import type { Producto, StockInput } from "../types/producto.types";

interface Props {
  producto: Producto;
  errorApi: string | null;
  enviando: boolean;
  onSubmit: (data: StockInput) => void;
  onClose: () => void;
}

export const StockModal = ({ producto, errorApi, enviando, onSubmit, onClose }: Props) => {
  const defaultValues: StockInput = { stock: producto.stock, disponible: producto.disponible };
  const form = useForm({ defaultValues, onSubmit: ({ value }) => onSubmit(value) });

  return (
    <Modal titulo={`Stock de ${producto.nombre}`} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="flex flex-col gap-4"
      >
        <form.Field
          name="stock"
          validators={{ onChange: ({ value }) => (value < 0 || !Number.isInteger(value) ? "Debe ser un entero mayor o igual a 0" : undefined) }}
        >
          {(field) => (
            <Input label="Stock" type="number" min={0} step="1" value={field.state.value}
              onChange={(e) => field.handleChange(Number(e.target.value))} errores={field.state.meta.errors} />
          )}
        </form.Field>
        <form.Field name="disponible">
          {(field) => (
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={field.state.value} onChange={(e) => field.handleChange(e.target.checked)}
                className="h-4 w-4 accent-brand" />
              Disponible para la venta
            </label>
          )}
        </form.Field>
        {errorApi && <p className="rounded bg-red-50 p-2 text-sm text-red-600">{errorApi}</p>}
        <div className="flex justify-end gap-2">
          <Button variante="secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit" disabled={enviando}>Guardar</Button>
        </div>
      </form>
    </Modal>
  );
};
