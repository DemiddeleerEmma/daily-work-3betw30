import Link from "next/link";
import { getCurrentUser } from "../lib/session";
import { logout } from "../lib/auth";

/** Affiche « Connexion / Inscription » ou l'utilisateur connecté + Déconnexion. */
export async function UserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex gap-6 text-lg">
        <Link href="/login" className="text-cyan-50 hover:underline">
          Connexion
        </Link>
        <Link href="/register" className="text-cyan-50 hover:underline">
          Inscription
        </Link>
      </div>
    );
  }

  return (
    <form action={logout} className="flex items-center gap-4 text-lg">
      <span>Connecté : {user}</span>
      <button type="submit" className="underline hover:no-underline">
        Déconnexion
      </button>
    </form>
  );
}
