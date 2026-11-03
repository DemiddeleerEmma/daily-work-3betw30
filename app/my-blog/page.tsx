import { createArticle, getArticle } from "./lib/tasks";

export default async function BlogPage() {
  const articles = await getArticle();
  const tries = [...articles].sort((a, b) => b.date.localeCompare(a.date));

  const champ =
    "rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-gray-100 placeholder:text-gray-600 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30";

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-12 text-gray-100">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <h1 className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
            Mon blog
          </h1>
        </header>
        <form
          action={createArticle}
          className="mb-12 rounded-2xl border border-gray-800 bg-gray-900 p-6"
        >
          <h2 className="mb-4 text-lg font-semibold text-white">
            Nouvel article
          </h2>

          <div className="grid gap-4 md:grid-cols-[1fr_200px_auto] md:items-end">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              Titre
              <input
                name="titre"
                required
                placeholder="Mon super article"
                className={champ}
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              Date
              <input
                name="date"
                type="date"
                required
                className={`${champ} [color-scheme:dark]`}
              />
            </label>

            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 font-semibold text-gray-950 transition hover:opacity-90 active:scale-[0.98]"
            >
              Publier
            </button>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300 md:col-span-3">
              Texte
              <textarea
                name="texte"
                rows={3}
                required
                placeholder="Écris ton article ici..."
                className={`${champ} resize-y`}
              />
            </label>
          </div>
        </form>
        <ul className="space-y-6">
          {tries.map((article) => (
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
                  {article.titre}
                </h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-gray-300">
                  {article.texte}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
