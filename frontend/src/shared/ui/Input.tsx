import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  errores?: unknown[];
}

export const Input = ({ label, errores = [], className = "", ...props }: InputProps) => (
  <label className="flex flex-col gap-1 text-sm font-semibold text-gray-700">
    {label}
    <input
      className={`rounded border border-gray-300 px-3 py-2 font-normal text-gray-900 focus:border-brand focus:outline-none ${className}`}
      {...props}
    />
    {errores.filter(Boolean).map((err) => (
      <span key={String(err)} className="text-xs font-normal text-red-600">
        {String(err)}
      </span>
    ))}
  </label>
);
