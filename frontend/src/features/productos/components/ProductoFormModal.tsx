import { useForm } from "@tanstack/react-form";
import type { Categoria } from "@/features/categorias";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import type { Producto, ProductoInput } from "../types/producto.types";

interface Props {
  producto: Producto | null;
  categorias: Categoria[];
  errorApi: string | null;
  enviando: boolean;
  onSubmit: (data: ProductoInput) => void;
  onClose: () => void;
}

export const ProductoFormModal = ({ producto, categorias, errorApi, enviando, onSubmit, onClose }: Props) => {
  const defaultValues: ProductoInput = {
    categoria_id: producto?.categoria_id ?? categorias[0]?.id ?? 0,
    nombre: producto?.nombre ?? "",
    descripcion: producto?.descripcion ?? "",
    precio_base: producto?.precio_base ?? 0,
    imagen_url: producto?.imagen_url ?? "",
    stock: producto?.stock ?? 0,
    disponible: producto?.disponible ?? true,
  };

  const form = useForm({
    defaultValues,
    onSubmit: ({ value }) => onSubmit({ ...value, nombre: value.nombre.trim(), imagen_url: value.imagen_url.trim() }),
  });

  return (
    <Modal titulo={producto ? "Editar producto" : "Nuevo producto"} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="flex flex-col gap-4"
      >
        <form.Field name="nombre" validators={{ onChange: ({ value }) => (!value.trim() ? "El nombre es obligatorio" : undefined) }}>
          {(field) => (
            <Input label="Nombre" value={field.state.value} onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)} errores={field.state.meta.errors} />
          )}
        </form.Field>

        <form.Field name="categoria_id" validators={{ onChange: ({ value }) => (!value ? "Elegí una categoría" : undefined) }}>
          {(field) => (
            <label className="flex flex-col gap-1 text-sm font-semibold text-gray-700">
              Categoría
              <select
                value={field.state.value}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="rounded border border-gray-300 px-3 py-2 font-normal"
              >
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </label>
          )}
        </form.Field>

        <form.Field name="descripcion">
          {(field) => <Input label="Descripción" value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} />}
        </form.Field>

        <div className="grid grid-cols-2 gap-4">
          <form.Field name="precio_base" validators={{ onChange: ({ value }) => (value < 0 ? "No puede ser negativo" : undefined) }}>
            {(field) => (
              <Input label="Precio" type="number" min={0} step="0.01" value={field.state.value}
                onChange={(e) => field.handleChange(Number(e.target.value))} errores={field.state.meta.errors} />
            )}
          </form.Field>
          <form.Field
            name="stock"
            validators={{ onChange: ({ value }) => (value < 0 || !Number.isInteger(value) ? "Debe ser un entero mayor o igual a 0" : undefined) }}
          >
            {(field) => (
              <Input label="Stock" type="number" min={0} step="1" value={field.state.value}
                onChange={(e) => field.handleChange(Number(e.target.value))} errores={field.state.meta.errors} />
            )}
          </form.Field>
        </div>

        <form.Field name="imagen_url">
          {(field) => (
            <Input label="URL de la imagen" type="url" placeholder="https://..." value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)} />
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
          <Button type="submit" disabled={enviando}>{enviando ? "Guardando..." : "Guardar"}</Button>
        </div>
      </form>
    </Modal>
  );
};
