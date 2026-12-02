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
        className="bg-slate-900 p-4 rounded-lg border border-fuchsia-500/50 mb-6"
      >
        <h2 className="font-semibold mb-3 text-fuchsia-300">
          {editId ? "Modifier l'équipement" : "Ajouter un équipement"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm text-slate-300 mb-1">Nom *</label>
            <input
              type="text"
              name="nom"
              defaultValue={editEquipement?.nom ?? ""}
              className="w-full border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2 outline-none focus:border-fuchsia-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Catégorie *
            </label>
            <input
              type="text"
              name="categorie"
              defaultValue={editEquipement?.categorie ?? ""}
              className="w-full border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2 outline-none focus:border-fuchsia-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Description
            </label>
            <input
              type="text"
              name="description"
              defaultValue={editEquipement?.description ?? ""}
              className="w-full border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2 outline-none focus:border-fuchsia-400"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Quantité totale *
            </label>
            <input
              type="number"
              name="quantiteTotale"
              min="1"
              defaultValue={editEquipement?.quantiteTotale ?? ""}
              className="w-full border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2 outline-none focus:border-fuchsia-400"
              required
            />
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="submit"
            className="bg-fuchsia-600 text-white px-4 py-2 rounded hover:bg-fuchsia-500"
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
              className="border border-slate-600 text-slate-200 px-4 py-2 rounded hover:bg-slate-800"
            >
              Annuler
            </button>
          )}
        </div>
      </form>

      {/* Liste des équipements */}
      <h2 className="font-semibold mb-3 text-fuchsia-300">Liste des équipements</h2>
      {equipements.length === 0 ? (
        <p className="text-slate-400">Aucun équipement.</p>
      ) : (
        <div className="space-y-3">
          {equipements.map((eq) => (
            <div
              key={eq.id}
              className="bg-slate-900 p-4 rounded-lg border border-slate-700 border-l-4 border-l-violet-400 flex justify-between items-center"
            >
              <div>
                <p className="font-medium text-white">{eq.nom}</p>
                <p className="text-sm text-slate-400">
                  {eq.categorie} · Qté: {eq.quantiteTotale}
                </p>
                {eq.description && (
                  <p className="text-sm text-slate-500">{eq.description}</p>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditId(eq.id)}
                  className="text-sm border border-violet-400/60 text-violet-300 px-3 py-1 rounded hover:bg-violet-500/10"
                >
                  Modifier
                </button>
                <button
                  onClick={() => setDeleteId(eq.id)}
                  className="text-sm border border-rose-500/60 text-rose-300 px-3 py-1 rounded hover:bg-rose-500/10"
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
