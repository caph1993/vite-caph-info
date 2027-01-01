import { T } from './i18n';
import { SwitchMore } from './SwitchMore';
import { publications } from './content/publications';
import ProjectIsotropic from './projects/ProjectIsotropic';
import AdCompactness from './projects/AdCompactness';
import style from './Publications.module.css';

// Longer texts, hidden behind "show more"
const details = {
  'Isotropic distributions in the p-norm': ProjectIsotropic,
  'Ad-compacidad': AdCompactness,
};

/** The list of authors, with my own name in bold */
const Authors = ({ authors }: { authors: string }) => {
  const [before, after] = authors.split('Carlos Pinzón');
  return <>{before}<strong>Carlos Pinzón</strong>{after}</>;
}

const PublicationsBody = () => <>
  <h1 class={style.h1}><T t={{ en: 'Publications', es: 'Publicaciones', fr: 'Publications', de: 'Publikationen' }} /></h1>
  <p><T t={{
    en: () => <>From newest to oldest. They are also on <a href="https://scholar.google.com/citations?user=hoQx1RIAAAAJ">Google Scholar</a>.</>,
    es: () => <>De la más reciente a la más antigua. También están en <a href="https://scholar.google.com/citations?user=hoQx1RIAAAAJ">Google Scholar</a>.</>,
    fr: () => <>De la plus récente à la plus ancienne. Elles sont aussi sur <a href="https://scholar.google.com/citations?user=hoQx1RIAAAAJ">Google Scholar</a>.</>,
    de: () => <>Von der neuesten zur ältesten. Sie stehen auch auf <a href="https://scholar.google.com/citations?user=hoQx1RIAAAAJ">Google Scholar</a>.</>,
  }} /></p>
  {publications.map(({ year, title, authors, venue, links, summary }, i) => <>
    {year != publications[i - 1]?.year && <h2>{year}</h2>}
    <div class={style.publication}>
      <h3>{title}</h3>
      <div><Authors authors={authors} /></div>
      <div><em><T t={venue} /></em></div>
      <p><T t={summary} /></p>
      <div class={style.links}>{links.map(({ href, text }) => <a href={href}><T t={text} /></a>)}</div>
      {details[title] && <SwitchMore><div>{details[title]()}</div></SwitchMore>}
    </div>
  </>)}
</>;

export default PublicationsBody;
