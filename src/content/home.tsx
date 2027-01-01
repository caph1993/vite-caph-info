import type { Translated } from '../i18n';

const a = (href: string, text: string) => <a href={href}>{text}</a>;
const formel = () => a('https://formel.ai/', 'Formel AI');
const comete = () => a('https://www.inria.fr/fr/comete', 'Comète');

export const subtitle: Translated = {
  en: 'Mathematician, programmer and researcher',
  es: 'Matemático, programador e investigador',
  fr: 'Mathématicien, programmeur et chercheur',
  de: 'Mathematiker, Programmierer und Forscher',
};

export const intro: Translated[] = [
  {
    en: () => <>I am from Bogotá, Colombia, and I live in France. I work as a research engineer at {formel()}, where we combine generative AI with formal methods, so that what an AI says can be checked with mathematical rigour.</>,
    es: () => <>Soy de Bogotá, Colombia, y vivo en Francia. Trabajo como ingeniero de investigación en {formel()}, donde combinamos la IA generativa con métodos formales para que lo que dice una IA se pueda comprobar con rigor matemático.</>,
    fr: () => <>Je viens de Bogota, en Colombie, et je vis en France. Je suis ingénieur de recherche chez {formel()}, où nous combinons l'IA générative et les méthodes formelles, afin que ce que dit une IA puisse être vérifié avec une rigueur mathématique.</>,
    de: () => <>Ich komme aus Bogotá, Kolumbien, und lebe in Frankreich. Ich arbeite als Forschungsingenieur bei {formel()}, wo wir generative KI mit formalen Methoden verbinden, damit sich die Aussagen einer KI mathematisch streng überprüfen lassen.</>,
  },
  {
    en: () => <>Before that, I did my PhD and a postdoc in the {comete()} team at Inria, working on privacy, fairness and causality in machine learning. My <a href="#!publications">publications</a> also include some work on blockchain, logic and recreational mathematics.</>,
    es: () => <>Antes hice el doctorado y un posdoctorado en el equipo {comete()} de Inria, sobre privacidad, equidad y causalidad en el aprendizaje automático. Entre mis <a href="#!publications">publicaciones</a> también hay trabajos sobre blockchain, lógica y matemática recreativa.</>,
    fr: () => <>Auparavant, j'ai fait ma thèse et un postdoctorat dans l'équipe {comete()} d'Inria, sur la confidentialité, l'équité et la causalité en apprentissage automatique. Mes <a href="#!publications">publications</a> comprennent aussi des travaux sur la blockchain, la logique et les mathématiques récréatives.</>,
    de: () => <>Davor habe ich im Team {comete()} am Inria promoviert und als Postdoc gearbeitet, und zwar zu Datenschutz, Fairness und Kausalität im maschinellen Lernen. Zu meinen <a href="#!publications">Publikationen</a> gehören auch Arbeiten über Blockchain, Logik und Unterhaltungsmathematik.</>,
  },
  {
    en: () => <>In my free time I write <a href="#!projects">open-source tools</a>, play the ukulele and the piano, and enjoy languages, phonetics, chess and go.</>,
    es: () => <>En mi tiempo libre escribo <a href="#!projects">herramientas de código abierto</a>, toco el ukelele y el piano, y disfruto de los idiomas, la fonética, el ajedrez y el go.</>,
    fr: () => <>Pendant mon temps libre, j'écris des <a href="#!projects">outils open source</a>, je joue du ukulélé et du piano, et je m'intéresse aux langues, à la phonétique, aux échecs et au go.</>,
    de: () => <>In meiner Freizeit schreibe ich <a href="#!projects">Open-Source-Werkzeuge</a>, spiele Ukulele und Klavier und beschäftige mich gern mit Sprachen, Phonetik, Schach und Go.</>,
  },
];

export const headings = {
  experience: { en: 'Experience', es: 'Experiencia', fr: 'Expérience', de: 'Berufserfahrung' },
  education: { en: 'Education', es: 'Formación', fr: 'Formation', de: 'Ausbildung' },
  languages: { en: 'Languages', es: 'Idiomas', fr: 'Langues', de: 'Sprachen' },
  cv: { en: 'Curriculum vitae', es: 'Hoja de vida', fr: 'Curriculum vitae', de: 'Lebenslauf' },
} satisfies Record<string, Translated>;

interface Entry { when: string | Translated, what: Translated, where: () => any }

export const experience: Entry[] = [
  {
    when: { en: 'since 2026', es: 'desde 2026', fr: 'depuis 2026', de: 'seit 2026' },
    what: { en: 'Research engineer', es: 'Ingeniero de investigación', fr: 'Ingénieur de recherche', de: 'Forschungsingenieur' },
    where: formel,
  },
  {
    when: '2024–2025',
    what: { en: 'Postdoctoral researcher', es: 'Investigador posdoctoral', fr: 'Chercheur postdoctoral', de: 'Postdoktorand' },
    where: () => <>Inria, {comete()}</>,
  },
  {
    when: '2024',
    what: { en: 'Software engineer', es: 'Ingeniero de software', fr: 'Ingénieur logiciel', de: 'Softwareentwickler' },
    where: () => a('https://unincca.edu.co/', 'Universidad INCCA'),
  },
  {
    when: '2020–2023',
    what: { en: 'Doctoral researcher', es: 'Investigador doctoral', fr: 'Doctorant', de: 'Doktorand' },
    where: () => <>Inria, {comete()}</>,
  },
  {
    when: '2018–2020',
    what: { en: 'Data scientist', es: 'Científico de datos', fr: 'Data scientist', de: 'Data Scientist' },
    where: () => a('https://www.alianzacaoba.co/', 'Alianza CAOBA'),
  },
  {
    when: '2017',
    what: { en: 'Market analyst (intern)', es: 'Analista de mercado (pasante)', fr: 'Analyste de marché (stagiaire)', de: 'Marktanalyst (Praktikant)' },
    where: () => a('https://www.icis.com/explore/', 'ICIS Tschach Solutions'),
  },
];

const ipp = () => a('https://www.ip-paris.fr/', 'Institut Polytechnique de Paris');
const x = () => a('https://www.polytechnique.edu/', 'École Polytechnique');
const puj = () => a('https://www.javerianacali.edu.co/', 'Pontificia Universidad Javeriana Cali');
const eci = () => a('https://www.escuelaing.edu.co', 'Escuela Colombiana de Ingeniería');

// The years are those printed on the diplomas (PhD: year of the defence).
export const education: Entry[] = [
  {
    when: '2023',
    what: {
      en: 'PhD in Mathematics and Computer Science',
      es: 'Doctorado en Matemáticas e Informática',
      fr: 'Doctorat en mathématiques et informatique',
      de: 'Promotion in Mathematik und Informatik',
    },
    where: () => <>{ipp()}, {x()}</>,
  },
  {
    when: '2020',
    what: { en: 'Master in Engineering', es: 'Maestría en Ingeniería', fr: 'Master en ingénierie', de: 'Master in Ingenieurwissenschaften' },
    where: puj,
  },
  {
    when: '2018',
    what: { en: 'Degree in Mathematics', es: 'Matemático', fr: 'Diplôme de mathématiques', de: 'Abschluss in Mathematik' },
    where: eci,
  },
  {
    when: '2017',
    what: { en: 'Degree in Electronic Engineering', es: 'Ingeniero Electrónico', fr: "Diplôme d'ingénieur en électronique", de: 'Abschluss in Elektrotechnik' },
    where: eci,
  },
];

export const award: Translated = {
  en: 'My PhD thesis received the second prize (accessit) of the Plateau de Saclay doctoral prize in 2023.',
  es: 'Mi tesis doctoral recibió el segundo premio (accésit) del premio doctoral del Plateau de Saclay en 2023.',
  fr: 'Ma thèse a reçu le deuxième prix (accessit) du prix doctoral du Plateau de Saclay en 2023.',
  de: 'Meine Dissertation wurde 2023 mit dem zweiten Preis (Accessit) des Promotionspreises des Plateau de Saclay ausgezeichnet.',
};

export const languages: Translated = {
  en: 'Spanish (native), English (fluent), French (professional) and German (intermediate).',
  es: 'Español (nativo), inglés (fluido), francés (profesional) y alemán (intermedio).',
  fr: 'Espagnol (langue maternelle), anglais (courant), français (professionnel) et allemand (intermédiaire).',
  de: 'Spanisch (Muttersprache), Englisch (fließend), Französisch (verhandlungssicher) und Deutsch (Mittelstufe).',
};

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
// Each CV is named in its own language, whatever the language of the page.
export const cvs = [
  { href: drive('1tPIAwDVY_eTpDB641fayBxBVn2e44y-V'), text: 'CV in English 🇺🇳', date: '06/2026' },
  { href: drive('160SwwseNj1qgJNYIuNTn-8XAPrmkTKOp'), text: 'CV en français 🇫🇷', date: '02/2026' },
  { href: drive('1DRIQH7hGbrS1JJDf1FT6p8koG__KJDm-'), text: 'Hoja de vida en español 🇨🇴', date: '10/2025' },
  { href: drive('17wxVvzEmzz2qXpZYIiIq1w3YMOlmAOfj'), text: 'Lebenslauf auf Deutsch 🇩🇪', date: '10/2025' },
];

export const profiles = [
  { href: 'https://scholar.google.com/citations?user=hoQx1RIAAAAJ', text: 'Google Scholar' },
  { href: 'https://github.com/caph1993', text: 'GitHub' },
  { href: 'https://www.linkedin.com/in/caph1993/', text: 'LinkedIn' },
];
