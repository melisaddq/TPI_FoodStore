import type { ReactNode } from "react";

interface EncabezadoProps {
  titulo: string;
  subtitulo?: string;
  children?: ReactNode;
}

export const Encabezado = ({ titulo, subtitulo, children }: EncabezadoProps) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 className="text-3xl font-extrabold text-gray-900">{titulo}</h1>
      {subtitulo && <p className="mt-1 text-gray-500">{subtitulo}</p>}
    </div>
    {children}
  </div>
);
