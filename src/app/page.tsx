import { prisma } from "@/lib/prisma";
import EquipementCard from "@/components/EquipementCard";

// Données lues à chaque visite (pas de page figée au moment du build)
export const dynamic = "force-dynamic";

export default async function PageCatalogue() {
  // Récupérer tous les équipements avec leurs emprunts actifs
  const equipements = await prisma.equipement.findMany({
    include: { emprunts: { where: { dateRetour: null } } },
    orderBy: { nom: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-cyan-300">Catalogue d'équipements</h1>

      {equipements.length === 0 ? (
        <p className="text-slate-400">Aucun équipement enregistré.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {equipements.map((eq) => (
            <EquipementCard
              key={eq.id}
              nom={eq.nom}
              categorie={eq.categorie}
              description={eq.description}
              quantiteTotale={eq.quantiteTotale}
              disponible={eq.quantiteTotale - eq.emprunts.length}
            />
          ))}
        </div>
      )}
    </div>
  );
}
