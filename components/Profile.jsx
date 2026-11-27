'use client';

import { useEffect, useRef, useState } from 'react';
import { content, links, localeOrder, photo, taggerExamples } from '../content';

// PERSON, GPE and LANGUAGE come from KazNERD; ROUTE_NUM and STREET_NAME from my own dataset.
const ENTITY = {
  PERSON: 'per',
  GPE: 'loc',
  LANGUAGE: 'lang',
  ROUTE_NUM: 'route',
  STREET_NAME: 'street',
};

const external = { target: '_blank', rel: 'noreferrer' };

/* ---------- Small building blocks ---------- */

function Icon({ name, size = 24 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'letters':
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="11" height="9" rx="2.5" />
          <path d="M5.5 13v3l3-3" />
          <rect x="10.5" y="10" width="11" height="9" rx="2.5" />
          <path d="M18.5 19v2.5l-2.5-2.5" />
          <text x="8" y="11" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="currentColor" stroke="none">
            Қ
          </text>
          <text x="16" y="17" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="currentColor" stroke="none">
            Я
          </text>
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5 21 21" />
          <path d="M8 10.5h5M10.5 8v5" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...common}>
          <path d="M12 3.5 13.9 9 19.5 11 13.9 13 12 18.5 10.1 13 4.5 11 10.1 9Z" />
          <path d="M19 3v3M17.5 4.5h3" />
        </svg>
      );
    case 'cap':
      return (
        <svg {...common}>
          <path d="M2.5 9 12 4.5 21.5 9 12 13.5Z" />
          <path d="M6.5 11v4.5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V11" />
          <path d="M21.5 9v5" />
        </svg>
      );
    case 'code':
      return (
        <svg {...common}>
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
        </svg>
      );
    case 'rocket':
      return (
        <svg {...common}>
          <path d="M13.5 4.5c3-1.5 5.5-1.5 6-1 .5.5.5 3-1 6l-6 6-5-5Z" />
          <path d="M7.5 10.5 4 10l3-3.5 4 .5M13.5 16.5l.5 3.5 3.5-3-.5-4" />
          <path d="M6.5 17.5 4 20" />
          <circle cx="15.5" cy="8.5" r="1.3" />
        </svg>
      );
    case 'branch':
      return (
        <svg {...common}>
          <circle cx="6" cy="5.5" r="2" />
          <circle cx="6" cy="18.5" r="2" />
          <circle cx="18" cy="8.5" r="2" />
          <path d="M6 7.5v9M18 10.5c0 4-6 3.5-11 6.5" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...common}>
          <path d="M3.5 20.5h17" />
          <path d="M6.5 17v-4M11 17V9M15.5 17v-6M20 17V5" />
        </svg>
      );
    case 'tools':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
          <path d="M17.25 14v6.5M14 17.25h6.5" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...common}>
          <path d="M12 3.5 21 8l-9 4.5L3 8Z" />
          <path d="m3 12.5 9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" />
        </svg>
      );
    case 'doc':
      return (
        <svg {...common}>
          <path d="M6.5 3h8l4 4v14h-12Z" />
          <path d="M14.5 3v4h4M9 12h6M9 15.5h6" />
        </svg>
      );
    case 'chevron':
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case 'crown':
      return (
        <svg {...common}>
          <path d="m3.5 8 4.5 4 4-6 4 6 4.5-4-2 10h-13Z" />
        </svg>
      );
    default:
      return null;
  }
}

// Fades its content in once it scrolls into view. Server HTML is always visible.
function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return undefined;

    setShown(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Entity({ type, index = 0, children }) {
  return (
    // The tag is drawn by CSS from data-label, so it is not part of the text:
    // copying the heading, search engines and screen readers get the plain sentence.
    <mark className={`ent ent--${ENTITY[type]}`} data-label={type} style={{ '--i': index }}>
      {children}
    </mark>
  );
}

function Chips({ items, tone = '' }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className={`chips${tone ? ` chips--${tone}` : ''}`}>
      {items.map((item, i) => (
        <li key={i} className="chips__item">
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionHead({ id, icon, tone, title }) {
  return (
    <Reveal className="section__head">
      <span className={`section__icon tone--${tone}`}>
        <Icon name={icon} />
      </span>
      <h2 id={`${id}-title`} className="section__title">
        {title}
      </h2>
    </Reveal>
  );
}

/* ---------- Header ---------- */

function Header({ t, locale, onLocale }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="top">
      <div className="wrap top__inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">
            A
          </span>
          Ayana Ussenbayeva
        </a>

        <nav className={`nav${open ? ' is-open' : ''}`} id="site-nav" aria-label={t.ui.sections}>
          {t.nav.map((item) => (
            <a key={item.id} className="nav__link" href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="top__end">
          <div className="lang" role="group" aria-label={t.ui.language}>
            {localeOrder.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                className="lang__btn"
                aria-pressed={code === locale}
                onClick={() => onLocale(code)}
              >
                {content[code].label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={t.ui.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Tagger({ t }) {
  const [active, setActive] = useState(0);
  const example = taggerExamples[active];

  return (
    <div className="tagger">
      <div className="tagger__bar">
        <span className="tagger__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="tagger__title">{t.tagger.title}</span>
        <div className="tagger__tabs" role="group" aria-label={t.ui.examples}>
          {taggerExamples.map((ex, i) => (
            <button
              key={ex.id}
              type="button"
              className="tagger__tab"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tagger__body" key={example.id} lang={example.id}>
        <p className="tagger__sentence">
          {example.tokens.map(([token, tag], i) => {
            const type = tag === 'O' ? null : tag.slice(2);
            const space = i > 0 && token !== '.' ? ' ' : '';
            return (
              <span key={i}>
                {space}
                {type ? <span className={`tok tok--${ENTITY[type]}`}>{token}</span> : token}
              </span>
            );
          })}
        </p>
        <ol className="tagger__rows">
          {example.tokens.map(([token, tag], i) => {
            const type = tag === 'O' ? null : tag.slice(2);
            return (
              <li key={i} className="tagger__row" style={{ '--r': i }}>
                <span className="tagger__token">{token}</span>
                <span className={`tagger__tag${type ? ` tag--${ENTITY[type]}` : ' tag--o'}`}>{tag}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="tagger__caption">{t.tagger.caption}</p>
    </div>
  );
}

function Hero({ t, locale }) {
  let entityIndex = 0;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <div className="hero__intro">
            {photo && <img className="avatar" src={photo} alt={t.ui.photoAlt} width="72" height="72" />}
            <p className="pill">
              <span className="pill__dot" aria-hidden="true" />
              {t.hero.pill}
            </p>
          </div>

          <h1 id="hero-title" className="hero__title" key={locale}>
            {t.hero.title.map((segment, i) =>
              segment.e ? (
                <Entity key={i} type={segment.e} index={entityIndex++}>
                  {segment.t}
                </Entity>
              ) : (
                <span key={i}>{segment.t}</span>
              ),
            )}
          </h1>

          <p className="hero__lede">{t.hero.lede}</p>

          <div className="actions">
            <a className="btn btn--grad" href="#projects">
              {t.hero.cta.projects}
            </a>
            {links.github && (
              <a className="btn btn--ghost" href={links.github} {...external}>
                {t.hero.cta.github}
              </a>
            )}
            {links.paper && (
              <a className="btn btn--ghost" href={links.paper} {...external}>
                {t.hero.cta.paper}
              </a>
            )}
            {links.telegram && (
              <a className="btn btn--ghost" href={links.telegram} {...external}>
                {t.hero.cta.telegram}
              </a>
            )}
          </div>
        </div>

        <Tagger t={t} />
      </div>
    </section>
  );
}

function Stats({ t }) {
  return (
    <section className="stats-band" aria-label={t.ui.facts}>
      <div className="wrap stats">
        {t.stats.map((stat, i) => (
          <Reveal key={i} className="stat" delay={i * 80}>
            <p className="stat__value">{stat.value}</p>
            <p className="stat__label">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Sections ---------- */

const TONES = ['per', 'loc', 'lang'];

function Interests({ t }) {
  return (
    <section id="interests" className="section" aria-labelledby="interests-title">
      <div className="wrap">
        <SectionHead id="interests" icon="spark" tone="per" title={t.title} />
        <div className="grid grid--3">
          {t.items.map((item, i) => (
            <Reveal key={i} className="card interest" delay={i * 90}>
              <span className={`tile-icon tone--${TONES[i % 3]}`}>
                <Icon name={item.icon} size={28} />
              </span>
              <h3 className="card__title">{item.name}</h3>
              <p className="card__text">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education({ t }) {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="wrap">
        <SectionHead id="education" icon="cap" tone="loc" title={t.title} />
        <ol className="timeline">
          {t.items.map((item, i) => (
            <Reveal as="li" key={i} className="timeline__item" delay={i * 90}>
              <span className="timeline__dot" aria-hidden="true" />
              <div className="card timeline__card">
                <p className="timeline__when">{item.when}</p>
                <h3 className="card__title">{item.name}</h3>
                <p className="card__text">{item.text}</p>
                <Chips items={item.chips} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BarsVisual({ bars }) {
  return (
    <div className="visual visual--bars" aria-hidden="true">
      {bars.map((bar) => (
        <div key={bar.tag} className={`vbar vbar--${ENTITY[bar.tag]}`}>
          <div className="vbar__head">
            <span className={`tagchip tagchip--${ENTITY[bar.tag]}`}>{bar.tag}</span>
            <span className="vbar__name">{bar.label}</span>
            <span className="vbar__value">{bar.text}</span>
          </div>
          <div className="vbar__track">
            <div className="vbar__fill" style={{ '--w': `${bar.value * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function BoardVisual({ rows }) {
  return (
    <ol className="visual visual--board">
      {rows.map(([name, result], i) => (
        <li key={i} className={`board__row${i === 0 ? ' is-top' : ''}`}>
          <span className="board__mark" aria-hidden="true">
            {i === 0 ? <Icon name="crown" size={16} /> : null}
          </span>
          <span className="board__name">{name}</span>
          <span className="board__result">{result}</span>
        </li>
      ))}
    </ol>
  );
}

function PaperVisual({ paper }) {
  return (
    <div className="visual visual--paper" aria-hidden="true">
      <div className="paper-sheet">
        <p className="paper-sheet__venue">{paper.venue}</p>
        <p className="paper-sheet__title">{paper.work}</p>
        <p className="paper-sheet__authors">
          <span className="paper-sheet__me">{paper.authors[0]}</span>, {paper.authors.slice(1).join(', ')}
        </p>
        <span className="skeleton" style={{ width: '92%' }} />
        <span className="skeleton" style={{ width: '86%' }} />
        <span className="skeleton" style={{ width: '64%' }} />
      </div>
    </div>
  );
}

function ChatVisual() {
  return (
    <div className="visual visual--chat" aria-hidden="true">
      <div className="bubble bubble--user">
        <span className="skeleton" style={{ width: '9rem' }} />
        <span className="skeleton" style={{ width: '6rem' }} />
      </div>
      <div className="bubble bubble--bot">
        <span className="skeleton" style={{ width: '12rem' }} />
        <span className="skeleton" style={{ width: '10rem' }} />
        <span className="skeleton" style={{ width: '7rem' }} />
        <span className="bubble__source">
          <Icon name="doc" size={14} />
          PDF
        </span>
      </div>
    </div>
  );
}

function Projects({ t }) {
  const p = t;
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead id="projects" icon="code" tone="lang" title={p.title} />
        <div className="grid grid--2">
          <Reveal as="article" className="card project">
            <BarsVisual bars={p.debug.bars} />
            <div className="project__body">
              <h3 className="card__title">{p.debug.title}</h3>
              <p className="card__text">{p.debug.text}</p>
              <Chips items={p.debug.chips} />
              <details className="details">
                <summary className="details__summary">
                  {p.details}
                  <Icon name="chevron" size={18} />
                </summary>
                <ol className="details__steps">
                  {p.debug.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
                <p className="details__takeaway">{p.debug.takeaway}</p>
              </details>
              {links.researchCode && (
                <a className="link-btn" href={links.researchCode} {...external}>
                  {p.debug.link}
                </a>
              )}
            </div>
          </Reveal>

          <Reveal as="article" className="card project" delay={90}>
            <BoardVisual rows={p.thesis.rows} />
            <div className="project__body">
              <h3 className="card__title">{p.thesis.title}</h3>
              <p className="card__text">{p.thesis.text}</p>
            </div>
          </Reveal>

          <Reveal as="article" className="card project">
            <PaperVisual paper={p.paper} />
            <div className="project__body">
              <h3 className="card__title">{p.paper.title}</h3>
              <p className="card__text">{p.paper.text}</p>
              {links.paper && (
                <a className="link-btn" href={links.paper} {...external}>
                  {p.paper.link}
                </a>
              )}
            </div>
          </Reveal>

          <Reveal as="article" className="card project" delay={90}>
            <ChatVisual />
            <div className="project__body">
              <h3 className="card__title">{p.rag.title}</h3>
              <p className="card__text">{p.rag.text}</p>
              <Chips items={p.rag.chips} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Learning({ t }) {
  return (
    <section id="learning" className="section" aria-labelledby="learning-title">
      <div className="wrap">
        <SectionHead id="learning" icon="rocket" tone="per" title={t.title} />
        <div className="grid grid--3">
          {t.items.map((item, i) => (
            <Reveal key={i} className="card learn" delay={i * 90}>
              <span className={`tile-icon tone--${TONES[i % 3]}`}>
                <Icon name={item.icon} size={28} />
              </span>
              <h3 className="card__title">{item.name}</h3>
              <p className="card__text">{item.text}</p>
              <Chips items={item.chips} tone="bright" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tools({ t }) {
  return (
    <section id="tools" className="section" aria-labelledby="tools-title">
      <div className="wrap">
        <SectionHead id="tools" icon="tools" tone="loc" title={t.title} />
        <Reveal className="card tools">
          {t.groups.map(([label, items]) => (
            <div key={label} className="tools__row">
              <p className="tools__label">{label}</p>
              <Chips items={items} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Made({ t }) {
  return (
    <section id="made" className="section" aria-labelledby="made-title">
      <div className="wrap">
        <SectionHead id="made" icon="layers" tone="lang" title={t.title} />
        <ol className="flow">
          {t.steps.map((step, i) => (
            <Reveal as="li" key={i} className="flow__step" delay={i * 90}>
              <span className="flow__num">{i + 1}</span>
              <h3 className="flow__name">{step.name}</h3>
              <p className="flow__text">{step.text}</p>
            </Reveal>
          ))}
        </ol>
        {links.pageSource && (
          <a className="link-btn flow__link" href={links.pageSource} {...external}>
            {t.link}
          </a>
        )}
      </div>
    </section>
  );
}

function Contact({ t, footer }) {
  const order = ['telegram', 'email', 'github', 'orcid'].filter((key) => links[key]);

  return (
    <footer id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal className="contact__card">
          <h2 id="contact-title" className="contact__title">
            {t.title}
          </h2>
          <p className="contact__text">{t.text}</p>
          <div className="actions actions--center">
            {order.map((key, i) => (
              <a
                key={key}
                className={`btn ${i === 0 ? 'btn--grad' : 'btn--ghost'}`}
                href={links[key]}
                {...(key === 'email' ? {} : external)}
              >
                {t.labels[key]}
              </a>
            ))}
          </div>
        </Reveal>
        <p className="footer-note">{footer}</p>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */

export default function Profile() {
  const [locale, setLocale] = useState(localeOrder[0]);
  const t = content[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div className="page" id="top">
      <Header t={t} locale={locale} onLocale={setLocale} />
      <main>
        <Hero t={t} locale={locale} />
        <Stats t={t} />
        <Interests t={t.interests} />
        <Education t={t.education} />
        <Projects t={t.projects} />
        <Learning t={t.learning} />
        <Tools t={t.tools} />
        <Made t={t.made} />
      </main>
      <Contact t={t.contact} footer={t.footer} />
    </div>
  );
}
