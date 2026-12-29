/* ============================================================
   MOTORS ONLINE — testata, piè di pagina e SVG condivisi
   Una sola fonte per tutte le pagine della bozza.
   In produzione diventano componenti del progetto su Vercel.
   ============================================================ */

const BASE = document.documentElement.dataset.base || '';
const HERE = document.documentElement.dataset.page || '';
/* il pulsante in alto porta al modulo in fondo alla home */
const CTA = HERE === 'home' ? '#candidatura' : BASE + 'index.html#candidatura';

const DEFS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <pattern id="pz" width="88" height="128" patternUnits="userSpaceOnUse">
    <rect x="10" y="8"  width="28" height="52" rx="7" fill="#fff" opacity=".10"/>
    <rect x="50" y="14" width="28" height="52" rx="7" fill="#fff" opacity=".065"/>
    <rect x="10" y="70" width="28" height="52" rx="7" fill="#fff" opacity=".075"/>
    <rect x="50" y="76" width="28" height="52" rx="7" fill="#E01A2B" opacity=".16"/>
    <line x1="44" y1="0" x2="44" y2="128" stroke="#fff" stroke-opacity=".06" stroke-width="1"/>
    <line x1="0" y1="66" x2="88" y2="66" stroke="#fff" stroke-opacity=".045" stroke-width="1"/>
  </pattern>
  <pattern id="dt" width="26" height="26" patternUnits="userSpaceOnUse">
    <circle cx="1.4" cy="1.4" r="1.1" fill="currentColor" opacity=".16"/>
  </pattern>
  <symbol id="arrow" viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="play" viewBox="0 0 24 24"><path d="M6 3.5v17l15-8.5z"/></symbol>
  <symbol id="check" viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="star" viewBox="0 0 24 24"><path d="m12 2 3 6.6 7 .7-5.2 4.8 1.5 7-6.3-3.6L5.7 21l1.5-7L2 9.3l7-.7z"/></symbol>
</defs></svg>`;

const LOGO = `<img class="mark light" src="${BASE}img/logo-nav.png" alt="Motors Online" width="484" height="160"><img class="mark dark" src="${BASE}img/logo-nav-dark.png" alt="" aria-hidden="true" width="484" height="160">`;

const LINKS = [
  ['Home',               BASE + 'index.html',               'home'],
  ['Risultati',          BASE + 'pagine/risultati.html',    'risultati'],
  ['Chi siamo',          BASE + 'pagine/team.html',         'team'],
  ['Stampa ed eventi',   BASE + 'pagine/stampa-eventi.html','eventi'],
  ['Strumenti gratuiti', BASE + 'pagine/strumenti.html',    'strumenti'],
];

const CARRIERE = BASE + 'pagine/lavora-con-noi.html';

document.body.insertAdjacentHTML('afterbegin', `
${DEFS}
<header class="site-header">
  <div class="bar">
    <a class="logo" href="${BASE}index.html">${LOGO}</a>
    <nav class="nav">
      ${LINKS.map(([t, h, id]) => `<a href="${h}"${id === HERE ? ' style="color:var(--hd-fg)"' : ''}>${t}</a>`).join('')}
    </nav>
    <div class="header-cta">
      <a class="nav-job${HERE === 'carriere' ? ' here' : ''}" href="${CARRIERE}">Lavora con noi</a>
      <a class="btn btn-primary" href="${CTA}">Verifica la tua zona <svg><use href="#arrow"/></svg></a>
      <button class="burger" aria-label="Apri il menu"><i></i></button>
    </div>
  </div>
</header>
<div class="mobile-nav">
  <button class="close" aria-label="Chiudi">&times;</button>
  ${LINKS.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}
  <a href="${CARRIERE}">Lavora con noi</a>
  <a href="${CTA}" style="color:#FF3747">Verifica la tua zona →</a>
</div>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-about">
        <a class="logo" href="${BASE}index.html">${LOGO}</a>
        <p>Portiamo agli autosaloni italiani privati pronti a vendere la propria auto a prezzo
        da commerciante, già scremati su qualità e prezzo. Dal 2022, solo automotive.</p>
      </div>
      <div>
        <h5>Il servizio</h5>
        <ul>
          <li><a href="${BASE}index.html#casistiche">Come compri oggi</a></li>
          <li><a href="${BASE}index.html#metodo">Il meccanismo in 4 step</a></li>
          <li><a href="${BASE}pagine/risultati.html">Risultati e casi studio</a></li>
          <li><a href="${CTA}">Esclusiva di zona</a></li>
        </ul>
      </div>
      <div>
        <h5>Azienda</h5>
        <ul>
          <li><a href="${BASE}pagine/team.html">Chi siamo</a></li>
          <li><a href="${BASE}pagine/stampa-eventi.html">Stampa ed eventi</a></li>
          <li><a href="${CARRIERE}">Lavora con noi</a></li>
        </ul>
      </div>
      <div>
        <h5>Strumenti gratuiti</h5>
        <ul>
          <li><a href="${BASE}pagine/strumenti.html#margine">Calcolatore di margine</a></li>
          <li><a href="${BASE}pagine/strumenti.html#ritiro">Prezzo massimo di ritiro</a></li>
          <li><a href="${BASE}pagine/strumenti.html#giacenza">Costo della giacenza</a></li>
          <li><a href="${BASE}pagine/strumenti.html#canali">Quanto ti costano i canali</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© <span data-year></span> Motors Online — ragione sociale e P. IVA da confermare</span>
      <span>info@motorsonlinemarketing.it · +39 06 64673489</span>
      <span>Privacy · Cookie</span>
    </div>
  </div>
</footer>`);

/* ---- testo non selezionabile e non copiabile (richiesta Alessio 28/12) ---- */
document.addEventListener('copy',      e => e.preventDefault());
document.addEventListener('cut',       e => e.preventDefault());
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('contextmenu', e => {
  if (!e.target.closest('input, textarea, select')) e.preventDefault();
});
document.addEventListener('keydown', e => {
  const k = (e.key || '').toLowerCase();
  const mod = e.metaKey || e.ctrlKey;
  if (mod && ['a', 'c', 'x', 's', 'u', 'p'].includes(k)) {
    if (!e.target.closest('input, textarea, select')) e.preventDefault();
  }
});

/* ---- l'ancora #candidatura va centrata anche quando si arriva da un'altra pagina ---- */
addEventListener('load', () => {
  const h = location.hash;
  if (!h || h.length < 2) return;
  const el = document.querySelector(h);
  if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 120);
});

/* ---- salti lunghi (il pulsante in alto -> il modulo in fondo): niente 3 secondi di scorrimento ---- */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*="#"]');
  if (!a) return;
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || !url.hash || url.hash.length < 2) return;
  const el = document.querySelector(url.hash);
  if (!el) return;
  const d = Math.abs(el.getBoundingClientRect().top);
  if (d < 2600) return;                      // vicino: resta lo scorrimento morbido
  e.preventDefault();
  el.scrollIntoView({ behavior: 'auto', block: 'start' });
  history.replaceState(null, '', url.hash);
});
