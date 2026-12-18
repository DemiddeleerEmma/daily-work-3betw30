import Link from "next/link";
import { getCurrentUser } from "../lib/session";

/** Affiche son contenu seulement si un utilisateur est connecté. */
export async function Protege({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <p className="mx-auto my-12 max-w-md rounded-2xl border border-gray-300 p-6 text-center">
        Vous devez être connecté pour accéder à cette page.{" "}
        <Link
          href="/login"
          className="font-semibold text-emerald-600 hover:underline"
        >
          Se connecter
        </Link>
      </p>
    );
  }

  return <>{children}</>;
}
