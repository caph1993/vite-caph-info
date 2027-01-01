import type { Translated } from '../i18n';

interface Publication {
  year: number,
  title: string, // In the language of the publication
  authors: string,
  venue: string | Translated,
  links: { href: string, text: string | Translated }[],
  summary: Translated,
}

const thesis: Translated = { en: 'PhD thesis', es: 'Tesis de doctorado', fr: 'Thèse de doctorat', de: 'Dissertation' };
const slides: Translated = { en: 'Slides', es: 'Diapositivas', fr: 'Diapositives', de: 'Folien' };
const paper: Translated = { en: 'Paper', es: 'Artículo', fr: 'Article', de: 'Artikel' };
const doi = (id: string) => ({ href: `https://doi.org/${id}`, text: paper });
const arxiv = (id: string) => ({ href: `https://arxiv.org/abs/${id}`, text: 'arXiv' });
const scholar = (id: string) => ({
  href: `https://scholar.google.com/citations?view_op=view_citation&user=hoQx1RIAAAAJ&citation_for_view=hoQx1RIAAAAJ:${id}`,
  text: 'Google Scholar',
});

export const publications: Publication[] = [
  {
    year: 2026,
    title: 'Information Leakage Envelopes',
    authors: 'Sara Saeidian, Carlos Pinzón, Catuscia Palamidessi',
    venue: 'IEEE CSF 2026',
    links: [doi('10.1109/csf68417.2026.00039'), arxiv('2605.21185')],
    summary: {
      en: 'We introduce a privacy guarantee that bounds the probability of leaking too much information and that remains valid no matter how the published data is processed afterwards.',
      es: 'Introducimos una garantía de privacidad que acota la probabilidad de filtrar demasiada información y que sigue siendo válida sin importar cómo se procesen después los datos publicados.',
      fr: "Nous introduisons une garantie de confidentialité qui borne la probabilité de divulguer trop d'information et qui reste valable quel que soit le traitement ultérieur des données publiées.",
      de: 'Wir führen eine Datenschutzgarantie ein, die die Wahrscheinlichkeit eines zu großen Informationsabflusses begrenzt und gültig bleibt, egal wie die veröffentlichten Daten danach verarbeitet werden.',
    },
  },
  {
    year: 2026,
    title: 'Estimating the True Distribution of Data Collected with Randomized Response',
    authors: 'Carlos Pinzón, Ehab ElSalamouny, Lucas Massot, Alexis Miller, Héber H. Arcolezi, Catuscia Palamidessi',
    venue: 'AAAI 2026',
    links: [doi('10.1609/aaai.v40i42.40888'), arxiv('2601.08603')],
    summary: {
      en: 'To protect privacy, each user can randomly alter their answer before sending it. We give a simple exact formula for the most likely distribution of the true answers, which was previously approximated with a slow iterative algorithm.',
      es: 'Para proteger la privacidad, cada usuario puede alterar su respuesta al azar antes de enviarla. Damos una fórmula exacta y sencilla para la distribución más verosímil de las respuestas verdaderas, que antes se aproximaba con un algoritmo iterativo lento.',
      fr: "Pour protéger la vie privée, chaque utilisateur peut modifier sa réponse au hasard avant de l'envoyer. Nous donnons une formule exacte et simple pour la distribution la plus vraisemblable des vraies réponses, jusqu'ici approchée par un algorithme itératif lent.",
      de: 'Zum Schutz der Privatsphäre kann jede Person ihre Antwort vor dem Senden zufällig verändern. Wir geben eine einfache exakte Formel für die wahrscheinlichste Verteilung der wahren Antworten an, die bisher mit einem langsamen iterativen Algorithmus angenähert wurde.',
    },
  },
  {
    year: 2024,
    title: 'Causal Discovery Under Local Privacy',
    authors: 'Rūta Binkytė, Carlos Pinzón, Szilvia Lestyán, Kangsoo Jung, Héber H. Arcolezi, Catuscia Palamidessi',
    venue: 'CLeaR 2024',
    links: [{ href: 'https://proceedings.mlr.press/v236/binkyte24a.html', text: paper }, arxiv('2311.04037')],
    summary: {
      en: 'Adding noise to data protects people, but it also distorts the relations between variables. We compare several privacy mechanisms by how well causes and effects can still be recovered from the noisy data.',
      es: 'Añadir ruido a los datos protege a las personas, pero también distorsiona las relaciones entre variables. Comparamos varios mecanismos de privacidad según lo bien que permiten recuperar las causas y los efectos a partir de los datos con ruido.',
      fr: "Ajouter du bruit aux données protège les personnes, mais déforme aussi les relations entre les variables. Nous comparons plusieurs mécanismes de confidentialité selon leur capacité à laisser retrouver les causes et les effets dans les données bruitées.",
      de: 'Rauschen in den Daten schützt Personen, verzerrt aber auch die Beziehungen zwischen den Variablen. Wir vergleichen mehrere Datenschutzmechanismen danach, wie gut sich Ursachen und Wirkungen aus den verrauschten Daten noch ermitteln lassen.',
    },
  },
  {
    year: 2024,
    title: 'Isotropic distributions in the p-norm',
    authors: 'Carlos Pinzón',
    venue: { en: 'Personal project', es: 'Proyecto personal', fr: 'Projet personnel', de: 'Persönliches Projekt' },
    links: [{ href: 'https://hal.science/hal-04567089', text: paper }, scholar('7PzlFSSx8tAC')],
    summary: {
      en: 'How to generate random vectors on the unit sphere of the p-norm so that their direction is "uniform", and what "uniform" can mean there. I wrote it in my free time after finishing my PhD.',
      es: 'Cómo generar vectores aleatorios en la esfera unitaria de la norma p de modo que su dirección sea "uniforme", y qué puede significar "uniforme" en ese caso. Lo escribí en mi tiempo libre después de terminar el doctorado.',
      fr: "Comment générer des vecteurs aléatoires sur la sphère unité de la norme p de sorte que leur direction soit « uniforme », et ce que « uniforme » peut signifier dans ce cas. Je l'ai écrit pendant mon temps libre, après ma thèse.",
      de: 'Wie man Zufallsvektoren auf der Einheitssphäre der p-Norm so erzeugt, dass ihre Richtung „gleichmäßig“ ist, und was „gleichmäßig“ dort bedeuten kann. Ich habe den Artikel nach meiner Promotion in meiner Freizeit geschrieben.',
    },
  },
  {
    year: 2023,
    title: 'Fairness and privacy issues in machine learning',
    authors: 'Carlos Pinzón',
    venue: thesis,
    links: [{ href: 'https://theses.fr/2023IPPAX126', text: 'theses.fr' }],
    summary: {
      en: 'My thesis at Institut Polytechnique de Paris, supervised by Catuscia Palamidessi, Frank Valencia and Pablo Piantanida.',
      es: 'Mi tesis en el Institut Polytechnique de Paris, dirigida por Catuscia Palamidessi, Frank Valencia y Pablo Piantanida.',
      fr: "Ma thèse à l'Institut Polytechnique de Paris, encadrée par Catuscia Palamidessi, Frank Valencia et Pablo Piantanida.",
      de: 'Meine Dissertation am Institut Polytechnique de Paris, betreut von Catuscia Palamidessi, Frank Valencia und Pablo Piantanida.',
    },
  },
  {
    year: 2023,
    title: 'Obfuscation Padding Schemes that Minimize Rényi Min-Entropy for Privacy',
    authors: 'Sebastian Simon, Cezara Petrui, Carlos Pinzón, Catuscia Palamidessi',
    venue: 'ISPEC 2023',
    links: [doi('10.1007/978-981-99-7032-2_5')],
    summary: {
      en: 'The size of a file can reveal which file it is, even if it is encrypted. We study how to enlarge files as little as possible while hiding as much as possible.',
      es: 'El tamaño de un archivo puede revelar de qué archivo se trata, aunque esté cifrado. Estudiamos cómo agrandar los archivos lo menos posible ocultando lo más posible.',
      fr: "La taille d'un fichier peut révéler de quel fichier il s'agit, même s'il est chiffré. Nous étudions comment agrandir les fichiers le moins possible tout en cachant le plus possible.",
      de: 'Die Größe einer Datei kann verraten, um welche Datei es sich handelt, selbst wenn sie verschlüsselt ist. Wir untersuchen, wie man Dateien möglichst wenig vergrößert und dabei möglichst viel verbirgt.',
    },
  },
  {
    year: 2023,
    title: 'On the incompatibility of accuracy and equal opportunity',
    authors: 'Carlos Pinzón, Catuscia Palamidessi, Pablo Piantanida, Frank Valencia',
    venue: 'Machine Learning (journal)',
    links: [doi('10.1007/s10994-023-06331-y')],
    summary: {
      en: 'The journal version of our AAAI 2022 paper below, on when fairness and accuracy cannot be achieved together.',
      es: 'La versión de revista de nuestro artículo de AAAI 2022 (más abajo), sobre cuándo no se pueden lograr a la vez la equidad y la precisión.',
      fr: "La version longue, parue en revue, de notre article AAAI 2022 (plus bas), sur les cas où l'équité et la précision ne peuvent pas être obtenues ensemble.",
      de: 'Die Zeitschriftenfassung unseres AAAI-2022-Artikels (weiter unten) darüber, wann Fairness und Genauigkeit nicht gleichzeitig erreichbar sind.',
    },
  },
  {
    year: 2023,
    title: 'Frequency Estimation of Evolving Data Under Local Differential Privacy',
    authors: 'Héber H. Arcolezi, Carlos Pinzón, Catuscia Palamidessi, Sébastien Gambs',
    venue: 'EDBT 2023',
    links: [arxiv('2210.00262')],
    summary: {
      en: 'We propose LOLOHA, a protocol for collecting statistics repeatedly from the same users. It loses much less privacy over time than earlier protocols, with a similar precision.',
      es: 'Proponemos LOLOHA, un protocolo para recoger estadísticas repetidamente de los mismos usuarios. Pierde mucha menos privacidad con el tiempo que los protocolos anteriores, con una precisión similar.',
      fr: 'Nous proposons LOLOHA, un protocole pour collecter des statistiques de façon répétée auprès des mêmes utilisateurs. Il perd beaucoup moins de confidentialité au fil du temps que les protocoles précédents, avec une précision similaire.',
      de: 'Wir stellen LOLOHA vor, ein Protokoll zur wiederholten Erhebung von Statistiken bei denselben Personen. Es verliert mit der Zeit viel weniger Privatsphäre als frühere Protokolle, bei ähnlicher Genauigkeit.',
    },
  },
  {
    year: 2022,
    title: 'Causal Discovery for Fairness',
    authors: 'Rūta Binkytė-Sadauskienė, Karima Makhlouf, Carlos Pinzón, Sami Zhioua, Catuscia Palamidessi',
    venue: {
      en: 'AFCI workshop, NeurIPS 2022 (invited talk)', es: 'Taller AFCI, NeurIPS 2022 (charla invitada)',
      fr: 'Atelier AFCI, NeurIPS 2022 (conférence invitée)', de: 'AFCI-Workshop, NeurIPS 2022 (eingeladener Vortrag)',
    },
    links: [arxiv('2206.06685')],
    summary: {
      en: 'We review algorithms that infer causes and effects from data. Small differences between the models they produce can completely change the conclusion about whether a decision is fair.',
      es: 'Revisamos algoritmos que infieren causas y efectos a partir de datos. Pequeñas diferencias entre los modelos que producen pueden cambiar por completo la conclusión sobre si una decisión es justa.',
      fr: "Nous passons en revue des algorithmes qui déduisent les causes et les effets à partir de données. De petites différences entre les modèles obtenus peuvent changer complètement la conclusion sur l'équité d'une décision.",
      de: 'Wir geben einen Überblick über Algorithmen, die Ursachen und Wirkungen aus Daten ableiten. Kleine Unterschiede zwischen den Modellen können das Urteil darüber, ob eine Entscheidung fair ist, völlig verändern.',
    },
  },
  {
    year: 2022,
    title: 'On the Impossibility of Non-trivial Accuracy in Presence of Fairness Constraints',
    authors: 'Carlos Pinzón, Catuscia Palamidessi, Pablo Piantanida, Frank Valencia',
    venue: 'AAAI 2022',
    links: [doi('10.1609/aaai.v36i7.20770'), arxiv('2107.06944')],
    summary: {
      en: 'We show that for some data, the best classifier that satisfies a well-known fairness criterion (equal opportunity) is no better than always giving the same answer.',
      es: 'Mostramos que, para ciertos datos, el mejor clasificador que cumple un conocido criterio de equidad (igualdad de oportunidades) no es mejor que dar siempre la misma respuesta.',
      fr: "Nous montrons que, pour certaines données, le meilleur classifieur qui respecte un critère d'équité bien connu (l'égalité des chances) ne fait pas mieux que de toujours donner la même réponse.",
      de: 'Wir zeigen, dass bei manchen Daten der beste Klassifikator, der ein bekanntes Fairnesskriterium (Chancengleichheit) erfüllt, nicht besser ist, als immer dieselbe Antwort zu geben.',
    },
  },
  {
    year: 2021,
    title: 'Computing Distributed Knowledge as the Greatest Lower Bound of Knowledge',
    authors: 'Carlos Pinzón, Santiago Quintero, Sergio Ramírez, Frank Valencia',
    venue: 'RAMiCS 2021',
    links: [doi('10.1007/978-3-030-88701-8_25')],
    summary: {
      en: () => <>Algorithms on lattices to compute what a group knows when its members put their knowledge together. There are also <a href="https://caph1993.github.io/GMeetMono/">interactive experiments</a> online.</>,
      es: () => <>Algoritmos sobre retículos para calcular lo que sabe un grupo cuando sus miembros juntan sus conocimientos. También hay <a href="https://caph1993.github.io/GMeetMono/">experimentos interactivos</a> en línea.</>,
      fr: () => <>Des algorithmes sur les treillis pour calculer ce que sait un groupe lorsque ses membres mettent leurs connaissances en commun. Il y a aussi des <a href="https://caph1993.github.io/GMeetMono/">expériences interactives</a> en ligne.</>,
      de: () => <>Algorithmen auf Verbänden, die berechnen, was eine Gruppe weiß, wenn ihre Mitglieder ihr Wissen zusammenlegen. Dazu gibt es <a href="https://caph1993.github.io/GMeetMono/">interaktive Experimente</a> im Netz.</>,
    },
  },
  {
    year: 2020,
    title: 'Algorithmic Analysis of Blockchain Efficiency with Communication Delay',
    authors: 'Carlos Pinzón, Camilo Rocha, Jorge Finke',
    venue: 'FASE 2020',
    links: [doi('10.1007/978-3-030-45234-6_20')],
    summary: {
      en: 'We model how a blockchain grows when messages take time to arrive, and show when producing blocks faster makes the network less efficient.',
      es: 'Modelamos cómo crece una blockchain cuando los mensajes tardan en llegar, y mostramos cuándo producir bloques más rápido hace que la red sea menos eficiente.',
      fr: "Nous modélisons la croissance d'une blockchain lorsque les messages mettent du temps à arriver, et montrons quand produire des blocs plus vite rend le réseau moins efficace.",
      de: 'Wir modellieren, wie eine Blockchain wächst, wenn Nachrichten Zeit brauchen, und zeigen, wann eine schnellere Blockerzeugung das Netzwerk weniger effizient macht.',
    },
  },
  {
    year: 2020,
    title: 'Optimal discretization of random variables with applications to machine learning',
    authors: 'Carlos Pinzón',
    venue: { en: "Master's thesis", es: 'Tesis de maestría', fr: 'Mémoire de master', de: 'Masterarbeit' },
    links: [scholar('YOwf2qJgpHMC')],
    summary: {
      en: 'How to replace a continuous random variable by one with few values while losing as little as possible, and how that helps in machine learning.',
      es: 'Cómo reemplazar una variable aleatoria continua por una con pocos valores perdiendo lo menos posible, y cómo ayuda eso en el aprendizaje automático.',
      fr: "Comment remplacer une variable aléatoire continue par une variable à peu de valeurs en perdant le moins possible, et en quoi cela aide en apprentissage automatique.",
      de: 'Wie man eine stetige Zufallsvariable möglichst verlustarm durch eine mit wenigen Werten ersetzt und wie das beim maschinellen Lernen hilft.',
    },
  },
  {
    year: 2019,
    title: 'Make Puzzles Great Again',
    authors: 'Nicolás Aristizábal, Carlos Pinzón, Camilo Rueda, Frank Valencia',
    venue: 'The Art of Modelling Computational Systems (Festschrift)',
    links: [doi('10.1007/978-3-030-31175-9_25')],
    summary: {
      en: 'A collection of puzzles in recreational mathematics.',
      es: 'Una colección de acertijos de matemática recreativa.',
      fr: "Un recueil d'énigmes de mathématiques récréatives.",
      de: 'Eine Sammlung von Rätseln aus der Unterhaltungsmathematik.',
    },
  },
  {
    year: 2016,
    title: 'Double-spend Attack Models with Time Advantage for Bitcoin',
    authors: 'Carlos Pinzón, Camilo Rocha',
    venue: 'CLEI 2016, ENTCS',
    links: [doi('10.1016/j.entcs.2016.12.006'), { href: '/files/public/projects/bitcoin-javcali-2018.pdf', text: slides }],
    summary: {
      en: 'Two models, one continuous and one discrete, of an attacker who tries to spend the same bitcoins twice after secretly getting a head start. A head start helps, but without enormous computing power the attack remains very unlikely to succeed.',
      es: 'Dos modelos, uno continuo y otro discreto, de un atacante que intenta gastar dos veces los mismos bitcoins tras tomar ventaja en secreto. La ventaja ayuda, pero sin un enorme poder de cómputo el ataque sigue teniendo muy pocas probabilidades de éxito.',
      fr: "Deux modèles, l'un continu et l'autre discret, d'un attaquant qui tente de dépenser deux fois les mêmes bitcoins après avoir pris de l'avance en secret. L'avance aide, mais sans une énorme puissance de calcul, l'attaque a très peu de chances de réussir.",
      de: 'Zwei Modelle, ein stetiges und ein diskretes, eines Angreifers, der dieselben Bitcoins zweimal ausgeben will, nachdem er sich heimlich einen Vorsprung verschafft hat. Der Vorsprung hilft, aber ohne enorme Rechenleistung bleibt ein Erfolg sehr unwahrscheinlich.',
    },
  },
  {
    year: 2015,
    title: 'Ad-compacidad',
    authors: 'Carlos Pinzón',
    venue: {
      en: 'Undergraduate thesis in mathematics (in Spanish)', es: 'Trabajo de grado en matemáticas',
      fr: "Mémoire de fin d'études en mathématiques (en espagnol)", de: 'Abschlussarbeit in Mathematik (auf Spanisch)',
    },
    links: [
      { href: 'https://repositorio.escuelaing.edu.co/handle/001/647', text: { en: 'Official page', es: 'Página oficial', fr: 'Page officielle', de: 'Offizielle Seite' } },
      { href: '/files/public/projects/ad-compacidad.pdf', text: 'PDF' },
      { href: '/files/public/projects/ad-compacidad-slides.pdf', text: slides },
    ],
    summary: {
      en: 'We define a generalization of compactness in topology, called ad-compactness, and study its main properties. Supervised by Raúl Pachón.',
      es: 'Definimos una generalización de la compacidad en topología, llamada ad-compacidad, y estudiamos sus propiedades principales. Dirigido por Raúl Pachón.',
      fr: "Nous définissons une généralisation de la compacité en topologie, appelée ad-compacité, et étudions ses principales propriétés. Encadré par Raúl Pachón.",
      de: 'Wir definieren eine Verallgemeinerung der Kompaktheit in der Topologie, die Ad-Kompaktheit, und untersuchen ihre wichtigsten Eigenschaften. Betreut von Raúl Pachón.',
    },
  },
];
