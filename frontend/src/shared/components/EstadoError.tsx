interface EstadoErrorProps {
  mensaje: string;
}

export const EstadoError = ({ mensaje }: EstadoErrorProps) => (
  <div className="flex items-center justify-center gap-3 rounded-lg border border-red-200 bg-red-50 p-8 text-red-600 shadow">
    <span className="h-3 w-3 animate-ping rounded-full bg-red-500" />
    {mensaje}
  </div>
);