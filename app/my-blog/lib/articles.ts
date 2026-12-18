import { desc, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/db";
import { blogTable } from "@/db/schema";

export type { Article } from "@/db/schema";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isValidId(id: string) {
  return UUID_RE.test(id);
}

export async function getArticles() {
  "use cache";
  cacheTag("blog");
  return db.select().from(blogTable).orderBy(desc(blogTable.date));
}

export async function getArticleById(id: string) {
  "use cache";
  cacheTag("blog");
  const [article] = await db
    .select()
    .from(blogTable)
    .where(eq(blogTable.id, id));
  return article;
}
