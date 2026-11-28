import type { HTMLAttributes } from "react";

export const Card = ({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={`rounded-lg bg-white p-5 shadow-md ${className}`} {...props} />
);
