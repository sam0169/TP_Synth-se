"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const liens = [
    { href: "/", label: "Catalogue" },
    { href: "/equipements", label: "Équipements" },
    { href: "/emprunts", label: "Emprunts" },
    { href: "/a-propos", label: "À propos" },
  ];

  return (
    <nav className="bg-indigo-950 border-b-2 border-fuchsia-500 text-white px-6 py-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <Link href="/" className="text-xl font-bold text-cyan-300">
          CampusPrêt
        </Link>
        <div className="flex gap-2">
          {liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className={`px-3 py-1 rounded text-sm ${
                pathname === lien.href
                  ? "bg-fuchsia-500 text-white font-semibold"
                  : "text-indigo-100 hover:bg-indigo-800"
              }`}
            >
              {lien.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
