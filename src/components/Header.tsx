import { NAV, UI, tr, type Lang } from '@/data/content';

interface Props { lang: Lang; onLang: () => void; onTheme: () => void }

export default function Header({ lang, onLang, onTheme }: Props) {
  return (
    <header>
      <a className="logo" href="#top">Eya Dahan</a>
      <nav>{NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{tr(label, lang)}</a>)}</nav>
      <span>
        <button type="button" aria-label="Langue / Language" onClick={onLang}>{lang === 'fr' ? 'EN' : 'FR'}</button>{' '}
        <button type="button" onClick={onTheme}>{tr(UI.theme, lang)}</button>
      </span>
    </header>
  );
}
