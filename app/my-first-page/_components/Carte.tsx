/** Carte réutilisable : un emoji animé, un titre et un contenu. */
export function Carte({
  emoji,
  titre,
  children,
}: {
  emoji: string;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition duration-300 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/10">
      <p className="text-4xl">
        {emoji}
      </p>
      <h2 className="mt-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
        {titre}
      </h2>
      <div className="mt-2 text-gray-200">{children}</div>
    </section>
  );
}
