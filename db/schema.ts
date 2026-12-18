import { pgTable, text, uuid } from "drizzle-orm/pg-core";

export const blogTable = pgTable("Article", {
  id: uuid().defaultRandom().primaryKey(),
  titre: text().notNull(),
  date: text().notNull(),
  texte: text().notNull(),
});
export type Article = typeof blogTable.$inferSelect;

export const usersTable = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  login: text().notNull().unique(),
  password: text().notNull(),
});
