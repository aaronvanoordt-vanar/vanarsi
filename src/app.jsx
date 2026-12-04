/* global React */
const { useState, useEffect } = React;

function Logo({ variant = "nav" }) {
  return (
    <div className={`logo logo-${variant}`}>
      <img src="assets/vanar-logo-nav.png?v=2" alt="Vanar" className="logo-img" />
    </div>
  );
}

function LangToggle({ lang, setLang }) {
  return (
    <div className="lang-toggle">
      <button className={lang === 'es' ? 'active' : ''} onClick={() => setLang('es')}>ES</button>
      <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
    </div>
  );
}

function ArrowIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className="arrow">
      <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* Every "book a session" CTA goes to Calendly. */
function CalendlyButton({ children, className = "btn btn-primary", style }) {
  return (
    <a href={window.VANAR_CALENDLY} target="_blank" rel="noopener" className={className} style={style}>
      {children} <ArrowIcon />
    </a>
  );
}

function Nav({ t, lang, setLang }) {
  return (
    <nav className="nav">
      <div className="container nav-row">
        <Logo />
        <div className="nav-links">
          <a href="#pillars">{t.nav.services}</a>
          <a href="#how">{t.nav.what}</a>
          <a href="#model">{t.nav.model}</a>
          <a href="#product">{t.nav.product}</a>
          <a href="#proof">{t.nav.proof}</a>
          <a href="#contact">{t.nav.contact}</a>
        </div>
        <div className="nav-right">
          <LangToggle lang={lang} setLang={setLang} />
          <CalendlyButton style={{padding: '10px 18px', fontSize: '13.5px'}}>{t.nav.cta}</CalendlyButton>
        </div>
      </div>
    </nav>
  );
}

function Hero({ t, lang }) {
  return (
    <section className="hero">
      <div className="grid-bg"></div>
      <div className="hero-glow"></div>
      <CursorGlow />
      <div className="container">
        <div className="hero-two">
          <div className="hero-left">
            <h1 className="hero-title hero-title-v3">
              {t.hero.title_a} <span className="hero-hl">{t.hero.title_hl}</span>
            </h1>
            <p className="hero-sub">{t.hero.sub}</p>
            <div className="hero-actions">
              <CalendlyButton>{t.hero.cta_primary}</CalendlyButton>
              <a href="#pillars" className="btn btn-ghost">{t.hero.cta_secondary}</a>
            </div>
            <div className="partners">
              {[
                ['partner-claude.png', 'Claude', 'Official Partner'],
                ['partner-meta.png', 'Meta', 'Business Partner'],
                ['partner-linkedin.png', 'LinkedIn', 'Marketing Partner'],
              ].map(([img, n, k]) => (
                <span className="partner" key={n}>
                  <img src={`assets/${img}`} alt="" width="28" height="28" />
                  <span><b>{n}</b><small>{k}</small></span>
                </span>
              ))}
            </div>
          </div>
          <div className="hero-right">
            <Globe lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ title, sub }) {
  return (
    <div className="section-head">
      <div><h2>{title}</h2></div>
      <div>{sub && <p>{sub}</p>}</div>
    </div>
  );
}

function TwoTone({ a, b }) {
  return <>{a} <span className="serif">{b}</span></>;
}

function Manifesto({ t }) {
  const m = t.manifesto;
  return (
    <section className="manifesto" id="manifesto">
      <div className="container">
        <p className="manifesto-not reveal">{m.not}</p>
        <p className="manifesto-is reveal">{m.is}</p>
        <div className="manifesto-foot reveal">
          <p className="manifesto-then">{m.then}</p>
          <CalendlyButton>{m.cta}</CalendlyButton>
        </div>
      </div>
    </section>
  );
}

function PillarIcon({ idx }) {
  const icons = [
    // 01 Encontrar — signals rising
    <svg key="0" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="30" width="6" height="12"/>
      <rect x="16" y="24" width="6" height="18"/>
      <rect x="26" y="16" width="6" height="26"/>
      <rect x="36" y="8" width="6" height="34"/>
      <path d="M4 14 L16 10 L28 6 L40 2" strokeDasharray="2 3"/>
      <circle cx="40" cy="2" r="2" fill="currentColor" stroke="none"/>
    </svg>,
    // 02 Contactar — channels converging on a lead
    <svg key="1" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="12" height="9" rx="1"/>
      <path d="M4 7 L10 11 L16 7"/>
      <circle cx="10" cy="24" r="5"/>
      <rect x="4" y="33" width="12" height="9" rx="1"/>
      <path d="M16 10 L32 22 M15 24 H32 M16 38 L32 26"/>
      <circle cx="38" cy="24" r="6"/>
      <circle cx="38" cy="24" r="2" fill="currentColor" stroke="none"/>
    </svg>,
    // 03 Convertir — funnel
    <svg key="2" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8 H42 L30 24 V38 L18 42 V24 Z"/>
      <line x1="12" y1="14" x2="36" y2="14" opacity="0.4"/>
      <circle cx="24" cy="30" r="1.8" fill="currentColor" stroke="none"/>
    </svg>,
    // 04 Cerrar — signed contract
    <svg key="3" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="4" width="28" height="40" rx="1"/>
      <line x1="16" y1="12" x2="32" y2="12"/>
      <line x1="16" y1="18" x2="32" y2="18" opacity="0.5"/>
      <line x1="16" y1="24" x2="28" y2="24" opacity="0.5"/>
      <path d="M16 36 C 19 30, 21 40, 24 34 S 29 36, 32 33" strokeWidth="1.8"/>
    </svg>,
    // 05 Retener y expandir — renewal loop
    <svg key="4" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M38 18 A 15 15 0 1 0 39 28"/>
      <path d="M38 8 V18 H28"/>
      <path d="M18 26 L22 30 L30 21" strokeWidth="1.8"/>
    </svg>,
    // 06 Medir — dashboard
    <svg key="5" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="40" height="34" rx="2"/>
      <line x1="4" y1="14" x2="44" y2="14" opacity="0.4"/>
      <path d="M10 32 L18 26 L24 29 L36 19"/>
      <circle cx="36" cy="19" r="2" fill="currentColor" stroke="none"/>
    </svg>,
  ];
  return <span className="pillar-icon">{icons[idx] || icons[0]}</span>;
}

function Pillars({ t }) {
  return (
    <section className="section pillars-section" id="pillars">
      <div className="container">
        <SectionHead title={<TwoTone a={t.pillars.title_a} b={t.pillars.title_b} />} sub={t.pillars.sub} />
        <div className="pillars-grid">
          {t.pillars.items.map((p, i) => (
            <div className="pillar-card" key={i}>
              <div className="pillar-head">
                <span className="pillar-code">{p.code}</span>
              </div>
              <PillarIcon idx={i} />
              <h3 className="pillar-t">{p.t}</h3>
              <p className="pillar-d">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats({ t }) {
  const parseStat = (k) => {
    const s = String(k);
    const prefix = s.startsWith('~') ? '~' : '';
    const suffix = s.includes('%') ? '%' : '';
    const num = parseFloat(s.replace(/[^0-9.]/g, '')) || 0;
    return { prefix, suffix, num };
  };
  return (
    <section className="stats-section">
      <div className="container">
        <SectionHead title={t.stats.title} sub={t.stats.sub} />
        <div className="stats-grid">
          {t.stats.items.map((s, i) => {
            const { prefix, suffix, num } = parseStat(s.k);
            return (
              <div className="stat-cell" key={i}>
                <div className="stat-num">
                  <CountUp value={num} prefix={prefix} suffix={suffix} duration={1800} />
                </div>
                <div className="stat-label">{s.l}</div>
                <div className="stat-src">{s.src}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function How({ t }) {

  const icons = [
    // 01 Diseño — blueprint/compass
    <svg key="a" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="8" width="48" height="48" rx="2" opacity="0.3"/>
      <circle cx="32" cy="32" r="12"/>
      <line x1="32" y1="20" x2="32" y2="16"/>
      <line x1="32" y1="48" x2="32" y2="44"/>
      <line x1="20" y1="32" x2="16" y2="32"/>
      <line x1="48" y1="32" x2="44" y2="32"/>
      <circle cx="32" cy="32" r="2.5" fill="currentColor" stroke="none"/>
      <path d="M8 22 H14 M8 36 H14 M8 50 H14 M22 8 V14 M36 8 V14 M50 8 V14" opacity="0.4"/>
    </svg>,
    // 02 Implementación — gear + wrench
    <svg key="b" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="10"/>
      <circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/>
      <path d="M32 8 V16 M32 48 V56 M8 32 H16 M48 32 H56 M15 15 L21 21 M43 43 L49 49 M49 15 L43 21 M21 43 L15 49"/>
    </svg>,
    // 03 Operación — signal bars + pulse
    <svg key="c" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="42" width="8" height="14"/>
      <rect x="20" y="34" width="8" height="22"/>
      <rect x="32" y="24" width="8" height="32"/>
      <rect x="44" y="14" width="8" height="42"/>
      <path d="M4 20 Q 12 8, 24 14 T 44 6 L56 6" opacity="0.6" strokeDasharray="2 2"/>
      <circle cx="56" cy="6" r="2.5" fill="currentColor" stroke="none"/>
    </svg>,
  ];
  return (
    <section className="section how-v2" id="how" style={{background: 'var(--bg-elev)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
      <div className="container">
        <SectionHead title={<TwoTone a={t.how.title_a} b={t.how.title_b} />} sub={t.how.sub} />
        <div className="how-flow">
          <div className="how-rail" aria-hidden="true">
            <div className="how-rail-line"></div>
            <div className="how-rail-pulse"></div>
            {[0, 50, 100].map((p, i) => (
              <div key={i} className="how-rail-node" style={{left: `${p}%`}}></div>
            ))}
          </div>
          <div className="how-stages">
            {t.how.layers.map((l, i) => (
              <div className="how-stage" key={i}>
                <div className="how-stage-head">
                  <span className="how-stage-n">{l.n}</span>
                  <span className="how-stage-icon">{icons[i]}</span>
                </div>
                <div className="how-stage-t">{l.t}</div>
                <div className="how-stage-d">{l.d}</div>
                <div className="how-stage-tags">
                  {l.tags.map((tag, j) => <span className="how-tag" key={j}>{tag}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="cta-band">
          <p>{t.how.close_t}</p>
          <CalendlyButton>{t.how.close_cta}</CalendlyButton>
        </div>
      </div>
    </section>
  );
}

function Diff({ t }) {
  const d = t.diff;
  return (
    <section className="section vs-section">
      <div className="container">
        <h2 className="vs-title"><TwoTone a={d.title_a} b={d.title_b} /></h2>
        <div className="vs-grid" role="table">
          <div className="vs-row vs-head" role="row">
            <div role="columnheader"></div>
            <div role="columnheader" className="vs-h-them">{d.them}</div>
            <div role="columnheader" className="vs-h-us">{d.us}</div>
          </div>
          {d.rows.map((r, i) => (
            <div className="vs-row reveal" role="row" key={i}>
              <div className="vs-cat" role="cell">{r.a}</div>
              <div className="vs-them" role="cell">
                <span className="vs-ico vs-ico-x" aria-hidden="true">✕</span>
                <span>{r.b}</span>
              </div>
              <div className="vs-us" role="cell">
                <span className="vs-ico vs-ico-ok" aria-hidden="true">✓</span>
                <span>{r.c}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="vs-cta">
          <CalendlyButton>{d.cta}</CalendlyButton>
        </div>
      </div>
    </section>
  );
}

function Model({ t }) {
  const m = t.model;
  const stageNames = t.pillars.items.map((p) => p.t);
  const [on, setOn] = useState({ core: true, close: false, revops: true, inbound: false });
  const toggle = (k) => { if (k !== 'core') setOn((o) => ({ ...o, [k]: !o[k] })); };
  const active = m.modules.filter((mod) => on[mod.key]);
  const roles = active.flatMap((mod) => mod.roles);
  const stages = new Set(active.flatMap((mod) => mod.stages));
  const yours = stageNames.filter((_, i) => !stages.has(i));
  return (
    <section className="section model-section" id="model">
      <div className="container">
        <SectionHead title={<TwoTone a={m.title_a} b={m.title_b} />} sub={m.sub} />
        <div className="builder">
          <div className="builder-modules">
            {m.modules.map((mod) => {
              const isOn = !!on[mod.key];
              const fixed = mod.key === 'core';
              return (
                <button
                  type="button"
                  key={mod.key}
                  className={`builder-card${isOn ? ' on' : ''}${fixed ? ' fixed' : ''}`}
                  aria-pressed={isOn}
                  disabled={fixed}
                  onClick={() => toggle(mod.key)}
                >
                  <span className="builder-card-top">
                    <span className="builder-card-t">{mod.t}</span>
                    <span className="builder-switch">{fixed ? m.always : (isOn ? m.added : m.add)}</span>
                  </span>
                  <span className="builder-card-when">{mod.when}</span>
                  <span className="builder-card-d">{mod.d}</span>
                </button>
              );
            })}
          </div>
          <aside className="builder-summary" aria-live="polite">
            <h3>{m.summary_t}</h3>
            <div className="builder-block">
              <span className="builder-l">{m.summary_team}</span>
              <div className="builder-chips">{roles.map((r) => <span className="builder-chip" key={r}>{r}</span>)}</div>
            </div>
            <div className="builder-block">
              <span className="builder-l">{m.summary_stages}</span>
              <div className="builder-stages">
                {stageNames.map((s, i) => (
                  <span key={s} className={`builder-stage${stages.has(i) ? ' on' : ''}`}>{s}</span>
                ))}
              </div>
            </div>
            <div className="builder-block">
              <span className="builder-l">{m.summary_yours}</span>
              <p className="builder-yours">{yours.length ? yours.join(' · ') : m.summary_none}</p>
            </div>
            <CalendlyButton className="btn btn-primary builder-cta">{m.cta}</CalendlyButton>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Product({ t }) {
  const p = t.product;
  return (
    <section className="product-v3" id="product">
      <div className="container">
        <div className="pv3-head">
          <img src="assets/predictable-mark.svg" alt="" className="pv3-mark" width="44" height="44" />
          <span className="pv3-name">Predictable AI</span>
        </div>
        <h2 className="pv3-title"><TwoTone a={p.title_a} b={p.title_b} /></h2>
        <p className="pv3-lead">{p.lead}</p>
        <div className="pv3-pillars">
          {p.pillars.map((x, i) => (
            <div className="pv3-pillar" key={i}>
              <span className="pv3-step">{String(i + 1).padStart(2, '0')}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
              <ul>{x.pts.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="pv3-bottom">
          <div className="pv3-facts">
            {p.facts.map((f) => (
              <div className="pv3-fact" key={f.l}>
                <span className="pv3-fact-k">{f.k}</span>
                <span className="pv3-fact-l">{f.l}</span>
              </div>
            ))}
          </div>
          <div className="pv3-cta">
            <a href={window.PREDICTABLE_URL} target="_blank" rel="noopener" className="btn btn-primary btn-lg">
              {p.cta} <ArrowIcon />
            </a>
            <span className="pv3-cta-note">{p.cta_note}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Proof({ t }) {
  return (
    <section className="section" id="proof">
      <div className="container">
        <SectionHead title={<TwoTone a={t.proof.title_a} b={t.proof.title_b} />} sub={t.proof.sub} />
        <div className="proof-grid">
          {t.proof.items.map((p, i) => {
            const s = String(p.k);
            const prefix = s.startsWith('~') ? '~' : '';
            const suffix = /[%+×dx]/i.test(s) ? s.match(/[^0-9.]+$/)?.[0] || '' : '';
            const num = parseFloat(s.replace(/[^0-9.]/g, '')) || 0;
            return (
              <div className="proof-cell" key={i}>
                <div className="proof-num"><CountUp value={num} prefix={prefix} suffix={suffix} duration={1800}/></div>
                <div className="proof-label">{p.l}</div>
              </div>
            );
          })}
        </div>
        <div className="pullquote">
          "{t.proof.quote_a} <span className="hl">{t.proof.quote_b}</span>"
        </div>
        <div className="pullquote-by">— {t.proof.quote_by}</div>
      </div>
    </section>
  );
}

function Contact({ t }) {
  const c = t.contact;
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <h2 className="contact-h">
          {c.title_a} <span className="serif">{c.title_hl}</span>{c.title_b ? ` ${c.title_b}` : ''}
        </h2>
        <p className="contact-sub">{c.sub}</p>
        <div className="contact-actions">
          <CalendlyButton>{c.cta}</CalendlyButton>
          <a href={`mailto:${c.email}`} className="btn btn-ghost">{c.alt}: {c.email}</a>
        </div>
      </div>
    </section>
  );
}

function Footer({ t, lang }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid footer-grid-v3">
          <div>
            <Logo variant="footer" />
            <p className="footer-tag">{t.footer.strap}</p>
          </div>
          <div className="footer-col">
            <h5>{t.footer.cols.company}</h5>
            <ul>
              <li><a href="#pillars">{t.nav.services}</a></li>
              <li><a href="#how">{t.nav.what}</a></li>
              <li><a href="#model">{t.nav.model}</a></li>
              <li><a href="#proof">{t.nav.proof}</a></li>
              <li><a href={window.VANAR_CALENDLY} target="_blank" rel="noopener">{t.nav.cta}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>{t.footer.cols.product}</h5>
            <ul>
              <li><a href={window.PREDICTABLE_URL} target="_blank" rel="noopener">Predictable AI ↗</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>{t.footer.cols.legal}</h5>
            <ul>
              <li><a href="privacy.html">{lang === 'en' ? 'Privacy' : 'Privacidad'}</a></li>
              <li><a href="terms.html">{lang === 'en' ? 'Terms' : 'Términos'}</a></li>
              <li><a href="refund.html">{lang === 'en' ? 'Refund Policy' : 'Reembolso'}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Vanar</span>
          <span>Make revenue predictable.</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Logo, Nav, Hero, SectionHead, Manifesto, Pillars, Stats, How, Diff, Model, Product, Proof, Contact, Footer, ArrowIcon, CalendlyButton });
