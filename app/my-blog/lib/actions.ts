"use server";

import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { blogTable } from "@/db/schema";
import { getCurrentUser } from "@/app/lib/session";
import { isValidId } from "./articles";

async function exigerConnexion() {
  if (!(await getCurrentUser())) redirect("/login");
}

function lireFormulaire(form: FormData) {
  const titre = form.get("titre")?.toString().trim();
  const texte = form.get("texte")?.toString().trim();
  if (!titre || !texte) return null;
  return { titre, texte };
}

export async function createArticle(form: FormData) {
  await exigerConnexion();
  const champs = lireFormulaire(form);
  if (!champs) return;

  const [created] = await db
    .insert(blogTable)
    .values({ ...champs, date: new Date().toISOString() })
    .returning({ id: blogTable.id });

  updateTag("blog");
  redirect(`/my-blog/${created.id}`);
}

export async function updateArticle(id: string, form: FormData) {
  await exigerConnexion();
  const champs = lireFormulaire(form);
  if (!champs || !isValidId(id)) return;

  await db.update(blogTable).set(champs).where(eq(blogTable.id, id));

  updateTag("blog");
  redirect(`/my-blog/${id}`);
}

export async function deleteArticle(id: string) {
  await exigerConnexion();
  if (!isValidId(id)) return;

  await db.delete(blogTable).where(eq(blogTable.id, id));

  updateTag("blog");
  redirect("/my-blog");
}
