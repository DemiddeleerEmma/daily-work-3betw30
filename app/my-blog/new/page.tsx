import Link from "next/link";
import { ArticleForm } from "../_components/ArticleForm";
import { createArticle } from "../lib/actions";

export default function NouvelArticlePage() {
  return (
    <>
      <Link
        href="/my-blog"
        className="mb-6 inline-block text-sm text-gray-400 hover:text-emerald-400"
      >
        ← Retour à la liste
      </Link>
      <ArticleForm
        titreFormulaire="Nouvel article"
        action={createArticle}
        libelleBouton="Publier"
      />
    </>
  );
}
