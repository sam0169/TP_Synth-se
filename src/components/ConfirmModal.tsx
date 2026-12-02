"use client";

type Props = {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({ message, onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-slate-900 text-slate-100 border border-slate-600 rounded-lg p-6 max-w-sm mx-4 shadow-xl">
        <p className="mb-4">{message}</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-slate-600 text-slate-200 rounded hover:bg-slate-800"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-rose-600 text-white rounded hover:bg-rose-500"
          >
            Confirmer
          </button>
        </div>
      </div>
    </div>
  );
}
