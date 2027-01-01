import type { Translated } from '../i18n';

interface Project {
  title: string | Translated,
  when?: string,
  text: Translated,
  links?: { href: string, text: string | Translated }[],
  img?: string,
}

const repo = (name: string) => ({ href: `https://github.com/caph1993/${name}`, text: 'GitHub' });
const caoba = () => <a href="https://www.alianzacaoba.co/">Alianza CAOBA</a>;

/** Things that run in the browser, shown as cards */
export const online: (Project & { href: string })[] = [
  {
    title: { en: 'AI piano player', es: 'Piano tocado por una IA', fr: 'Piano joué par une IA', de: 'Klavier spielende KI' },
    href: '/files/public/piano_rnn/performance_rnn.html',
    img: '/images/magenta.png',
    text: {
      en: 'A neural network that improvises on the piano, live on your device. It starts after 3 to 12 seconds of loading. This is a copy of an open-source model by Magenta.',
      es: 'Una red neuronal que improvisa al piano, en vivo en tu dispositivo. Empieza tras 3 a 12 segundos de carga. Es una copia de un modelo de código abierto de Magenta.',
      fr: "Un réseau de neurones qui improvise au piano, en direct sur votre appareil. Il commence après 3 à 12 secondes de chargement. C'est une copie d'un modèle open source de Magenta.",
      de: 'Ein neuronales Netz, das live auf Ihrem Gerät am Klavier improvisiert. Es beginnt nach 3 bis 12 Sekunden Ladezeit. Dies ist eine Kopie eines Open-Source-Modells von Magenta.',
    },
  },
  {
    title: { en: 'Days of the week', es: 'Días de la semana', fr: 'Jours de la semaine', de: 'Wochentage' },
    href: 'https://caph1993.github.io/days-of-the-week/',
    text: {
      en: 'A small game to practise working out in your head which day of the week a date falls on.',
      es: 'Un pequeño juego para practicar el cálculo mental del día de la semana en que cae una fecha.',
      fr: 'Un petit jeu pour s\'entraîner à calculer de tête le jour de la semaine d\'une date.',
      de: 'Ein kleines Spiel, um das Berechnen des Wochentags eines Datums im Kopf zu üben.',
    },
  },
  {
    title: 'ndarray-js',
    href: 'https://caph1993.github.io/ndarray-js/',
    text: {
      en: 'NumPy, but in JavaScript: n-dimensional arrays with the same indexing and broadcasting, keyword arguments, and a parser for Python expressions. The documentation is interactive.',
      es: 'NumPy, pero en JavaScript: arreglos n-dimensionales con la misma indexación y broadcasting, argumentos por nombre y un intérprete de expresiones de Python. La documentación es interactiva.',
      fr: "NumPy, mais en JavaScript : des tableaux à n dimensions avec la même indexation et le même broadcasting, des arguments nommés et un analyseur d'expressions Python. La documentation est interactive.",
      de: 'NumPy, aber in JavaScript: n-dimensionale Arrays mit derselben Indizierung und demselben Broadcasting, benannten Argumenten und einem Parser für Python-Ausdrücke. Die Dokumentation ist interaktiv.',
    },
  },
];

export const personal: Project[] = [
  {
    title: 'mobileBERT demo', when: '2023', links: [repo('mobileBERT')],
    text: {
      en: 'A demonstration, with video, of a language model small enough for a phone.',
      es: 'Una demostración, con video, de un modelo de lenguaje lo bastante pequeño para un teléfono.',
      fr: 'Une démonstration, avec vidéo, d\'un modèle de langage assez petit pour un téléphone.',
      de: 'Eine Demonstration mit Video eines Sprachmodells, das klein genug für ein Handy ist.',
    },
  },
  {
    title: 'avispa-lattices', when: '2022',
    links: [
      { href: 'https://pypi.org/project/avispa-lattices/', text: 'PyPI' },
      { href: 'https://colab.research.google.com/drive/1vFD2qMiVxppqbRaurY_wCnvKf03MaI-9#scrollTo=Ru4cVA6LwKB0', text: 'Tutorial' },
    ],
    text: {
      en: () => <>A Python package for working with mathematical <a class="clarification" href="https://en.wikipedia.org/wiki/Lattice_(order)">lattices</a>: a hashing technique for them, a generator of all lattices up to size 11, and a visualization tool. It is no longer maintained.</>,
      es: () => <>Un paquete de Python para trabajar con <a class="clarification" href="https://es.wikipedia.org/wiki/Ret%C3%ADculo_(orden)">retículos</a> matemáticos: una técnica de hash para ellos, un generador de todos los retículos de hasta 11 elementos y una herramienta de visualización. Ya no se mantiene.</>,
      fr: () => <>Un paquet Python pour travailler avec des <a class="clarification" href="https://fr.wikipedia.org/wiki/Treillis_(ensemble_ordonn%C3%A9)">treillis</a> mathématiques : une technique de hachage, un générateur de tous les treillis jusqu'à 11 éléments et un outil de visualisation. Il n'est plus maintenu.</>,
      de: () => <>Ein Python-Paket für mathematische <a class="clarification" href="https://de.wikipedia.org/wiki/Verband_(Mathematik)">Verbände</a>: ein Hashverfahren, ein Generator aller Verbände mit bis zu 11 Elementen und ein Visualisierungswerkzeug. Es wird nicht mehr gepflegt.</>,
    },
  },
  {
    title: 'caph-docs', when: '2020', links: [repo('caph-docs')],
    text: {
      en: 'A JavaScript library for writing documents, slides and websites.',
      es: 'Una biblioteca de JavaScript para escribir documentos, diapositivas y sitios web.',
      fr: 'Une bibliothèque JavaScript pour écrire des documents, des diapositives et des sites web.',
      de: 'Eine JavaScript-Bibliothek zum Schreiben von Dokumenten, Folien und Webseiten.',
    },
  },
  {
    title: 'caph.info', when: '2019', links: [repo('vite-caph-info'), { href: '/wiki/', text: 'Wiki' }],
    text: {
      en: 'This website. I write it with TypeScript and a few small components of my own, without a framework such as React.',
      es: 'Este sitio web. Lo escribo con TypeScript y unos pocos componentes propios, sin un framework como React.',
      fr: 'Ce site web. Je l\'écris en TypeScript avec quelques petits composants à moi, sans framework comme React.',
      de: 'Diese Website. Ich schreibe sie in TypeScript mit einigen kleinen eigenen Komponenten, ohne ein Framework wie React.',
    },
  },
  {
    title: 'xscreenfilter', when: '2019', links: [repo('xscreenfilter')],
    img: 'https://raw.githubusercontent.com/caph1993/xscreenfilter/master/demo.gif',
    text: {
      en: 'A command-line tool for Linux that changes the brightness and colour temperature of the screen, so it can be used with keyboard shortcuts.',
      es: 'Una herramienta de línea de comandos para Linux que cambia el brillo y la temperatura de color de la pantalla, de modo que se puede usar con atajos de teclado.',
      fr: "Un outil en ligne de commande pour Linux qui change la luminosité et la température de couleur de l'écran, utilisable donc avec des raccourcis clavier.",
      de: 'Ein Kommandozeilenwerkzeug für Linux, das Helligkeit und Farbtemperatur des Bildschirms ändert und sich so mit Tastenkürzeln nutzen lässt.',
    },
  },
];

export const work: Project[] = [
  {
    title: { en: 'Virtual student cards', es: 'Carnés virtuales', fr: 'Cartes étudiantes virtuelles', de: 'Virtuelle Studierendenausweise' },
    when: '2024', links: [{ href: 'https://id.unincca.edu.co', text: 'id.unincca.edu.co' }],
    text: {
      en: 'The system for virtual ID cards of Universidad INCCA, in Bogotá. I developed and deployed it on my own, with Node.js and SQL.',
      es: 'El sistema de carnés virtuales de la Universidad INCCA, en Bogotá. Lo desarrollé y lo puse en marcha yo solo, con Node.js y SQL.',
      fr: "Le système de cartes d'identité virtuelles de l'Universidad INCCA, à Bogota. Je l'ai développé et déployé seul, avec Node.js et SQL.",
      de: 'Das System für virtuelle Ausweise der Universidad INCCA in Bogotá. Ich habe es allein mit Node.js und SQL entwickelt und in Betrieb genommen.',
    },
  },
  {
    title: { en: 'ABC2, sales dashboard', es: 'ABC2, tablero de ventas', fr: 'ABC2, tableau de bord des ventes', de: 'ABC2, Verkaufs-Dashboard' },
    when: '2019',
    text: {
      en: () => <>A web dashboard with forecasts, maps and alerts for the hamburger chain <a href="https://www.elcorral.com/">El Corral</a>, using sales, weather and Twitter data. Made at {caoba()}.</>,
      es: () => <>Un tablero web con pronósticos, mapas y alertas para la cadena de hamburguesas <a href="https://www.elcorral.com/">El Corral</a>, con datos de ventas, clima y Twitter. Hecho en la {caoba()}.</>,
      fr: () => <>Un tableau de bord web avec prévisions, cartes et alertes pour la chaîne de hamburgers <a href="https://www.elcorral.com/">El Corral</a>, à partir de données de ventes, de météo et de Twitter. Réalisé à l'{caoba()}.</>,
      de: () => <>Ein Web-Dashboard mit Prognosen, Karten und Warnungen für die Hamburgerkette <a href="https://www.elcorral.com/">El Corral</a>, auf Basis von Verkaufs-, Wetter- und Twitter-Daten. Entstanden bei der {caoba()}.</>,
    },
  },
  {
    title: 'Uigo', when: '2019',
    text: {
      en: 'A carpooling app for university students, for Android and iOS, which I co-founded. It reached a thousand users, but we stopped for lack of time and incentives.',
      es: 'Una aplicación para compartir carro entre estudiantes universitarios, para Android e iOS, de la que fui cofundador. Llegó a mil usuarios, pero la dejamos por falta de tiempo e incentivos.',
      fr: "Une application de covoiturage entre étudiants, pour Android et iOS, dont j'étais cofondateur. Elle a atteint mille utilisateurs, mais nous avons arrêté faute de temps et de motivation économique.",
      de: 'Eine Mitfahr-App für Studierende, für Android und iOS, die ich mitgegründet habe. Sie erreichte tausend Nutzer, aber wir haben sie aus Mangel an Zeit und Anreizen eingestellt.',
    },
  },
  {
    title: 'Anonylitics', when: '2018',
    text: {
      en: () => <>Anonymization of bank data, with <a href="https://www.grupobancolombia.com/">Bancolombia</a>. Made at {caoba()}.</>,
      es: () => <>Anonimización de datos bancarios, con <a href="https://www.grupobancolombia.com/">Bancolombia</a>. Hecho en la {caoba()}.</>,
      fr: () => <>Anonymisation de données bancaires, avec <a href="https://www.grupobancolombia.com/">Bancolombia</a>. Réalisé à l'{caoba()}.</>,
      de: () => <>Anonymisierung von Bankdaten, mit <a href="https://www.grupobancolombia.com/">Bancolombia</a>. Entstanden bei der {caoba()}.</>,
    },
  },
  {
    title: { en: 'Natural gas forecasts', es: 'Pronósticos de gas natural', fr: 'Prévisions sur le gaz naturel', de: 'Erdgasprognosen' },
    when: '2017',
    text: {
      en: () => <>Machine learning models to forecast the price and supply of commodities such as liquefied natural gas in the United Kingdom and Germany. Internship at <a href="https://www.icis.com/explore/">ICIS</a> in Karlsruhe, Germany.</>,
      es: () => <>Modelos de aprendizaje automático para pronosticar el precio y la oferta de materias primas como el gas natural licuado en el Reino Unido y Alemania. Pasantía en <a href="https://www.icis.com/explore/">ICIS</a>, en Karlsruhe, Alemania.</>,
      fr: () => <>Des modèles d'apprentissage automatique pour prévoir le prix et l'offre de matières premières comme le gaz naturel liquéfié au Royaume-Uni et en Allemagne. Stage chez <a href="https://www.icis.com/explore/">ICIS</a> à Karlsruhe, en Allemagne.</>,
      de: () => <>Modelle des maschinellen Lernens zur Prognose von Preis und Angebot von Rohstoffen wie Flüssigerdgas in Großbritannien und Deutschland. Praktikum bei <a href="https://www.icis.com/explore/">ICIS</a> in Karlsruhe.</>,
    },
  },
];
