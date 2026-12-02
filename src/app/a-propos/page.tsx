export default function PageAPropos() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6 text-pink-300">À propos</h1>

      <div className="bg-slate-900 p-6 rounded-lg border border-pink-500/40 space-y-4">
        <p>
          <strong>CampusPrêt</strong> est une application web de gestion des
          prêts de matériel informatique pour le Cégep de La Pocatière.
        </p>
        <p>
          Elle permet de gérer l'inventaire des équipements disponibles et de
          suivre les emprunts effectués par les étudiants.
        </p>

        <h2 className="text-lg font-semibold pt-2 text-pink-300">Développeur</h2>
        <p className="text-slate-300">Salim SANNI</p>

        <h2 className="text-lg font-semibold pt-2 text-pink-300">Fonctionnalités</h2>
        <ul className="list-disc pl-6 space-y-1 text-slate-300">
          <li>Consultation du catalogue d'équipements</li>
          <li>Gestion complète des équipements (CRUD)</li>
          <li>Enregistrement et suivi des emprunts</li>
          <li>Vérification automatique de la disponibilité</li>
          <li>Validation des règles de gestion</li>
        </ul>

        <h2 className="text-lg font-semibold pt-2 text-pink-300">Technologies</h2>
        <div className="flex flex-wrap gap-2">
          {[
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Prisma",
            "PostgreSQL (Neon)",
            "Vercel",
          ].map((tech) => (
            <span
              key={tech}
              className="bg-pink-500/15 text-pink-300 text-sm px-3 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <h2 className="text-lg font-semibold pt-2 text-pink-300">Cours</h2>
        <p className="text-slate-300">
          Projet de synthèse — Programmation avancée (420-VA9-LP)
          <br />
          Cégep de La Pocatière
        </p>
      </div>
    </div>
  );
}
