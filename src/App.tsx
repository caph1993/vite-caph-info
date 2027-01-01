import './css-global';
import { RX } from './cpUtils';
import HomeBody from './Home';
import { lang$, LanguageSelector } from './language'
import { T, type Translated } from './i18n';
import { themeButton } from './css-global/theme';

import css from './App.module.css';

lang$.subscribe(lang => document.documentElement.lang = lang.key);

const route$ = new RX(window.location.hash);
window.addEventListener('popstate', () => route$.set(window.location.hash));

const MainRouter = () => {
  const component = <div></div>;
  const router = async (route: string) => {
    switch (route) {
      case '#!publications': return (await import('./Publications')).default;
      case '#!teaching': return (await import('./Teaching')).default;
      case '#!projects': return (await import('./Projects')).default;
      case '': return HomeBody;
      default: return () => <><span>URL {route} not found.</span><br /><a href="#">Go to the homepage</a></>;
    }
  }
  route$.subscribe(async route => {
    const Replacement = await router(route);
    $(component).html('');
    $(component).append(<Replacement />);
  })
  setTimeout(() => {
    // Pre-cache possible next routes:
    import('./Publications');
    import('./Projects');
    import('./Teaching');
  }, 500);
  return component;
}

const pages: [string, Translated][] = [
  ['#', { en: 'Home', es: 'Inicio', fr: 'Accueil', de: 'Start' }],
  ['#!publications', { en: 'Publications', es: 'Publicaciones', fr: 'Publications', de: 'Publikationen' }],
  ['#!projects', { en: 'Projects', es: 'Proyectos', fr: 'Projets', de: 'Projekte' }],
  ['#!teaching', { en: 'Teaching', es: 'Docencia', fr: 'Enseignement', de: 'Lehre' }],
];

let main = <div class={css.mainParent}>
  <div class={css.navbarParent}>
    <div class={css.navbarBody}>
      <div><LanguageSelector></LanguageSelector></div>
      {pages.map(([href, t]) => <div><a href={href}><T t={t} /></a></div>)}
      {/* <div>
        <a href="./wiki">
          <img class={css.navbarIconWiki} src="/icons/icon-wiki.png" alt="wiki" />
        </a>
      </div> */}
      <div>
        {themeButton}
      </div>
    </div>
  </div>
  <hr class={css.navbarComponentFooter} />
  <div class={css.mainBody}>
    <MainRouter />
    <div class={css.mainEmptyBottom} />
  </div>
</div>
export default main;

$(main).appendTo("body");
//color: #0c4090;
$('<link>', { rel: 'stylesheet', href: '/fonts/font-lmroman.css' }).appendTo('head');


