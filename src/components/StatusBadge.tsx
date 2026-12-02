type Props = {
  actif: boolean;
  texte: string;
};

export default function StatusBadge({ actif, texte }: Props) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        actif
          ? "bg-emerald-500/20 text-emerald-300"
          : "bg-rose-500/20 text-rose-300"
      }`}
    >
      {texte}
    </span>
  );
}
