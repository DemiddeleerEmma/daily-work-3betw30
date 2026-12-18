import { Suspense } from "react";
import { Hello } from "./_components/Hello";
import { Stats } from "./_components/Stats";
import { FunFacts } from "./_components/FunFacts";

const chargement = <p className="text-center text-gray-500">Chargement…</p>;

export default function MyFirstPage() {
  return (
    <main className="flex-1 bg-gray-950 px-4 py-12 text-gray-100">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <p className="text-6xl" aria-hidden="true">
            🚀
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-emerald-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
            My First Page
          </h1>
          <div className="mt-6">
            <Suspense fallback={chargement}>
              <Hello />
            </Suspense>
          </div>
        </header>

        <Suspense fallback={chargement}>
          <Stats />
        </Suspense>

        <h2 className="mt-14 mb-6 text-center text-3xl font-bold text-white">
          🤓 Le savais-tu ?
        </h2>
        <Suspense fallback={chargement}>
          <FunFacts />
        </Suspense>

        <p className="mt-14 text-center text-sm text-gray-500">
          Recharge la page pour découvrir d&apos;autres fun facts 🔄
        </p>
      </div>
    </main>
  );
}
