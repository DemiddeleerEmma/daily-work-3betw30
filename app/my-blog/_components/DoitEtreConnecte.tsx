import Link from "next/link";

/** Message affiché à la place d'une page réservée aux utilisateurs connectés. */
export function DoitEtreConnecte() {
  return (
    <p className="rounded-2xl border border-gray-800 bg-gray-900 p-6 text-center text-gray-300">
      Vous devez être connecté pour accéder à cette page.{" "}
      <Link href="/login" className="text-emerald-400 hover:underline">
        Se connecter
      </Link>
    </p>
  );
}
