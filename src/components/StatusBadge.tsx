type Props = {
  actif: boolean;
  texte: string;
};

export default function StatusBadge({ actif, texte }: Props) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        actif
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {texte}
    </span>
  );
}
