"use server";

import { cacheTag, revalidateTag, updateTag } from "next/cache";

export type Article = {
  id: number;
  titre: string;
  date: string;
  texte: string;
};

const blog: Article[] = [];

export async function getArticle() {
  "use cache";
  cacheTag("blog");
  return blog;
}

export async function createArticle(form: FormData) {
  const titre = form.get("titre")?.toString();
  const date = form.get("date")?.toString();
  const texte = form.get("article")?.toString();

  if (!titre || !date || !texte) return;
  blog.push({ id: Date.now(), titre, date, texte });
  updateTag("my-blog");
}
