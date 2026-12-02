import { prisma } from "@/lib/prisma";
import EquipementCard from "@/components/EquipementCard";

// Données lues à chaque visite (pas de page figée au moment du build)
export const dynamic = "force-dynamic";

export default async function PageCatalogue({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;

  // Liste des catégories pour le filtre
  const toutes = await prisma.equipement.findMany({
    select: { categorie: true },
    distinct: ["categorie"],
    orderBy: { categorie: "asc" },
  });

  // Équipements (filtrés si une catégorie est choisie) avec leurs emprunts actifs
  const equipements = await prisma.equipement.findMany({
    where: categorie ? { categorie } : undefined,
    include: { emprunts: { where: { dateRetour: null } } },
    orderBy: { nom: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-cyan-300">Catalogue d'équipements</h1>

      <form method="get" className="mb-6 flex items-center gap-2">
        <label htmlFor="categorie" className="text-sm text-slate-300">
          Catégorie :
        </label>
        <select
          id="categorie"
          name="categorie"
          defaultValue={categorie ?? ""}
          className="border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2"
        >
          <option value="">Toutes</option>
          {toutes.map((c) => (
            <option key={c.categorie} value={c.categorie}>
              {c.categorie}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-500"
        >
          Filtrer
        </button>
      </form>

      {equipements.length === 0 ? (
        <p className="text-slate-400">Aucun équipement trouvé.</p>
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
