import Link from "next/link";
import { count, desc } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/db";
import { blogTable } from "@/db/schema";
import { Carte } from "./Carte";

const CITATIONS = [
  "Le code qui marche du premier coup n'existe pas. Celui qui marche après 12 essais, si.",
  "Un bug, c'est juste une fonctionnalité qui n'a pas encore trouvé sa place.",
  "Il n'y a que deux choses difficiles en informatique : nommer les variables.",
  "Ctrl+S est mon meilleur ami.",
  "Docker : « ça marche sur ma machine », mais pour tout le monde.",
  "Un commit par jour éloigne le prof pour toujours.",
  "Le café transforme les idées en code.",
  "Avant de paniquer, relis le message d'erreur.",
];

const EVENEMENTS = [
  { nom: "Noël", emoji: "🎄", mois: 12, jour: 25 },
  { nom: "Nouvel An", emoji: "🎆", mois: 1, jour: 1 },
  { nom: "les vacances d'été", emoji: "🏖️", mois: 7, jour: 1 },
];

/** Une citation tirée au hasard. */
function citationAuHasard() {
  return CITATIONS[Math.floor(Math.random() * CITATIONS.length)];
}

/** Nombre de jours entre aujourd'hui et la prochaine date (mois, jour). */
function joursAvant(maintenant: Date, mois: number, jour: number) {
  const aujourdhui = Date.UTC(
    maintenant.getFullYear(),
    maintenant.getMonth(),
    maintenant.getDate(),
  );
  let cible = Date.UTC(maintenant.getFullYear(), mois - 1, jour);
  if (cible < aujourdhui) cible = Date.UTC(maintenant.getFullYear() + 1, mois - 1, jour);
  return Math.round((cible - aujourdhui) / 86_400_000);
}

/** Tout ce qui change à chaque visite : statistiques, citation, comptes à rebours. */
export async function Stats() {
  await connection(); // calculé à chaque requête, jamais pendant le build

  const [{ total }] = await db.select({ total: count() }).from(blogTable);
  const [dernier] = await db
    .select()
    .from(blogTable)
    .orderBy(desc(blogTable.date))
    .limit(1);

  const citation = citationAuHasard();
  const maintenant = new Date();
  const progression = Math.min(100, total * 10); // 10 articles = 100 %

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Carte emoji="📝" titre="Articles publiés">
          <p className="text-5xl font-extrabold text-white">{total}</p>
          <div
            className="mt-4 h-3 overflow-hidden rounded-full bg-gray-800"
            role="progressbar"
            aria-valuenow={progression}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Objectif : 10 articles"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
              style={{ width: `${progression}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-gray-400">Objectif : 10 articles</p>
        </Carte>

        <Carte emoji="🆕" titre="Dernier article">
          {dernier ? (
            <Link
              href={`/my-blog/${dernier.id}`}
              className="text-lg font-semibold hover:text-emerald-400"
            >
              {dernier.titre}
            </Link>
          ) : (
            <p className="text-gray-400">Pas encore d&apos;article… à toi de jouer !</p>
          )}
        </Carte>

        <Carte emoji="💬" titre="Citation du jour">
          <blockquote className="italic">« {citation} »</blockquote>
          <p className="mt-2 text-xs text-gray-500">(change à chaque visite)</p>
        </Carte>
      </div>

      <h2 className="mt-14 mb-6 text-center text-3xl font-bold text-white">
        ⏳ Compte à rebours
      </h2>
      <ul className="grid gap-6 sm:grid-cols-3">
        {EVENEMENTS.map((evenement) => (
          <li key={evenement.nom}>
            <Carte emoji={evenement.emoji} titre={`Avant ${evenement.nom}`}>
              <p className="text-4xl font-extrabold text-white">
                {joursAvant(maintenant, evenement.mois, evenement.jour)}
                <span className="ml-2 text-lg font-normal text-gray-400">jours</span>
              </p>
            </Carte>
          </li>
        ))}
      </ul>
    </>
  );
}
