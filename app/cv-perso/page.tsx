import { Suspense } from "react";
import { Protege } from "../components/Protege";

function Header(props: { level: 1 | 2 | 3 | 4; children: React.ReactNode }) {
  const classes = {
    1: "text-5xl font-extrabold tracking-tight text-center mx-auto mb-8 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent",
    2: "text-2xl font-bold uppercase tracking-widest text-emerald-400 border-l-4 border-emerald-400 pl-3 mt-10 mb-4 border-b border-b-neutral-800 pb-2",
    3: "text-xl font-semibold text-white mt-6 mb-1 underline",
    4: "text-xl font-semibold text-white mt-6 mb-1",
  } as const;
  const tag = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
  } as const;
  const Component = tag[props.level];
  return (
    <Component className={classes[props.level]}>{props.children}</Component>
  );
}

function CvContenu() {
  return (
    <div className="bg-gray-900 rounded-xl shadow p-4 text-white container mx-auto">
      <Header level={1}>Curriculum vitae - Demiddeleer Emma</Header>
      <Header level={2}> À PROPOS DE MOI </Header>
      <p>
        Étudiante en ingénierie électrique à l’ECAM Brussels, à la recherche
        d’un stage d’au moins 30 jours (entre le 12/04/2027 et le 29/05/2027)
        pour acquérir une expérience pratique d’ingénieure et développer mes
        compétences techniques.
      </p>
      <Header level={2}>FORMATION</Header>
      <Header level={3}>
        Bachelier en sciences de l’ingénieur industriel – Électricité
      </Header>
      <Header level={4}>Électronique analogique et numérique</Header>
      <p>
        analyse de circuits, traitement du signal, microcontrôleurs, conception
        de cartes électroniques
      </p>
      <Header level={4}>Sciences de l’ingénieur</Header>
      <p>
        mathématiques appliquées, physique générale, électromagnétisme,
        informatique industrielle
      </p>
      <Header level={4}>Modélisation et prototypage</Header>
      <p>
        modélisation de systèmes complexes, réalisation de prototypes
        fonctionnels
      </p>
      <Header level={4}>Gestion de projet et communication</Header>
      <p>planification technique, travail en équipe, rapports professionnels</p>

      <Header level={2}>EXPÉRIENCE PROFESSIONNELLE</Header>
      <Header level={3}>
        Élève-officier – École royale militaire (Défense){" "}
      </Header>
      <Header level={4}>Leadership et commandement</Header>
      <p>
        diriger une équipe sous pression, décider rapidement, donner des ordres
        clairs
      </p>
      <Header level={4}>Résilience et gestion du stress</Header>
      <p>force mentale, adaptabilité, dépassement de ses limites</p>
      <Header level={4}>Travail d’équipe et éthique</Header>
      <p>
        discipline, loyauté, respect et responsabilité partagée au sein d’une
        unité
      </p>
      <Header level={2}>Projets</Header>
      <Header level={3}>
        Projet d’IA Kamisado – cours d’informatique de l’ECAM
      </Header>
      <p>
        IA développée pour le jeu Kamisado et engagée dans un championnat entre
        tous les projets de la classe : 1re place.
        <a
          href="https://www.linkedin.com/posts/ecam-brussels-engineering-school_les-%C3%A9tudiantes-en-2eme-bachelier-en-option-activity-7458452120791482368-TolZ?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAG9MB_8BOWhDO71vvvpx__qrvdEsqEupa1c"
          className="text-amber-200 hover:underline hover:text-amber-300 ml-4"
        >
          site de l&apos;ecam
        </a>
      </p>
      <Header level={3}>Cyber Security Challenge Belgium 2025</Header>
      <p>L’équipe B178ANG a atteint la finale de l’édition 2025.</p>
      <Header level={2}>ACTIVITÉS SOCIALES ET POLITIQUES</Header>
      <Header level={3}>
        Représentante des étudiants ingénieurs industriels francophones
        (ERM){" "}
      </Header>
      <p>
        {" "}
        Élue pour l’année académique 2026–2027 pour représenter ses pairs auprès
        de l’encadrement et relayer les informations importantes.{" "}
      </p>
      <Header level={2}>COMPÉTENCES ET LANGUES</Header>
      <p>
        Microsoft Word | Excel | PowerPoint MATLAB | Python | Arduino (notions)
        | Dessin CAO Altium Designer (débutante)
      </p>
      <p>
        Français – langue maternelle | Néerlandais – B2 (compréhension,
        expression) | Anglais – B2 écoute/lecture, B1 oral/écrit
      </p>
      <Header level={2}>Loisirs</Header>
      <p>Hockey sur gazon | Triathlon | Randonnée</p>
    </div>
  );
}

/** Le CV est réservé aux utilisateurs connectés. */
export default function PersonnalCV() {
  return (
    <Suspense fallback={<p className="p-6 text-center">Chargement…</p>}>
      <Protege>
        <CvContenu />
      </Protege>
    </Suspense>
  );
}
