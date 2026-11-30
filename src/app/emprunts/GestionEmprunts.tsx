"use client";

import { useState } from "react";
import { creerEmprunt, retournerEmprunt } from "./actions";
import MessageAlert from "@/components/MessageAlert";
import StatusBadge from "@/components/StatusBadge";

type EquipementDispo = {
  id: number;
  nom: string;
  disponible: number;
};

type Emprunt = {
  id: number;
  nomEtudiant: string;
  courrielEtudiant: string;
  dateEmprunt: string;
  dateRetour: string | null;
  equipement: { nom: string };
};

type Props = {
  equipements: EquipementDispo[];
  emprunts: Emprunt[];
};

export default function GestionEmprunts({ equipements, emprunts }: Props) {
  const [message, setMessage] = useState<{
    type: "succes" | "erreur";
    texte: string;
  } | null>(null);
  const [formKey, setFormKey] = useState(0);

  // Soumettre le formulaire de prêt
  async function gererSoumission(formData: FormData) {
    const result = await creerEmprunt(formData);
    if (result.erreur) {
      setMessage({ type: "erreur", texte: result.erreur });
    } else {
      setMessage({ type: "succes", texte: result.succes! });
      setFormKey((k) => k + 1);
    }
  }

  // Retourner un emprunt
  async function gererRetour(id: number) {
    const formData = new FormData();
    formData.set("id", id.toString());
    const result = await retournerEmprunt(formData);
    if (result.erreur) {
      setMessage({ type: "erreur", texte: result.erreur });
    } else {
      setMessage({ type: "succes", texte: result.succes! });
    }
  }

  return (
    <>
      {message && (
        <MessageAlert type={message.type} message={message.texte} />
      )}

      {/* Formulaire de prêt */}
      <form
        key={formKey}
        action={gererSoumission}
        className="bg-white p-4 rounded-lg shadow-sm border mb-6"
      >
        <h2 className="font-semibold mb-3">Nouveau prêt</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Équipement *
            </label>
            <select
              name="equipementId"
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">-- Choisir --</option>
              {equipements.map((eq) => (
                <option
                  key={eq.id}
                  value={eq.id}
                  disabled={eq.disponible <= 0}
                >
                  {eq.nom} ({eq.disponible} dispo)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Nom étudiant *
            </label>
            <input
              type="text"
              name="nomEtudiant"
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Courriel *
            </label>
            <input
              type="email"
              name="courrielEtudiant"
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Enregistrer le prêt
        </button>
      </form>

      {/* Historique des emprunts */}
      <h2 className="font-semibold mb-3">Historique des emprunts</h2>
      {emprunts.length === 0 ? (
        <p className="text-gray-500">Aucun emprunt enregistré.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-sm border text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3">Étudiant</th>
                <th className="text-left p-3">Équipement</th>
                <th className="text-left p-3">Date</th>
                <th className="text-left p-3">Statut</th>
                <th className="text-left p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {emprunts.map((em) => (
                <tr key={em.id} className="border-t">
                  <td className="p-3">
                    <div>{em.nomEtudiant}</div>
                    <div className="text-gray-400 text-xs">
                      {em.courrielEtudiant}
                    </div>
                  </td>
                  <td className="p-3">{em.equipement.nom}</td>
                  <td className="p-3">
                    {new Date(em.dateEmprunt).toLocaleDateString("fr-CA")}
                  </td>
                  <td className="p-3">
                    <StatusBadge
                      actif={!em.dateRetour}
                      texte={em.dateRetour ? "Retourné" : "Actif"}
                    />
                  </td>
                  <td className="p-3">
                    {!em.dateRetour && (
                      <button
                        onClick={() => gererRetour(em.id)}
                        className="text-sm border px-3 py-1 rounded hover:bg-gray-50"
                      >
                        Retourner
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
