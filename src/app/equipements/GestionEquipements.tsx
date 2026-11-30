"use client";

import { useState } from "react";
import {
  creerEquipement,
  modifierEquipement,
  supprimerEquipement,
} from "./actions";
import MessageAlert from "@/components/MessageAlert";
import ConfirmModal from "@/components/ConfirmModal";

type Equipement = {
  id: number;
  nom: string;
  categorie: string;
  description: string | null;
  quantiteTotale: number;
};

type Props = {
  equipements: Equipement[];
};

export default function GestionEquipements({ equipements }: Props) {
  const [message, setMessage] = useState<{
    type: "succes" | "erreur";
    texte: string;
  } | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [formKey, setFormKey] = useState(0);

  // Équipement en cours de modification
  const editEquipement = editId
    ? equipements.find((eq) => eq.id === editId)
    : null;

  // Soumettre le formulaire (ajout ou modification)
  async function gererSoumission(formData: FormData) {
    let result;
    if (editId) {
      formData.set("id", editId.toString());
      result = await modifierEquipement(formData);
    } else {
      result = await creerEquipement(formData);
    }

    if (result.erreur) {
      setMessage({ type: "erreur", texte: result.erreur });
    } else {
      setMessage({ type: "succes", texte: result.succes! });
      setEditId(null);
      setFormKey((k) => k + 1);
    }
  }

  // Supprimer un équipement
  async function gererSuppression() {
    if (!deleteId) return;
    const formData = new FormData();
    formData.set("id", deleteId.toString());
    const result = await supprimerEquipement(formData);
    if (result.erreur) {
      setMessage({ type: "erreur", texte: result.erreur });
    } else {
      setMessage({ type: "succes", texte: result.succes! });
    }
    setDeleteId(null);
  }

  return (
    <>
      {message && (
        <MessageAlert type={message.type} message={message.texte} />
      )}

      {/* Formulaire d'ajout / modification */}
      <form
        key={editId ?? `create-${formKey}`}
        action={gererSoumission}
        className="bg-white p-4 rounded-lg shadow-sm border mb-6"
      >
        <h2 className="font-semibold mb-3">
          {editId ? "Modifier l'équipement" : "Ajouter un équipement"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom *</label>
            <input
              type="text"
              name="nom"
              defaultValue={editEquipement?.nom ?? ""}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Catégorie *
            </label>
            <input
              type="text"
              name="categorie"
              defaultValue={editEquipement?.categorie ?? ""}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Description
            </label>
            <input
              type="text"
              name="description"
              defaultValue={editEquipement?.description ?? ""}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Quantité totale *
            </label>
            <input
              type="number"
              name="quantiteTotale"
              min="1"
              defaultValue={editEquipement?.quantiteTotale ?? ""}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {editId ? "Enregistrer" : "Ajouter"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setFormKey((k) => k + 1);
              }}
              className="border px-4 py-2 rounded hover:bg-gray-50"
            >
              Annuler
            </button>
          )}
        </div>
      </form>

      {/* Liste des équipements */}
      <h2 className="font-semibold mb-3">Liste des équipements</h2>
      {equipements.length === 0 ? (
        <p className="text-gray-500">Aucun équipement.</p>
      ) : (
        <div className="space-y-3">
          {equipements.map((eq) => (
            <div
              key={eq.id}
              className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{eq.nom}</p>
                <p className="text-sm text-gray-500">
                  {eq.categorie} · Qté: {eq.quantiteTotale}
                </p>
                {eq.description && (
                  <p className="text-sm text-gray-400">{eq.description}</p>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditId(eq.id)}
                  className="text-sm border px-3 py-1 rounded hover:bg-gray-50"
                >
                  Modifier
                </button>
                <button
                  onClick={() => setDeleteId(eq.id)}
                  className="text-sm border border-red-300 text-red-600 px-3 py-1 rounded hover:bg-red-50"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de confirmation de suppression */}
      {deleteId && (
        <ConfirmModal
          message="Voulez-vous vraiment supprimer cet équipement ?"
          onConfirm={gererSuppression}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </>
  );
}
