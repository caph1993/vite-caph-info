import { T } from './i18n';
import { online, personal, work } from './content/projects';
import style from './Projects.module.css';

const Card = ({ title, img, href, text }: typeof online[number]) => <a class={style.card} href={href}>
  {img && <img src={img} alt="" />}
  <h3><T t={title} /></h3>
  <p><T t={text} /></p>
</a>;

const Project = ({ title, when, img, text, links = [] }: typeof personal[number]) => <div class={style.project}>
  <h3><T t={title} /> <span class={style.when}>{when}</span></h3>
  <p><T t={text} /></p>
  {img && <img src={img} alt="" loading="lazy" />}
  {links.length > 0 && <div class={style.links}>{links.map(({ href, text }) => <a href={href}><T t={text} /></a>)}</div>}
</div>;

const ProjectsBody = () => <>
  <h1 class={style.h1}><T t={{ en: 'Projects', es: 'Proyectos', fr: 'Projets', de: 'Projekte' }} /></h1>

  <h2><T t={{ en: 'Try them online', es: 'Para probar en línea', fr: 'À essayer en ligne', de: 'Online ausprobieren' }} /></h2>
  <div class={style.cards}>{online.map(project => <Card {...project} />)}</div>

  <h2><T t={{ en: 'Open source', es: 'Código abierto', fr: 'Open source', de: 'Open Source' }} /></h2>
  {personal.map(project => <Project {...project} />)}

  <h2><T t={{ en: 'At work', es: 'En el trabajo', fr: 'Au travail', de: 'Im Beruf' }} /></h2>
  {work.map(project => <Project {...project} />)}
</>;

export default ProjectsBody;
