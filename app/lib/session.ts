import { compare } from "bcryptjs";
import { cookies } from "next/headers";
import { connection } from "next/server";

export async function getCurrentUser(): Promise<string | null> {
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
