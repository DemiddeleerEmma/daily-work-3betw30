import { connection } from "next/server";
import { Carte } from "./Carte";

const FUN_FACTS = [
  { emoji: "🐙", texte: "Une pieuvre a trois cœurs et le sang bleu." },
  {
    emoji: "🍯",
    texte: "Bien conservé, le miel ne se périme pratiquement jamais.",
  },
  { emoji: "🐌", texte: "Un escargot peut hiberner pendant plusieurs mois." },
  {
    emoji: "🦩",
    texte: "Les flamants roses sont roses à cause de ce qu'ils mangent.",
  },
  {
    emoji: "🦋",
    texte:
      "En 1947, un vrai papillon de nuit coincé dans un ordinateur a été noté comme « bug » dans le carnet de bord.",
  },
  {
    emoji: "🐧",
    texte: "Certains manchots offrent un caillou à leur partenaire.",
  },
  {
    emoji: "🍌",
    texte: "Pour les botanistes, la banane est une baie… mais pas la fraise.",
  },
  {
    emoji: "🦒",
    texte: "La girafe a sept vertèbres dans le cou, exactement comme nous.",
  },
  {
    emoji: "🐝",
    texte: "Les abeilles indiquent où trouver des fleurs en dansant.",
  },
  {
    emoji: "🌙",
    texte: "La Lune s'éloigne de la Terre d'environ 3,8 cm par an.",
  },
  { emoji: "⚡", texte: "Un éclair est plus chaud que la surface du Soleil." },
  { emoji: "🐨", texte: "Un koala peut dormir jusqu'à 20 heures par jour." },
  {
    emoji: "🦦",
    texte:
      "Les loutres de mer se tiennent par la patte pour ne pas dériver en dormant.",
  },
  {
    emoji: "🧠",
    texte: "Le cerveau consomme environ 20 % de l'énergie du corps.",
  },
  {
    emoji: "🐬",
    texte: "Les dauphins dorment avec une moitié du cerveau à la fois.",
  },
  { emoji: "🍫", texte: "Le chocolat est toxique pour les chiens." },
  { emoji: "🦈", texte: "Les requins existaient déjà avant les arbres." },
  { emoji: "🐘", texte: "Les éléphants sont incapables de sauter." },
  {
    emoji: "🦉",
    texte:
      "Une chouette ne peut pas bouger ses yeux : elle tourne la tête à la place.",
  },
  {
    emoji: "🐢",
    texte: "Certaines tortues peuvent respirer… par leur derrière.",
  },
  {
    emoji: "🦘",
    texte:
      "À la naissance, un bébé kangourou n'est pas plus grand qu'un haricot.",
  },
  { emoji: "🐱", texte: "Les chats ne sentent pas le goût sucré." },
  {
    emoji: "🐶",
    texte: "La truffe d'un chien est unique, comme une empreinte digitale.",
  },
  {
    emoji: "🐟",
    texte:
      "Un poisson rouge peut se souvenir de choses pendant plusieurs mois, pas 3 secondes.",
  },
  { emoji: "🐋", texte: "Le cœur d'une baleine bleue pèse environ 180 kg." },
  {
    emoji: "🦥",
    texte: "Un paresseux peut retenir sa respiration pendant 40 minutes.",
  },
  { emoji: "🐊", texte: "Les crocodiles ne peuvent pas tirer la langue." },
  { emoji: "🐼", texte: "Un panda passe environ 12 heures par jour à manger." },
  { emoji: "🐓", texte: "Les oiseaux descendent des dinosaures." },
  {
    emoji: "🦖",
    texte:
      "Le T. rex a vécu plus près de nous dans le temps que du stégosaure.",
  },
  {
    emoji: "🪐",
    texte: "Sur Vénus, une journée dure plus longtemps qu'une année.",
  },
  {
    emoji: "☀️",
    texte:
      "La lumière du Soleil met environ 8 minutes pour arriver jusqu'à nous.",
  },
  {
    emoji: "🌌",
    texte:
      "On estime qu'il y a plus d'étoiles dans l'univers que de grains de sable sur Terre.",
  },
  {
    emoji: "🗼",
    texte:
      "La tour Eiffel grandit de quelques centimètres en été, à cause de la chaleur.",
  },
  {
    emoji: "🏔️",
    texte: "L'Everest grandit encore de quelques millimètres chaque année.",
  },
  {
    emoji: "🌊",
    texte:
      "La majorité du fond des océans n'a jamais été cartographiée en détail.",
  },
  {
    emoji: "🦴",
    texte: "Un bébé naît avec environ 300 os ; un adulte n'en a plus que 206.",
  },
  { emoji: "👃", texte: "Impossible de respirer et d'avaler en même temps." },
  { emoji: "❤️", texte: "Ton cœur bat environ 100 000 fois par jour." },
  {
    emoji: "🥜",
    texte: "La cacahuète n'est pas une noix, mais une légumineuse.",
  },
  { emoji: "🍅", texte: "Pour les botanistes, la tomate est un fruit." },
  {
    emoji: "🎷",
    texte: "Le saxophone a été inventé par un Belge, Adolphe Sax.",
  },
  {
    emoji: "🐍",
    texte: "Le langage Python tient son nom des Monty Python, pas du serpent.",
  },
  {
    emoji: "☕",
    texte: "Le langage Java doit son nom à un café venu de l'île de Java.",
  },
  { emoji: "🖱️", texte: "La première souris d'ordinateur était en bois." },
  {
    emoji: "💾",
    texte:
      "L'icône « Enregistrer » est une disquette, un objet que la plupart d'entre nous n'ont jamais utilisé.",
  },
  { emoji: "🐧", texte: "Tux, la mascotte de Linux, est un manchot." },
  {
    emoji: "🌐",
    texte: "Le tout premier site web, créé au CERN, est toujours en ligne.",
  },
  { emoji: "🔢", texte: "Le mot « bit » vient de l'anglais « binary digit »." },
  {
    emoji: "⌨️",
    texte: "Le clavier QWERTY date de l'époque des machines à écrire.",
  },
  {
    emoji: "📛",
    texte: "Le premier nom de domaine enregistré, en 1985, est symbolics.com.",
  },
];

const NOMBRE_AFFICHE = 6;

/** Mélange une copie de la liste (algorithme de Fisher-Yates) et garde les n premiers. */
function tirerAuHasard<T>(liste: T[], n: number): T[] {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie.slice(0, n);
}

/** Six fun facts différents à chaque visite. */
export async function FunFacts() {
  await connection(); // tiré au hasard à chaque requête, jamais pendant le build

  const facts = tirerAuHasard(FUN_FACTS, NOMBRE_AFFICHE);

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((fact) => (
        <li key={fact.texte}>
          <Carte emoji={fact.emoji} titre="Fun fact">
            <p>{fact.texte}</p>
          </Carte>
        </li>
      ))}
    </ul>
  );
}
