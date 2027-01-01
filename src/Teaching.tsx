import { T, type Translated } from './i18n';
import style from './Teaching.module.css';

const files = '/files/public/teaching';
const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

const role = {
  assistant: { en: 'Teaching assistant', es: 'Asistente de enseñanza', fr: "Chargé de travaux dirigés", de: 'Tutor' },
  professor: { en: 'Lecturer', es: 'Profesor', fr: 'Enseignant', de: 'Dozent' },
} satisfies Record<string, Translated>;

const syllabus: Translated = { en: 'Syllabus', es: 'Programa del curso', fr: 'Programme du cours', de: 'Kursinhalt' };
const website: Translated = { en: 'Course website', es: 'Página del curso', fr: 'Site du cours', de: 'Kurswebsite' };
const wiki: Translated = { en: 'Course wiki', es: 'Wiki del curso', fr: 'Wiki du cours', de: 'Kurs-Wiki' };

interface Course {
  name: Translated, place: string, role: Translated,
  /** One line per semester or year */
  editions: { when: string, links?: [string, Translated][] }[],
  more?: () => any,
}

const problems = [
  ['mini-tetris', 'Mini tetris'],
  ['fiesta', 'La mega fiesta'],
  ['viaje1', 'Bonos de viaje 1'],
  ['viaje2', 'Bonos de viaje 2'],
  ['sum-game', 'Largest sum game solved'],
  ['3-balanceados', 'Arreglos 3 balanceados'],
  ['3-medianos', 'Arreglos 3 medianos'],
  ['banco', 'Fila en el banco'],
  ['calidad', 'Estudio de calidad'],
  ['lcqs', 'Longest Common Quasi Subsequence'],
  ['museo1', 'Una noche en el museo 1'],
  ['museo2', 'Una noche en el museo 2'],
  ['museo3', 'Una noche en el museo 3'],
  ['pq1', 'Cola de prioridad lenta 1'],
  ['pq2', 'Cola de prioridad lenta 2'],
];

const courses: Course[] = [
  {
    name: { en: 'Computer programming (CSE101, Python)', es: 'Programación de computadores (CSE101, Python)', fr: 'Programmation (CSE101, Python)', de: 'Programmierung (CSE101, Python)' },
    place: 'École Polytechnique', role: role.assistant,
    editions: [{ when: '2021–2022' }, { when: '2020–2021' }],
  },
  {
    name: { en: 'Trees and graphs (AGRA)', es: 'Árboles y grafos (AGRA)', fr: 'Arbres et graphes (AGRA)', de: 'Bäume und Graphen (AGRA)' },
    place: 'Pontificia Universidad Javeriana Cali', role: role.professor,
    editions: [
      {
        when: '2019-2', links: [
          [drive('1vvz4TLB-L3mfENfaXJgwAzzQ897hQUm4'), syllabus],
          ['https://www.camilorocha.info/teaching/agra/2019-2', website],
          ['/wiki/#agra-2019-2', wiki],
        ]
      },
      {
        when: '2019-1', links: [
          [drive('192P_Eg9qwKWi67FQFfdRjmUUSej6PheB'), syllabus],
          ['https://www.camilorocha.info/teaching/agra/2019-1', website],
        ]
      },
      {
        when: '2018-2', links: [
          [drive('1FPw2bQ61SllP7PHPBZKgz7f7Jq-99XbD'), syllabus],
          ['https://www.camilorocha.info/teaching/agra/2018-2', website],
        ]
      },
    ],
  },
  {
    name: { en: 'Modular imperative programming (PIMO)', es: 'Programación imperativa modular (PIMO)', fr: 'Programmation impérative modulaire (PIMO)', de: 'Modulare imperative Programmierung (PIMO)' },
    place: 'Escuela Colombiana de Ingeniería', role: role.professor,
    editions: [{ when: '2018-1', links: [[`${files}/2018-1-pimo/contents.pdf`, syllabus]] }],
    more: () => <>
      <p><T t={{
        en: 'Programming problems that I wrote for the course (in Spanish or English):',
        es: 'Problemas de programación que escribí para el curso:',
        fr: "Problèmes de programmation que j'ai écrits pour le cours (en espagnol ou en anglais) :",
        de: 'Programmieraufgaben, die ich für den Kurs geschrieben habe (auf Spanisch oder Englisch):',
      }} /></p>
      <ul class={style.problems}>
        {problems.map(([file, name]) => <li><a href={`${files}/2018-1-pimo/problems/${file}.pdf`}>{name}</a></li>)}
      </ul>
    </>,
  },
  {
    name: { en: 'Linear algebra (ALLI)', es: 'Álgebra lineal (ALLI)', fr: 'Algèbre linéaire (ALLI)', de: 'Lineare Algebra (ALLI)' },
    place: 'Escuela Colombiana de Ingeniería', role: role.professor,
    editions: [{ when: '2018-1', links: [[`${files}/2018-1-alli/contents.pdf`, syllabus]] }],
  },
  {
    name: { en: 'Algorithms (ALGO)', es: 'Algoritmos (ALGO)', fr: 'Algorithmes (ALGO)', de: 'Algorithmen (ALGO)' },
    place: 'Escuela Colombiana de Ingeniería', role: role.professor,
    editions: [{ when: '2018-1', links: [[`${files}/2018-1-algo/contents.pdf`, syllabus]] }],
  },
  {
    name: { en: 'Linear algebra', es: 'Álgebra lineal', fr: 'Algèbre linéaire', de: 'Lineare Algebra' },
    place: 'Escuela Colombiana de Ingeniería', role: role.assistant,
    editions: [{ when: '2014–2015' }],
  },
];

const TeachingBody = () => <>
  <h1 class={style.h1}><T t={{ en: 'Teaching', es: 'Docencia', fr: 'Enseignement', de: 'Lehre' }} /></h1>
  {courses.map(({ name, place, role, editions, more }) => <div class={style.course}>
    <h2><T t={name} /></h2>
    <div><em>{place}</em>, <T t={role} /></div>
    <ul class={style.editions}>
      {editions.map(({ when, links = [] }) => <li>
        <span>{when}</span>
        {links.map(([href, text]) => <a href={href}><T t={text} /></a>)}
      </li>)}
    </ul>
    {more && more()}
  </div>)}
</>;

export default TeachingBody;
