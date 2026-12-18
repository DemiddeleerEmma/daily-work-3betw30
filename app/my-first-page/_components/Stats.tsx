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
  "Le meilleur moment pour commiter, c'était il y a une heure. Le deuxième meilleur, c'est maintenant.",
  "Un point-virgule oublié peut gâcher une journée entière.",
  "Ça marchait hier. Personne ne sait pourquoi ça ne marche plus aujourd'hui.",
  "Lire la doc, c'est gagner deux heures pour en perdre dix minutes.",
  "Le bug est toujours dans la dernière ligne que tu n'as pas relue.",
  "Il y a 10 sortes de personnes : celles qui comprennent le binaire, et les autres.",
  "Un problème bien nommé est à moitié résolu.",
  "Les commentaires mentent parfois, le code jamais.",
  "Tester, c'est douter. Ne pas tester, c'est pleurer.",
  "Le blocus, c'est comme un marathon : on avance une page à la fois.",
  "Tout grand développeur a commencé par un « Hello World ».",
  "Un message d'erreur est un ami qui te veut du bien, même s'il crie en rouge.",
  "Le code le plus rapide est celui qu'on n'a pas besoin d'écrire.",
  "Redémarrer règle 80 % des problèmes. Les 20 % restants sont dans le .env.",
  "La pause café fait partie du débogage.",
  "Simple vaut mieux que compliqué.",
  "Écris le code comme si la personne qui le relira était fatiguée. Ce sera peut-être toi.",
  "Il n'y a pas de question bête, seulement des variables mal nommées.",
  "Le Wi-Fi tombe toujours au pire moment.",
  "Un bon développeur sait chercher. Un excellent développeur sait quoi chercher.",
  "« Juste une petite modification » : la phrase la plus dangereuse de l'informatique.",
  "Mieux vaut un site simple qui marche qu'un site parfait qui ne démarre pas.",
  "Les tabulations contre les espaces : le débat qui ne finira jamais.",
  "Chaque erreur corrigée est une leçon apprise.",
  "Docker, c'est ranger tout ton projet dans une boîte… puis chercher pourquoi la boîte ne démarre pas.",
  "Git ne perd jamais rien. C'est toi qui ne sais plus où tu l'as mis.",
  "Un .env sur GitHub, et c'est toute la promo qui connaît ton mot de passe.",
  "Prendre une pause, c'est aussi avancer.",
  "Ce n'est pas un bug si personne ne l'a remarqué. (Mais quelqu'un finira par le remarquer.)",
  "Petit à petit, l'oiseau fait son nid… et le développeur son site.",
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
  if (cible < aujourdhui)
    cible = Date.UTC(maintenant.getFullYear() + 1, mois - 1, jour);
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
            <p className="text-gray-400">
              Pas encore d&apos;article… à toi de jouer !
            </p>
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
                <span className="ml-2 text-lg font-normal text-gray-400">
                  jours
                </span>
              </p>
            </Carte>
          </li>
        ))}
      </ul>
    </>
  );
}
