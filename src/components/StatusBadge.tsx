type Props = {
  actif: boolean;
  texte: string;
  neutre?: boolean; // gris (ex. emprunt retourné)
};

export default function StatusBadge({ actif, texte, neutre = false }: Props) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        neutre
          ? "bg-slate-600/40 text-slate-300"
          : actif
            ? "bg-emerald-500/20 text-emerald-300"
            : "bg-rose-500/20 text-rose-300"
      }`}
    >
      {texte}
    </span>
  );
}
