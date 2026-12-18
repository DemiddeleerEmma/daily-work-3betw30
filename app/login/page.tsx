import { Suspense } from "react";
import Link from "next/link";
import { AuthForm } from "../components/AuthForm";
import { AuthError } from "../components/AuthError";
import { login } from "../lib/auth";

export default function LoginPage(props: PageProps<"/login">) {
  return (
    <main className="flex-1 bg-gray-950 px-4 py-12 text-gray-100">
      <div className="mx-auto max-w-md">
        <Suspense fallback={null}>
          <AuthError searchParams={props.searchParams} />
        </Suspense>
        <AuthForm
          titre="Connexion"
          action={login}
          libelleBouton="Se connecter"
        />
        <p className="mt-4 text-sm text-gray-400">
          Pas encore de compte ?{" "}
          <Link href="/register" className="text-emerald-400 hover:underline">
            S&apos;inscrire
          </Link>
        </p>
      </div>
    </main>
  );
}
