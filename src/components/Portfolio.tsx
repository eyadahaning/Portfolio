'use client';
import { useEffect, useState } from 'react';
import type { Lang } from '@/data/content';
import Header from './Header';
import { About, Contact, Experience, Hero, Projects, Toolkit } from './Sections';

const store = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('fr');
  const [tech, setTech] = useState('');

  useEffect(() => {
    try {
      if (localStorage.getItem('lang') === 'en') setLang('en');
      const th = localStorage.getItem('theme');
      if (th === 'dark' || th === 'light') document.documentElement.dataset.theme = th;
    } catch {}
    const onScroll = () => {
      const h = document.documentElement;
      h.style.setProperty('--p', String(scrollY / Math.max(1, h.scrollHeight - innerHeight)));
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const toggleLang = () => { const n: Lang = lang === 'fr' ? 'en' : 'fr'; setLang(n); store('lang', n); };
  const toggleTheme = () => {
    const el = document.documentElement;
    const dark = el.dataset.theme ? el.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    el.dataset.theme = dark ? 'light' : 'dark';
    store('theme', el.dataset.theme);
  };
  const pick = (t: string) => {
    setTech((p) => (p === t ? '' : t));
    document.getElementById('res')?.scrollIntoView({ block: 'center' });
  };

  return (
    <>
      <div id="th" aria-hidden="true"><i /></div>
      <Header lang={lang} onLang={toggleLang} onTheme={toggleTheme} />
      <main id="top">
        <Hero lang={lang} />
        <About lang={lang} />
        <Experience lang={lang} tech={tech} onPick={pick} />
        <Projects lang={lang} tech={tech} onPick={pick} />
        <Toolkit lang={lang} tech={tech} onPick={pick} />
        <Contact lang={lang} />
        <footer>© {new Date().getFullYear()} Eya Dahan</footer>
      </main>
    </>
  );
}
