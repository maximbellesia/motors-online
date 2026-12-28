/* ============================================================
   MOTORS ONLINE — comportamenti comuni del sito
   ============================================================ */

/* ---- header che si "attacca" allo scroll ---- */
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('stuck', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---- menu mobile ---- */
const burger = document.querySelector('.burger');
const mnav = document.querySelector('.mobile-nav');
if (burger && mnav) {
  burger.addEventListener('click', () => {
    mnav.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  mnav.addEventListener('click', e => {
    if (e.target.closest('a') || e.target.closest('.close')) {
      mnav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ---- ingresso degli elementi allo scroll ---- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      const d = en.target.dataset.delay || 0;
      setTimeout(() => en.target.classList.add('in'), d);
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---- marquee: duplica la lista per lo scorrimento infinito ---- */
document.querySelectorAll('.marquee-track').forEach(track => {
  track.innerHTML += track.innerHTML;
});

/* ---- contatori ---- */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  let started = false;
  const obs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting || started) return;
      started = true;
      const dur = 1500, t0 = performance.now();
      const tick = now => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(target * eased).toLocaleString('it-IT') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  obs.observe(el);
});

/* ---- anno nel footer ---- */
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());


/* --- video istituzionale: click per avviare, click per fermare --- */
(function(){
  var frame = document.querySelector('.video-frame[data-video]');
  if (!frame) return;
  var film = frame.querySelector('.film');
  if (!film) return;
  function avvia(){
    film.preload = 'auto';
    frame.setAttribute('data-playing','');
    var p = film.play();
    if (p && p.catch) p.catch(function(){ frame.removeAttribute('data-playing'); });
  }
  function ferma(){ film.pause(); frame.removeAttribute('data-playing'); }
  frame.addEventListener('click', function(){
    if (film.paused) avvia(); else ferma();
  });
  frame.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); film.paused ? avvia() : ferma(); }
  });
  film.addEventListener('ended', ferma);
  frame.setAttribute('tabindex','0');
  frame.setAttribute('role','button');
})();


/* ===================== MODULO DI CANDIDATURA (demo) ===================== */
(function(){
  const f = document.getElementById('applyform');
  if(!f) return;
  const note = document.getElementById('formnote');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const campi = [...f.querySelectorAll('[required]')];
    let primoKo = null;
    campi.forEach(c => {
      const vuoto = c.type === 'checkbox' ? !c.checked : !c.value.trim();
      const mailKo = c.type === 'email' && c.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(c.value.trim());
      const ko = vuoto || mailKo;
      c.classList.toggle('invalid', ko);
      if (ko && !primoKo) primoKo = c;
    });
    if (primoKo){
      note.className = 'formnote ko';
      note.textContent = 'Manca ancora qualcosa: controlla i campi segnati in rosso.';
      primoKo.focus();
      return;
    }
    note.className = 'formnote ok';
    note.textContent = 'Richiesta registrata. In produzione finisce nel gestionale e il reparto setting richiama entro 24 ore lavorative. In questa anteprima non parte nulla.';
    f.querySelector('button[type=submit]').disabled = true;
  });
  f.addEventListener('input', e => e.target.classList.remove('invalid'));
})();


/* ===================== INTERVISTE: 3 righe che scorrono ===================== */
(function(){
  const righe = document.querySelectorAll('.imarq-track[data-row]');
  if (!righe.length || typeof INTERVISTE === 'undefined') return;
  const base = document.documentElement.dataset.base || '';

  const card = ([titolo, chi, thumb, vid]) => {
    const nome = chi.replace(/<[^>]+>/g,'').split('\u2014')[0].trim();
    const shot = thumb
      ? `<img src="${base}img/interviste/${thumb}.jpg" alt="Intervista: ${chi.replace(/<[^>]+>/g,'')}" loading="lazy" width="760" height="428">`
      : `<span class="noshot"><img src="${base}img/logo-hero.png" alt="" aria-hidden="true"><em>${nome}</em></span>`;
    const tag = vid ? 'a' : 'article';
    const attr = vid ? ` href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener"` : '';
    return `<${tag} class="icard"${attr}>
      <div class="shot${thumb ? '' : ' is-noshot'}">${shot}${vid ? '<span class="pb"><svg><use href="#play"/></svg></span>' : ''}<span class="pill">${vid ? 'Video' : 'In arrivo'}</span></div>
      <div class="body"><p class="claim">${titolo}</p><div class="who">${chi}</div></div>
    </${tag}>`;
  };

  /* le 24 interviste, distribuite su 3 righe */
  const gruppi = [[], [], []];
  INTERVISTE.forEach((it, i) => gruppi[i % 3].push(it));

  righe.forEach((track, i) => {
    const html = gruppi[i].map(card).join('');
    track.innerHTML = html + html;          /* duplicata per lo scorrimento infinito */
  });
})();


/* ===================== RECENSIONI: un solo nastro, con l'etichetta di chi scrive ===================== */
(function(){
  const nastri = document.querySelectorAll('.rmarq-track[data-rev]');
  if (!nastri.length || typeof REC_DEALER === 'undefined') return;
  const stelle = '<div class="tp-stars">' + '<i><svg><use href="#star"/></svg></i>'.repeat(5) + '</div>';

  const card = ([testo, nome, data, tipo]) => `<div class="rcard">
    <div class="rtop">${stelle}<span class="rtag ${tipo === 'dealer' ? 'is-dealer' : ''}">${tipo === 'dealer' ? 'Autosalone della rete' : "Ha venduto la sua auto"}</span></div>
    <p>«${testo}»</p>
    <div class="tp-who"><b>${nome}</b>${data}</div>
  </div>`;

  /* dealer e privati alternati, così l'etichetta si vede subito */
  const d = REC_DEALER.map(r => [...r, 'dealer']);
  const v = REC_PRIVATI.map(r => [...r, 'privato']);
  const tutte = [];
  const n = Math.max(d.length, v.length);
  for (let i = 0; i < n; i++){ if (d[i]) tutte.push(d[i]); if (v[i]) tutte.push(v[i]); }

  nastri.forEach(track => {
    const ord = track.dataset.rev === 'tutte-rev' ? [...tutte].reverse() : tutte;
    let html = ord.map(card).join('');
    while (html.length < 3400) html += html;   /* la riga deve coprire lo schermo */
    track.innerHTML = html + html;
  });
})();
