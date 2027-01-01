import { T } from './i18n';
import * as content from './content/home';
import style from './Home.module.css';

const Entries = ({ entries }: { entries: typeof content.experience }) => <ul class={style.entries}>
  {entries.map(({ when, what, where }) => <li>
    <span class={style.when}><T t={when} /></span>
    <span><strong><T t={what} /></strong>, {where()}</span>
  </li>)}
</ul>

const HomeBody = () => <>
  <h1 class={style.h1}>Carlos Pinzón</h1>
  <p class={style.subtitle}><T t={content.subtitle} /></p>
  <p class={style.profiles}>
    {content.profiles.map(({ href, text }) => <a href={href}>{text}</a>)}
  </p>

  <div class={style.intro}>
    <img class={style.photo} src="/photos/photo-2024-desk-25.jpg" alt="Carlos Pinzón" />
    {content.intro.map(t => <p><T t={t} /></p>)}
  </div>

  <h2><T t={content.headings.experience} /></h2>
  <Entries entries={content.experience} />

  <h2><T t={content.headings.education} /></h2>
  <Entries entries={content.education} />
  <p><T t={content.award} /></p>

  <h2><T t={content.headings.languages} /></h2>
  <p><T t={content.languages} /></p>

  <h2><T t={content.headings.cv} /></h2>
  <ul>
    {content.cvs.map(({ href, text, date }) => <li><a href={href}>{text}</a> ({date})</li>)}
  </ul>
</>;

export default HomeBody;
