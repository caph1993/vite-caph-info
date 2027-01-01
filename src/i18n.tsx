import { lang$ } from './language';

/** A text in the four languages. TypeScript rejects the build if one is missing. */
export type Translated = {
  en: Content, es: Content, fr: Content, de: Content,
};
/** Use a function (`() => <>...</>`) for texts that contain links or markup. */
type Content = string | (() => any);

/** Shows `t` in the current language. A plain string is shown as is in every language. */
export const T = ({ t }: { t: Translated | string }) => {
  const elem = <span />;
  lang$.subscribe(lang => {
    const content = typeof t == 'string' ? t : t[lang.key];
    elem.replaceChildren(typeof content == 'function' ? content() : content);
  });
  return elem;
}
