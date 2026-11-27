'use client';

import { useEffect, useState } from 'react';
import { content, links, localeOrder } from '../content';

// Entity types from my NER work and the colour each one gets on the page.
const ENTITY = {
  PER: 'per',
  LOC: 'loc',
  LANG: 'lang',
  ROUTE_NUM: 'route',
  STREET_NAME: 'street',
};

const external = { target: '_blank', rel: 'noreferrer' };

function Entity({ type, index = 0, size = 'large', children }) {
  return (
    <mark className={`ent ent--${ENTITY[type]} ent--${size}`} style={{ '--i': index }}>
      {children}
      <span className="ent__label" aria-hidden="true">
        {type}
      </span>
    </mark>
  );
}

function Chip({ type }) {
  return <span className={`chip chip--${ENTITY[type]}`}>{type}</span>;
}

function LanguageSwitch({ locale, onChange, label }) {
  return (
    <div className="lang" role="group" aria-label={label}>
      {localeOrder.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className="lang__btn"
          aria-pressed={code === locale}
          onClick={() => onChange(code)}
        >
          {content[code].label}
        </button>
      ))}
    </div>
  );
}

function Hero({ t, locale }) {
  let entityIndex = 0;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title" key={locale}>
        {t.hero.map((segment, i) =>
          segment.e ? (
            <Entity key={i} type={segment.e} index={entityIndex++}>
              {segment.t}
            </Entity>
          ) : (
            <span key={i}>{segment.t}</span>
          ),
        )}
      </h1>

      <p className="hero__lede">{t.lede}</p>

      <div className="hero__actions">
        {links.github && (
          <a className="btn btn--solid" href={links.github} {...external}>
            {t.cta.github}
          </a>
        )}
        {links.paper && (
          <a className="btn btn--line" href={links.paper} {...external}>
            {t.cta.paper}
          </a>
        )}
        {links.telegram && (
          <a className="btn btn--line" href={links.telegram} {...external}>
            {t.cta.telegram}
          </a>
        )}
      </div>

      <p className="hero__status">{t.status}</p>

      <div className="legend">
        <p className="legend__caption">{t.legend.caption}</p>
        <ul className="legend__list">
          {['PER', 'LOC', 'LANG'].map((type) => (
            <li key={type} className="legend__item">
              <Chip type={type} />
              <span>{t.legend[type]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Debug({ t }) {
  return (
    <section className="section" aria-labelledby="debug-title">
      <h2 id="debug-title" className="section__title">
        {t.title}
      </h2>
      <p className="text">{t.intro}</p>

      <div className="bars">
        {t.bars.map((bar) => (
          <div key={bar.tag} className={`bar bar--${ENTITY[bar.tag]}`}>
            <div className="bar__head">
              <Chip type={bar.tag} />
              <span className="bar__name">{bar.label}</span>
              <span className="bar__value">{bar.text}</span>
            </div>
            <div className="bar__track" aria-hidden="true">
              <div className="bar__fill" style={{ width: `${bar.value * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <ol className="steps">
        {t.steps.map((step, i) => (
          <li key={i} className="steps__item">
            <span>
              {step.text}
              {step.link && links.researchCode && (
                <>
                  {' '}
                  <a href={links.researchCode} {...external}>
                    {step.link}
                  </a>
                </>
              )}
            </span>
          </li>
        ))}
      </ol>

      <p className="text text--strong">{t.takeaway}</p>
    </section>
  );
}

function Thesis({ t }) {
  return (
    <section className="section" aria-labelledby="thesis-title">
      <h2 id="thesis-title" className="section__title">
        {t.title}
      </h2>
      <p className="text">{t.intro}</p>

      <table className="table">
        <thead>
          <tr>
            <th scope="col">{t.head[0]}</th>
            <th scope="col">{t.head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {t.rows.map(([approach, result]) => (
            <tr key={approach}>
              <td className="table__approach">{approach}</td>
              <td className="table__result">{result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Paper({ t }) {
  return (
    <section className="section" aria-labelledby="paper-title">
      <h2 id="paper-title" className="section__title">
        {t.title}
      </h2>

      <h3 className="paper__work">
        {links.paper ? (
          <a href={links.paper} {...external}>
            {t.work}
          </a>
        ) : (
          t.work
        )}
      </h3>

      <p className="paper__authors">
        {t.authors.map((author, i) => (
          <span key={author}>
            {i === 0 ? (
              <Entity type="PER" size="small">
                {author}
              </Entity>
            ) : (
              author
            )}
            {i < t.authors.length - 1 ? ', ' : ''}
          </span>
        ))}
      </p>
      <p className="paper__venue">{t.venue}</p>
      {links.paper && (
        <a className="paper__doi" href={links.paper} {...external}>
          {t.doi}
        </a>
      )}

      <p className="text paper__note">{t.note}</p>
    </section>
  );
}

function Built({ t }) {
  return (
    <section className="section" aria-labelledby="built-title">
      <h2 id="built-title" className="section__title">
        {t.title}
      </h2>
      {t.items.map((item) => (
        <div key={item.name} className="project">
          <h3 className="project__name">{item.name}</h3>
          <p className="text">{item.text}</p>
        </div>
      ))}
    </section>
  );
}

function Tools({ t }) {
  return (
    <section className="section" aria-labelledby="tools-title">
      <h2 id="tools-title" className="section__title">
        {t.title}
      </h2>
      <dl className="tools">
        {t.rows.map(([term, desc]) => (
          <div key={term} className="tools__row">
            <dt className="tools__term">{term}</dt>
            <dd className="tools__desc">{desc}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Learn({ t }) {
  return (
    <section className="section" aria-labelledby="learn-title">
      <h2 id="learn-title" className="section__title">
        {t.title}
      </h2>
      <p className="text">{t.text}</p>
    </section>
  );
}

function Made({ t }) {
  return (
    <section className="section" aria-labelledby="made-title">
      <h2 id="made-title" className="section__title">
        {t.title}
      </h2>
      <p className="text">
        {t.text}
        {links.pageSource && (
          <>
            {' '}
            <a href={links.pageSource} {...external}>
              {t.link}
            </a>
            .
          </>
        )}
      </p>
    </section>
  );
}

function Contacts({ t }) {
  const items = ['github', 'orcid', 'telegram', 'email'].filter((key) => links[key]);

  return (
    <footer className="section contacts" aria-labelledby="contacts-title">
      <h2 id="contacts-title" className="section__title">
        {t.title}
      </h2>
      <ul className="contacts__list">
        {items.map((key) => (
          <li key={key}>
            <a href={links[key]} {...(key === 'email' ? {} : external)}>
              {t.labels[key]}
            </a>
          </li>
        ))}
      </ul>
      <p className="contacts__where">{t.where}</p>
    </footer>
  );
}

export default function Profile() {
  const [locale, setLocale] = useState(localeOrder[0]);
  const t = content[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div className="page">
      <header className="top">
        <a className="top__name" href="#hero-title">
          Ayana Ussenbayeva
        </a>
        <LanguageSwitch locale={locale} onChange={setLocale} label={t.ui.language} />
      </header>

      <main>
        <Hero t={t} locale={locale} />
        <Debug t={t.debug} />
        <Thesis t={t.thesis} />
        <Paper t={t.paper} />
        <Built t={t.built} />
        <Tools t={t.tools} />
        <Learn t={t.learn} />
        <Made t={t.made} />
      </main>

      <Contacts t={t.contacts} />
    </div>
  );
}
