CREATE TABLE "Article" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"titre" text NOT NULL,
	"date" text NOT NULL,
	"texte" text NOT NULL
);
