import { prisma } from "@/lib/prisma";
import GestionEquipements from "./GestionEquipements";

export const dynamic = "force-dynamic";

export default async function PageEquipements() {
  const equipements = await prisma.equipement.findMany({
    orderBy: { nom: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-fuchsia-300">Gestion des équipements</h1>
      <GestionEquipements equipements={equipements} />
    </div>
  );
}
