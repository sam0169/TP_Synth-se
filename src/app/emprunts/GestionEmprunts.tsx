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
      {/* Formulaire de prêt */}
      <form
        key={formKey}
        action={gererSoumission}
        className="bg-slate-900 p-4 rounded-lg border border-amber-500/50 mb-6"
      >
        <h2 className="font-semibold mb-3 text-amber-300">Nouveau prêt</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Équipement *
            </label>
            <select
              name="equipementId"
              className="w-full border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2 outline-none focus:border-amber-400"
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
            <label className="block text-sm text-slate-300 mb-1">
              Nom étudiant *
            </label>
            <input
              type="text"
              name="nomEtudiant"
              className="w-full border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2 outline-none focus:border-amber-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Courriel *
            </label>
            <input
              type="email"
              name="courrielEtudiant"
              className="w-full border border-slate-600 bg-slate-800 text-slate-100 rounded px-3 py-2 outline-none focus:border-amber-400"
              required
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="bg-amber-500 text-slate-900 font-semibold px-4 py-2 rounded hover:bg-amber-400"
          >
            Enregistrer le prêt
          </button>
          {message && (
            <div className="flex-1 min-w-48 [&>div]:mb-0">
              <MessageAlert type={message.type} message={message.texte} />
            </div>
          )}
        </div>
      </form>

      {/* Historique des emprunts */}
      <h2 className="font-semibold mb-3 text-amber-300">Historique des emprunts</h2>
      {emprunts.length === 0 ? (
        <p className="text-slate-400">Aucun emprunt enregistré.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-slate-900 rounded-lg border border-slate-700 text-sm text-slate-200">
            <thead className="bg-slate-800 text-amber-200">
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
                <tr key={em.id} className="border-t border-slate-700">
                  <td className="p-3">
                    <div>{em.nomEtudiant}</div>
                    <div className="text-slate-500 text-xs">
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
                      neutre={!!em.dateRetour}
                    />
                  </td>
                  <td className="p-3">
                    {!em.dateRetour && (
                      <button
                        onClick={() => gererRetour(em.id)}
                        className="text-sm border border-amber-400/60 text-amber-300 px-3 py-1 rounded hover:bg-amber-500/10"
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
