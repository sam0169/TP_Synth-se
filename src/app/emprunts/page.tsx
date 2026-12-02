import { prisma } from "@/lib/prisma";
import GestionEmprunts from "./GestionEmprunts";

// Page Server Component — lecture directe avec Prisma (pattern du cours)
// Données lues à chaque visite (pas de page figée au moment du build)
export const dynamic = "force-dynamic";

export default async function PageEmprunts() {
  // Lecture des équipements avec emprunts actifs (include — pattern relations)
  const equipementsRaw = await prisma.equipement.findMany({
    include: { emprunts: { where: { dateRetour: null } } },
    orderBy: { nom: "asc" },
  });

  // Calcul de la disponibilité pour chaque équipement
  const equipements = equipementsRaw.map((eq) => ({
    id: eq.id,
    nom: eq.nom,
    disponible: eq.quantiteTotale - eq.emprunts.length,
  }));

  // Lecture des emprunts avec le nom de l'équipement (relation)
  const emprunts = await prisma.emprunt.findMany({
    include: { equipement: { select: { nom: true } } },
    orderBy: { dateEmprunt: "desc" },
  });

  // Sérialisation des dates pour le composant client
  const empruntsSerialises = emprunts.map((em) => ({
    id: em.id,
    nomEtudiant: em.nomEtudiant,
    courrielEtudiant: em.courrielEtudiant,
    dateEmprunt: em.dateEmprunt.toISOString(),
    dateRetour: em.dateRetour?.toISOString() ?? null,
    equipement: { nom: em.equipement.nom },
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-amber-300">Gestion des emprunts</h1>
      <GestionEmprunts
        equipements={equipements}
        emprunts={empruntsSerialises}
      />
    </div>
  );
}
