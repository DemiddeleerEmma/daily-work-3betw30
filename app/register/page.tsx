import { Suspense } from "react";
import Link from "next/link";
import { AuthForm } from "../components/AuthForm";
import { AuthError } from "../components/AuthError";
import { register } from "../lib/auth";

export default function RegisterPage(props: PageProps<"/register">) {
  return (
    <main className="flex-1 bg-gray-950 px-4 py-12 text-gray-100">
      <div className="mx-auto max-w-md">
        <Suspense fallback={null}>
          <AuthError searchParams={props.searchParams} />
        </Suspense>
        <AuthForm
          titre="Inscription"
          action={register}
          libelleBouton="Créer mon compte"
        />
        <p className="mt-4 text-sm text-gray-400">
          Déjà un compte ?{" "}
          <Link href="/login" className="text-emerald-400 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </main>
  );
}
