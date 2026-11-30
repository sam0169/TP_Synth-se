import { prisma } from "@/lib/prisma";
import GestionEquipements from "./GestionEquipements";

// Page Server Component — lecture directe avec Prisma (pattern du cours)
// Données lues à chaque visite (pas de page figée au moment du build)
export const dynamic = "force-dynamic";

export default async function PageEquipements() {
  const equipements = await prisma.equipement.findMany({
    orderBy: { nom: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Gestion des équipements</h1>
      <GestionEquipements equipements={equipements} />
    </div>
  );
}
