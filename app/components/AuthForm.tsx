const champ =
  "rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-gray-100 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30";

type AuthFormProps = {
  titre: string;
  action: (form: FormData) => Promise<void>;
  libelleBouton: string;
};

/** Formulaire partagé par /login et /register. */
export function AuthForm({ titre, action, libelleBouton }: AuthFormProps) {
  return (
    <form
      action={action}
      className="flex flex-col gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-6"
    >
      <h1 className="text-2xl font-bold text-white">{titre}</h1>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
        Identifiant
        <input
          name="login"
          required
          autoComplete="username"
          className={champ}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
        Mot de passe
        <input
          type="password"
          name="password"
          required
          minLength={8}
          autoComplete="current-password"
          className={champ}
        />
      </label>
      <button
        type="submit"
        className="self-start rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 font-semibold text-gray-950 transition hover:opacity-90"
      >
        {libelleBouton}
      </button>
    </form>
  );
}
