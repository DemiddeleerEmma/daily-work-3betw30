import { Suspense } from "react";
import Link from "next/link";
import { ArticleForm } from "../_components/ArticleForm";
import { DoitEtreConnecte } from "../_components/DoitEtreConnecte";
import { createArticle } from "../lib/actions";
import { getCurrentUser } from "@/app/lib/session";

// Lit le cookie de session : rendu à la requête, dans le <Suspense>.
async function FormulaireCreation() {
  if (!(await getCurrentUser())) return <DoitEtreConnecte />;

  return (
    <ArticleForm
      titreFormulaire="Nouvel article"
      action={createArticle}
      libelleBouton="Publier"
    />
  );
}

export default function NouvelArticlePage() {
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
        <FormulaireCreation />
      </Suspense>
    </>
  );
}
