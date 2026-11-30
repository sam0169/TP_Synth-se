"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Créer un emprunt
export async function creerEmprunt(formData: FormData) {
  const equipementId = parseInt(String(formData.get("equipementId")));
  const nomEtudiant = String(formData.get("nomEtudiant"));
  const courrielEtudiant = String(formData.get("courrielEtudiant"));

  // RG-08 : champs obligatoires
  if (!equipementId || !nomEtudiant || !courrielEtudiant) {
    return { erreur: "Tous les champs sont obligatoires." };
  }

  // RG-03 : vérifier la disponibilité
  const equipement = await prisma.equipement.findUnique({
    where: { id: equipementId },
    include: { emprunts: { where: { dateRetour: null } } },
  });

  if (!equipement) {
    return { erreur: "Équipement introuvable." };
  }

  const disponible = equipement.quantiteTotale - equipement.emprunts.length;

  if (disponible <= 0) {
    return { erreur: "Aucun exemplaire disponible pour cet équipement." };
  }

  await prisma.emprunt.create({
    data: { nomEtudiant, courrielEtudiant, equipementId },
  });

  revalidatePath("/emprunts");
  revalidatePath("/");
  return { succes: "Emprunt enregistré avec succès." };
}

// Retourner un emprunt
export async function retournerEmprunt(formData: FormData) {
  const id = parseInt(String(formData.get("id")));

  const emprunt = await prisma.emprunt.findUnique({ where: { id } });

  if (!emprunt) {
    return { erreur: "Emprunt introuvable." };
  }

  // RG-05 : pas de double retour
  if (emprunt.dateRetour) {
    return { erreur: "Cet emprunt a déjà été retourné." };
  }

  await prisma.emprunt.update({
    where: { id },
    data: { dateRetour: new Date() },
  });

  revalidatePath("/emprunts");
  revalidatePath("/");
  return { succes: "Retour enregistré avec succès." };
}
