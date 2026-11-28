import type { ReactNode } from "react";

interface ModalProps {
  titulo: string;
  onClose: () => void;
  children: ReactNode;
}

export const Modal = ({ titulo, onClose, children }: ModalProps) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
    <div
      className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-gray-900">{titulo}</h2>
        <button type="button" onClick={onClose} className="text-2xl leading-none text-gray-400 hover:text-gray-700" aria-label="Cerrar">
          ×
        </button>
      </div>
      {children}
    </div>
  </div>
);
