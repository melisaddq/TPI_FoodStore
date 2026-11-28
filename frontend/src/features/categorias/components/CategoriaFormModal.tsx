import { useForm } from "@tanstack/react-form";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import type { Categoria, CategoriaInput } from "../types/categoria.types";

interface Props {
  categoria: Categoria | null;
  errorApi: string | null;
  enviando: boolean;
  onSubmit: (data: CategoriaInput) => void;
  onClose: () => void;
}

export const CategoriaFormModal = ({ categoria, errorApi, enviando, onSubmit, onClose }: Props) => {
  const defaultValues: CategoriaInput = {
    nombre: categoria?.nombre ?? "",
    descripcion: categoria?.descripcion ?? "",
  };

  const form = useForm({
    defaultValues,
    onSubmit: ({ value }) => onSubmit({ nombre: value.nombre.trim(), descripcion: value.descripcion.trim() }),
  });

  return (
    <Modal titulo={categoria ? "Editar categoría" : "Nueva categoría"} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="flex flex-col gap-4"
      >
        <form.Field
          name="nombre"
          validators={{
            onChange: ({ value }) => {
              const largo = value.trim().length;
              if (largo < 2) return "El nombre debe tener al menos 2 caracteres";
              if (largo > 100) return "El nombre no puede superar los 100 caracteres";
              return undefined;
            },
          }}
        >
          {(field) => (
            <Input label="Nombre" value={field.state.value} onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)} errores={field.state.meta.errors} />
          )}
        </form.Field>

        <form.Field name="descripcion">
          {(field) => (
            <Input label="Descripción" value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} />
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
