const champ =
  "rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-gray-100 placeholder:text-gray-600 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30";

type ArticleFormProps = {
  titreFormulaire: string;
  action: (form: FormData) => Promise<void>;
  libelleBouton: string;
  valeurs?: { titre: string; texte: string };
};

/** Formulaire partagé par /my-blog/new (vide) et /my-blog/[id]/edit (prérempli). */
export function ArticleForm({
  titreFormulaire,
  action,
  libelleBouton,
  valeurs,
}: ArticleFormProps) {
  return (
    <form
      action={action}
      className="rounded-2xl border border-gray-800 bg-gray-900 p-6"
    >
      <h2 className="mb-4 text-lg font-semibold text-white">
        {titreFormulaire}
      </h2>

      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
          Titre
          <input
            name="titre"
            required
            defaultValue={valeurs?.titre}
            placeholder="Mon super article"
            className={champ}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
          Texte
          <textarea
            name="texte"
            rows={8}
            required
            defaultValue={valeurs?.texte}
            placeholder="Écris ton article ici..."
            className={`${champ} resize-y`}
          />
        </label>

        <button
          type="submit"
          className="self-start rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 font-semibold text-gray-950 transition hover:opacity-90 active:scale-[0.98]"
        >
          {libelleBouton}
        </button>
      </div>
    </form>
  );
}
