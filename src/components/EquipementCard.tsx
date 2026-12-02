import StatusBadge from "./StatusBadge";

type Props = {
  nom: string;
  categorie: string;
  description: string | null;
  quantiteTotale: number;
  disponible: number;
};

export default function EquipementCard({
  nom,
  categorie,
  description,
  quantiteTotale,
  disponible,
}: Props) {
  return (
    <div className="border border-slate-700 border-t-4 border-t-cyan-400 rounded-lg p-4 bg-slate-900">
      <h3 className="font-semibold text-lg text-white">{nom}</h3>
      <p className="text-cyan-300 text-sm">{categorie}</p>
      {description && (
        <p className="text-slate-300 text-sm mt-2">{description}</p>
      )}
      <p className="text-sm text-slate-300 mt-2">
        {disponible} / {quantiteTotale} {disponible > 1 ? "disponibles" : "disponible"}
      </p>
      <div className="mt-3">
        <StatusBadge
          actif={disponible > 0}
          texte={disponible > 0 ? "Disponible" : "Indisponible"}
        />
      </div>
    </div>
  );
}
