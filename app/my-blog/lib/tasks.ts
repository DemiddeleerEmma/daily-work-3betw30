"use server";

import { db } from "@/db";
import { blogTable } from "@/db/schema";
import { cacheTag, updateTag } from "next/cache";

export type Article = {
  id: number;
  titre: string;
  date: string;
  texte: string;
};

export async function getArticle() {
  "use cache";
  cacheTag("blog");
  const results = await db.select().from(blogTable);
  return results;
}

export async function createArticle(form: FormData) {
  const titre = form.get("titre")?.toString();
  const date = form.get("date")?.toString();
  const texte = form.get("texte")?.toString();

  if (!titre || !date || !texte) return;
  await db.insert(blogTable).values({ titre, date, texte });
  updateTag("blog");
}
