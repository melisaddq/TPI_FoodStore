import type { ButtonHTMLAttributes } from "react";

type Variante = "primary" | "secondary" | "danger" | "outline" | "acento";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}

const ESTILOS: Record<Variante, string> = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary: "bg-gray-200 text-gray-700 hover:bg-gray-300",
  danger: "bg-red-500 text-white hover:bg-red-600",
  outline: "border border-brand text-brand hover:bg-brand-light",
  acento: "bg-acento text-brand hover:brightness-95",
};

export const Button = ({ variante = "primary", className = "", type = "button", ...props }: ButtonProps) => (
  <button
    type={type}
    className={`rounded px-4 py-2 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${ESTILOS[variante]} ${className}`}
    {...props}
  />
);
