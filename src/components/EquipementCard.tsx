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
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{nom}</h3>
          <p className="text-gray-500 text-sm">{categorie}</p>
        </div>
        <StatusBadge actif={disponible > 0} texte={`${disponible} dispo`} />
      </div>
      {description && (
        <p className="text-gray-600 text-sm mt-2">{description}</p>
      )}
      <p className="text-sm text-gray-400 mt-2">
        Total : {quantiteTotale} · Disponibles : {disponible}
      </p>
    </div>
  );
}
