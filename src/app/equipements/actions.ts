"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Créer un équipement
export async function creerEquipement(formData: FormData) {
  const nom = String(formData.get("nom"));
  const categorie = String(formData.get("categorie"));
  const description = String(formData.get("description")) || null;
  const quantiteTotale = parseInt(String(formData.get("quantiteTotale")));

  // RG-08 : champs obligatoires
  if (!nom || !categorie || !quantiteTotale) {
    return { erreur: "Les champs nom, catégorie et quantité sont obligatoires." };
  }

  // RG-01 : quantité >= 1
  if (quantiteTotale < 1) {
    return { erreur: "La quantité totale doit être au moins 1." };
  }

  await prisma.equipement.create({
    data: { nom, categorie, description, quantiteTotale },
  });

  revalidatePath("/equipements");
  revalidatePath("/");
  return { succes: "Équipement ajouté avec succès." };
}

// Modifier un équipement
export async function modifierEquipement(formData: FormData) {
  const id = parseInt(String(formData.get("id")));
  const nom = String(formData.get("nom"));
  const categorie = String(formData.get("categorie"));
  const description = String(formData.get("description")) || null;
  const quantiteTotale = parseInt(String(formData.get("quantiteTotale")));

  if (!nom || !categorie || !quantiteTotale) {
    return { erreur: "Les champs nom, catégorie et quantité sont obligatoires." };
  }

  if (quantiteTotale < 1) {
    return { erreur: "La quantité totale doit être au moins 1." };
  }

  // RG-07 : ne pas réduire sous le nombre d'emprunts actifs
  const empruntsActifs = await prisma.emprunt.count({
    where: { equipementId: id, dateRetour: null },
  });

  if (quantiteTotale < empruntsActifs) {
    return {
      erreur: `Impossible : ${empruntsActifs} emprunt(s) actif(s). La quantité ne peut pas être inférieure.`,
    };
  }

  await prisma.equipement.update({
    where: { id },
    data: { nom, categorie, description, quantiteTotale },
  });

  revalidatePath("/equipements");
  revalidatePath("/");
  return { succes: "Équipement modifié avec succès." };
}

// Supprimer un équipement
export async function supprimerEquipement(formData: FormData) {
  const id = parseInt(String(formData.get("id")));

  // RG-06 : pas de suppression si un emprunt existe (même retourné)
  const nbEmprunts = await prisma.emprunt.count({
    where: { equipementId: id },
  });

  if (nbEmprunts > 0) {
    return { erreur: "Suppression interdite : cet équipement a un historique d'emprunts." };
  }

  await prisma.equipement.delete({ where: { id } });

  revalidatePath("/equipements");
  revalidatePath("/");
  return { succes: "Équipement supprimé." };
}
