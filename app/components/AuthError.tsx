const MESSAGES: Record<string, string> = {
  "1": "Identifiant ou mot de passe incorrect.",
  invalid:
    "Identifiant : 3 à 30 caractères (lettres, chiffres, . _ -). Mot de passe : 8 caractères minimum.",
  exists: "Cet identifiant est déjà utilisé.",
};

export async function AuthError({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { error } = await searchParams;
  if (typeof error !== "string" || !MESSAGES[error]) return null;
  return (
    <p role="alert" className="mb-4 rounded-lg bg-red-950 p-3 text-red-300">
      {MESSAGES[error]}
    </p>
  );
}
