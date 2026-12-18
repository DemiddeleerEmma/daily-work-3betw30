import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteArticle } from "../lib/actions";
import { DoitEtreConnecte } from "../_components/DoitEtreConnecte";
import { getArticleById, isValidId } from "../lib/articles";
import { getCurrentUser } from "@/app/lib/session";

// `params` est lu dans le composant enveloppé par <Suspense> : la page est rendue à la requête.
async function FicheArticle({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return <DoitEtreConnecte />;

  const { id } = await params;
  if (!isValidId(id)) notFound();

  const article = await getArticleById(id);
  if (!article) notFound();

  return (
    <article className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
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
      <h2 className="mt-2 text-3xl font-bold text-white">{article.titre}</h2>
      <p className="mt-4 whitespace-pre-line leading-relaxed text-gray-300">
        {article.texte}
      </p>

      <div className="mt-8 flex items-center gap-3">
        <Link
          href={`/my-blog/${article.id}/edit`}
          className="rounded-lg border border-gray-700 px-5 py-2 font-semibold text-gray-100 transition hover:border-emerald-500 hover:text-emerald-400"
        >
          Modifier
        </Link>
        <form action={deleteArticle.bind(null, article.id)}>
          <button
            type="submit"
            className="rounded-lg border border-red-900 px-5 py-2 font-semibold text-red-400 transition hover:bg-red-950"
          >
            Supprimer
          </button>
        </form>
      </div>
    </article>
  );
}

export default function ArticlePage(props: PageProps<"/my-blog/[id]">) {
  return (
    <>
      <Link
        href="/my-blog"
        className="mb-6 inline-block text-sm text-gray-400 hover:text-emerald-400"
      >
        ← Retour à la liste
      </Link>
      <Suspense
        fallback={<p className="text-center text-gray-500">Chargement…</p>}
      >
        <FicheArticle params={props.params} />
      </Suspense>
    </>
  );
}
