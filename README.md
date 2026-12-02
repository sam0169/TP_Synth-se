# CampusPrêt

Application web de gestion des prêts de matériel informatique (Cégep de La Pocatière).
Projet de synthèse — Programmation avancée (420-VA9-LP). Développeur : Salim SANNI.

**Technologies :** Next.js (App Router), React, TypeScript, Tailwind CSS, Prisma, PostgreSQL (Neon), Vercel.

## Démarrage en local

1. Installer les dépendances : `npm install`
2. Créer un fichier `.env` (copie de `.env.example`) et y mettre l'URL de ta base Neon :
   `DATABASE_URL="postgresql://..."`
3. Générer le client Prisma et créer les tables : `npx prisma generate` puis `npx prisma db push`
4. Lancer le site : `npm run dev` puis ouvrir http://localhost:3000

## Pages

- `/` : catalogue des équipements et disponibilité
- `/equipements` : ajouter, modifier, supprimer un équipement
- `/emprunts` : enregistrer un prêt, un retour, voir l'historique
- `/a-propos` : développeur et technologies

## Modèle de données

`Equipement` (1) — (plusieurs) `Emprunt`. Disponibilité = quantiteTotale − emprunts sans dateRetour.

## Déploiement (Vercel)

1. Pousser le code sur GitHub.
2. Importer le dépôt dans Vercel.
3. Ajouter la variable d'environnement `DATABASE_URL` (URL Neon). Ne jamais mettre cette URL dans le code.
4. Le build exécute `prisma generate && prisma db push && next build`.

URL déployée : https://tp-synth-se.vercel.app.
