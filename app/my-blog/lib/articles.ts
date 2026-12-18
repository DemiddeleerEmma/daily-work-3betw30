import { desc, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/db";
import { blogTable } from "@/db/schema";

export type { Article } from "@/db/schema";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Évite une erreur Postgres quand l'URL contient un id qui n'est pas un uuid. */
export function isValidId(id: string) {
  return UUID_RE.test(id);
}

/** Tous les articles, du plus récent au plus ancien. */
export async function getArticles() {
  "use cache";
  cacheTag("blog");
  return db.select().from(blogTable).orderBy(desc(blogTable.date));
}

/** Un article par son id, ou `undefined` s'il n'existe pas. */
export async function getArticleById(id: string) {
  "use cache";
  cacheTag("blog");
  const [article] = await db
    .select()
    .from(blogTable)
    .where(eq(blogTable.id, id));
  return article;
}
