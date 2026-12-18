"use server";

import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { blogTable } from "@/db/schema";
import { isValidId } from "./articles";

function lireFormulaire(form: FormData) {
  const titre = form.get("titre")?.toString().trim();
  const texte = form.get("texte")?.toString().trim();
  if (!titre || !texte) return null;
  return { titre, texte };
}

/** Publie un article (la date de publication est posée automatiquement) puis redirige vers sa fiche. */
export async function createArticle(form: FormData) {
  const champs = lireFormulaire(form);
  if (!champs) return;

  const [created] = await db
    .insert(blogTable)
    .values({ ...champs, date: new Date().toISOString() })
    .returning({ id: blogTable.id });

  updateTag("blog");
  redirect(`/my-blog/${created.id}`);
}

/** Modifie le titre et le texte d'un article (la date de publication ne change pas). */
export async function updateArticle(id: string, form: FormData) {
  const champs = lireFormulaire(form);
  if (!champs || !isValidId(id)) return;

  await db.update(blogTable).set(champs).where(eq(blogTable.id, id));

  updateTag("blog");
  redirect(`/my-blog/${id}`);
}

/** Supprime un article puis redirige vers la liste. */
export async function deleteArticle(id: string) {
  if (!isValidId(id)) return;

  await db.delete(blogTable).where(eq(blogTable.id, id));

  updateTag("blog");
  redirect("/my-blog");
}
