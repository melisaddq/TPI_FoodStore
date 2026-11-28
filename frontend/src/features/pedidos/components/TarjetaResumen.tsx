import { Card } from "@/shared/ui/Card";

interface TarjetaResumenProps {
  titulo: string;
  valor: string | number;
  color: string;
}

export const TarjetaResumen = ({ titulo, valor, color }: TarjetaResumenProps) => (
  <Card className={`border-l-8 ${color}`}>
    <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">{titulo}</p>
    <p className="mt-2 text-4xl font-extrabold text-gray-900">{valor}</p>
  </Card>
);