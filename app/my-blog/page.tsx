import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getArticles } from "./lib/articles";
import { Protege } from "../components/Protege";

const LONGUEUR_EXTRAIT = 160;

function extrait(texte: string) {
  return texte.length > LONGUEUR_EXTRAIT
    ? `${texte.slice(0, LONGUEUR_EXTRAIT).trimEnd()}…`
    : texte;
}

// Lit la base de données : doit s'exécuter à la requête, jamais pendant `next build`
// (en Docker, la base n'est pas joignable au moment du build).
async function ListeArticles() {
  await connection();
  const articles = await getArticles();

  if (articles.length === 0) {
    return (
      <p className="text-center text-gray-500">
        Aucun article pour le moment.
      </p>
    );
  }

  return (
    <ul className="space-y-6">
      {articles.map((article) => (
        <li key={article.id}>
          <article className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5">
            <time
              dateTime={article.date}
              className="text-xs font-semibold uppercase tracking-wider text-emerald-400"
            >
              {new Date(article.date).toLocaleDateString("fr-BE", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <h2 className="mt-2 text-2xl font-bold text-white">
              <Link
                href={`/my-blog/${article.id}`}
                className="hover:text-emerald-400"
              >
                {article.titre}
              </Link>
            </h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-gray-300">
              {extrait(article.texte)}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}

export default function BlogPage() {
  return (
    <Suspense
      fallback={<p className="text-center text-gray-500">Chargement…</p>}
    >
      {/* Réservé aux utilisateurs connectés : rien n'est calculé sinon */}
      <Protege>
        <div className="mb-8 flex justify-end">
          <Link
            href="/my-blog/new"
            className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 font-semibold text-gray-950 transition hover:opacity-90 active:scale-[0.98]"
          >
            Nouvel article
          </Link>
        </div>
        <ListeArticles />
      </Protege>
    </Suspense>
  );
}
