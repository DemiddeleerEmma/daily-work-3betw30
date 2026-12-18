import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleForm } from "../../_components/ArticleForm";
import { DoitEtreConnecte } from "../../_components/DoitEtreConnecte";
import { updateArticle } from "../../lib/actions";
import { getArticleById, isValidId } from "../../lib/articles";
import { getCurrentUser } from "@/app/lib/session";

async function FormulaireModification({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await getCurrentUser())) return <DoitEtreConnecte />;

  const { id } = await params;
  if (!isValidId(id)) notFound();

  const article = await getArticleById(id);
  if (!article) notFound();

  return (
    <ArticleForm
      titreFormulaire="Modifier l'article"
      action={updateArticle.bind(null, article.id)}
      libelleBouton="Enregistrer"
      valeurs={{ titre: article.titre, texte: article.texte }}
    />
  );
}

export default function ModifierArticlePage(
  props: PageProps<"/my-blog/[id]/edit">,
) {
  return (
    <>
      <Link
        href={`/my-blog`}
        className="mb-6 inline-block text-sm text-gray-400 hover:text-emerald-400"
      >
        ← Retour à la liste
      </Link>
      <Suspense
        fallback={<p className="text-center text-gray-500">Chargement…</p>}
      >
        <FormulaireModification params={props.params} />
      </Suspense>
    </>
  );
}
