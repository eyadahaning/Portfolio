import { EXPERIENCES, PROJECTS, SITE, TOOLKIT, UI, tr, type Lang } from '@/data/content';

interface P { lang: Lang }
interface TP extends P { tech: string; onPick: (t: string) => void }

const Chapter = ({ n, lang }: { n: string; lang: Lang }) => <span className="m ch">{tr(UI.chapter, lang)} {n}</span>;

function Chips({ list, tech, onPick }: { list: string[]; tech: string; onPick: (t: string) => void }) {
  return (
    <div className="chips">
      {list.map((t) => <button key={t} type="button" aria-pressed={t === tech} onClick={() => onPick(t)}>{t}</button>)}
    </div>
  );
}

export function Hero({ lang }: P) {
  return (
    <div className="hero">
      <div>
        <div className="st"><span className="dot" />{tr(UI.status, lang)}</div>
        <span className="m">Beyond the Code</span>
        <h1>{UI.headline}</h1>
        <p className="tag">{UI.tagline}</p>
        <p className="lead">{tr(UI.lead, lang)}</p>
        <a className="btn f" href="#parcours">{tr(UI.explore, lang)}</a>
        <a className="btn" href={SITE.cv} download>{tr(UI.cv, lang)}</a>
      </div>
      <div className="fr">{SITE.photo ? <img src={SITE.photo} alt={SITE.name} /> : 'E.D.'}</div>
    </div>
  );
}

export function About({ lang }: P) {
  return (
    <section id="about">
      <Chapter n="I" lang={lang} />
      <h2>{tr(UI.aboutTitle, lang)}</h2>
      <p className="lead" style={{ maxWidth: '64ch' }}>{tr(UI.about, lang)}</p>
    </section>
  );
}

export function Experience({ lang, tech, onPick }: TP) {
  return (
    <section id="parcours">
      <Chapter n="II" lang={lang} />
      <h2>{tr(UI.expTitle, lang)}</h2>
      <p className="lead">{tr(UI.expLead, lang)}</p>
      {EXPERIENCES.map((e, i) => (
        <details key={e.org} open={i === EXPERIENCES.length - 1}>
          <summary>
            <span className="m">{e.dates}</span>
            <span><h3>{e.org}</h3><span className="sub">{tr(e.role, lang)}</span></span>
          </summary>
          <div className="bd">
            <p>{tr(e.context, lang)}</p>
            <ul>{e.tasks.map((t, k) => <li key={k}>{tr(t, lang)}</li>)}</ul>
            <Chips list={e.tech} tech={tech} onPick={onPick} />
          </div>
        </details>
      ))}
    </section>
  );
}

export function Projects({ lang, tech, onPick }: TP) {
  return (
    <section id="projets">
      <Chapter n="III" lang={lang} />
      <h2>{tr(UI.projTitle, lang)}</h2>
      <div className="g">
        {PROJECTS.map((p) => (
          <div className="pn" key={tr(p.name, 'fr')}>
            <span className="m">{tr(p.kind, lang)}</span>
            <h3>{tr(p.name, lang)}</h3>
            <p>{tr(p.summary, lang)}</p>
            <Chips list={p.tech} tech={tech} onPick={onPick} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Toolkit({ lang, tech, onPick }: TP) {
  const items = [
    ...EXPERIENCES.map((e) => ({ name: e.org, kind: tr(e.role, lang), tech: e.tech })),
    ...PROJECTS.map((p) => ({ name: tr(p.name, lang), kind: tr(p.kind, lang), tech: p.tech })),
  ];
  const hits = tech ? items.filter((i) => i.tech.includes(tech)) : [];
  return (
    <section id="toolkit">
      <Chapter n="IV" lang={lang} />
      <h2>Toolkit</h2>
      {TOOLKIT.map(([label, list]) => (
        <div key={tr(label, 'fr')}>
          <p className="grp">{tr(label, lang)}</p>
          <Chips list={list} tech={tech} onPick={onPick} />
        </div>
      ))}
      <div className="res" id="res" aria-live="polite">
        {tech ? (
          <>
            <b>{tech}</b>
            {hits.map((h) => <div key={h.name}>{h.name} <span className="m">{h.kind}</span></div>)}
          </>
        ) : <span className="m">{tr(UI.kitHint, lang)}</span>}
      </div>
    </section>
  );
}

export function Contact({ lang }: P) {
  return (
    <section id="contact">
      <Chapter n="V" lang={lang} />
      <h2>{tr(UI.contactTitle, lang)}</h2>
      <p className="lead">{tr(UI.contactLead, lang)}</p>
      <a className="btn f" href={`mailto:${SITE.email}`}>{SITE.email}</a>
      <a className="btn" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </section>
  );
}
