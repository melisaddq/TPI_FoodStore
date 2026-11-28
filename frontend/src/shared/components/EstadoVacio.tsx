interface EstadoVacioProps {
  mensaje: string;
}

export const EstadoVacio = ({ mensaje }: EstadoVacioProps) => (
  <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow">{mensaje}</div>
);