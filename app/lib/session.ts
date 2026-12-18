import { compare } from "bcryptjs";
import { cookies } from "next/headers";
import { connection } from "next/server";

/**
 * Renvoie le login de l'utilisateur connecté, ou null.
 * Le cookie "session" contient "login;signature" : on vérifie que la signature
 * correspond bien à SECRET + login, sinon le cookie a été falsifié.
 */
export async function getCurrentUser(): Promise<string | null> {
  // Lu à chaque requête (jamais pendant le build ni en pré-rendu)
  await connection();
  const cookieStore = await cookies();
  const session = cookieStore.get("session");
  const secret = process.env.SECRET;
  if (!session || !secret) return null;

  const [login, signature] = session.value.split(";");
  if (!login || !signature) return null;

  const correct = await compare(secret + login, signature);
  return correct ? login : null;
}
