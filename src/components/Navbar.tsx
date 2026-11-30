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
    <nav className="bg-blue-600 text-white px-6 py-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <Link href="/" className="text-xl font-bold">
          CampusPrêt
        </Link>
        <div className="flex gap-2">
          {liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className={`px-3 py-1 rounded text-sm ${
                pathname === lien.href
                  ? "bg-white text-blue-600 font-semibold"
                  : "hover:bg-blue-500"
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
