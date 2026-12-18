"use server";

import { compare, hash } from "bcryptjs";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { usersTable } from "@/db/schema";

const LOGIN_RE = /^[a-zA-Z0-9_.-]{3,30}$/;

/** Crée le cookie de session signé : "login;signature". */
async function ouvrirSession(login: string) {
  const secret = process.env.SECRET;
  if (!secret)
    throw new Error("La variable d'environnement SECRET est manquante");

  const signature = await hash(secret + login, 10);
  const cookieStore = await cookies();
  cookieStore.set("session", `${login};${signature}`, {
    httpOnly: true, // inaccessible au JavaScript du navigateur
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 jours
  });
}

/** Inscription : le mot de passe est salé et haché avant d'être stocké. */
export async function register(form: FormData) {
  const login = String(form.get("login")).trim();
  const password = String(form.get("password"));

  if (!LOGIN_RE.test(login) || password.length < 8) {
    redirect("/register?error=invalid");
  }

  const existing = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.login, login));
  if (existing.length > 0) redirect("/register?error=exists");

  await db.insert(usersTable).values({
    login,
    password: await hash(password, 10),
  });

  await ouvrirSession(login);
  redirect("/my-blog");
}

/** Connexion : on compare le mot de passe tapé avec le hash enregistré. */
export async function login(form: FormData) {
  const login = String(form.get("login")).trim();
  const password = String(form.get("password"));

  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.login, login));
  const loggedIn =
    users.length > 0 ? await compare(password, users[0].password) : false;

  if (!loggedIn) redirect("/login?error=1");

  await ouvrirSession(login);
  redirect("/my-blog");
}

/** Déconnexion : on supprime le cookie. */
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/my-blog");
}
