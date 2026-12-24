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

/* ---- casistiche di acquisto: schede ---- */
const chTabs = document.querySelectorAll('.ch-tab');
const chPanel = document.querySelector('.ch-panel');

const CANALI = {
  aste: {
    titolo: 'Aste online B2B (Auto1 e simili)',
    come: "L'auto è già stata comprata da un intermediario con una perizia di terzi, poi rimessa all'asta fra professionisti. Nel 2024 il 64% dei dealer italiani ha usato almeno un'asta per comprare.",
    bad: [
      "L'auto è già passata da un intermediario che si è preso una parte del tuo margine: compri a prezzo da ingrosso.",
      'Fai offerta contro altri dealer, quindi il prezzo sale.',
      'A ogni acquisto si sommano la provvigione (fino a 578 € + IVA) e il trasporto.',
      'Compri al buio: ti affidi a una perizia di terzi, e sul post vendita spesso arriva un voucher, non un rimborso.'
    ],
    good: [
      'Compri alla fonte, dal privato: non c\'è nessuno fra te e il margine.',
      'Nessuna offerta contro altri dealer: il privato parla con te e basta.',
      'Zero provvigione d\'asta, zero trasporto: l\'auto è già nella tua zona.',
      'La perizia la fai tu, con l\'auto in sede, prima di decidere il prezzo.'
    ]
  },
  noleggio: {
    titolo: 'Fine noleggio e leasing',
    come: 'Arval, BCA, Clickar, Leasys, Autorola: le società di noleggio e leasing rimettono in vendita le auto a fine contratto, quasi sempre con asta online sulle loro piattaforme.',
    bad: [
      'Sono quasi sempre le stesse vetture: allestimenti base, fresche di anno e chilometri.',
      'Le vedono tutti i dealer sulla stessa piattaforma e il prezzo si alza per la concorrenza.',
      'Su alcuni canali passa molto tempo prima che l\'auto arrivi in sede.',
      'Si compra a offerte: nessuna trattativa vera sul prezzo.'
    ],
    good: [
      'Auto varie e ben allestite, non sempre le stesse tre.',
      'Nessuno fa offerta sopra la tua: la trattativa è solo fra te e il privato.',
      'L\'auto è già in zona: entra in sede in giornata, non fra settimane.',
      'Tratti il prezzo guardando l\'auto, non una scheda.'
    ]
  },
  dealer: {
    titolo: 'Concessionari e altri dealer',
    come: "Si comprano permute e stock in eccesso di altri concessionari, spesso a pacchetti. Il 53% dei dealer compra auto singole offline e il 45% compra pacchetti.",
    bad: [
      'Ti vincolano al pacchetto: l\'auto che vuoi insieme a quella che non vuoi.',
      'Conflitto d\'interesse: lui del mestiere ne sa quanto te, e non farà mai un affare a tuo favore.',
      'Spesso entri in concessionaria in punta di piedi, come se dessi fastidio.',
      'Tempo e viaggi per andare a vedere le vetture sul posto.'
    ],
    good: [
      'Nessun vincolo: il privato vende una sola auto e decidi tu se comprarla.',
      'Nessun conflitto d\'interesse: dall\'altra parte non c\'è un commerciante.',
      'È il privato che viene da te, in sede, non il contrario.',
      'Zero trasferte: il piazzale non lo lasci mai.'
    ]
  },
  import: {
    titolo: 'Importazione dall\'estero',
    come: 'Si compra in Germania, Spagna o Francia e si immatricola in Italia. Spesso auto di qualità più alta, ed è il motivo per cui molti la scelgono.',
    bad: [
      'Immatricolazione, Agenzia delle Entrate, pratiche: capitale bloccato a lungo e rotazione bassa.',
      'Trasporti che superano spesso i 1.000 € ad auto.',
      'Sulle utilitarie — il segmento più richiesto oggi — i costi di trasporto e immatricolazione rendono il conto difficile.',
      'Fra l\'acquisto e la rivendita passa più tempo di quanto il piazzale possa permettersi.'
    ],
    good: [
      'L\'auto è già immatricolata in Italia e già nella tua zona.',
      'Zero trasporto e zero pratiche di importazione.',
      'Le utilitarie arrivano, perché arrivano dal privato della porta accanto.',
      'Rotazione più veloce: l\'auto entra in sede ed è subito vendibile.'
    ]
  },
  privati: {
    titolo: 'Privati da annunci',
    come: 'Si chiamano i privati che pubblicano su Autoscout24 e Subito, oppure si ritirano auto dai compro-auto. È il canale più gettonato, e si vede.',
    bad: [
      'Molti perditempo, auto che non ti interessano e auto fuori prezzo.',
      'Ore al telefono prima di un affare vero.',
      'Chi è partito da poco, senza costi aziendali, può pagare l\'auto più di te.',
      'Sei tu a chiamare: parti sotto, nella trattativa.'
    ],
    good: [
      'Scrematura a monte su qualità e prezzo: ti arriva solo quello che compreresti.',
      'Privati che non hanno ancora pubblicato l\'annuncio: nessuna concorrenza.',
      'Non chiami tu: è il privato che contatta noi e arriva in sede da te.',
      'Il posizionamento si inverte, e con lui il prezzo.'
    ]
  }
};

function renderCanale(key) {
  const c = CANALI[key];
  if (!c || !chPanel) return;
  chPanel.innerHTML = `
    <h3 class="h-sm">${c.titolo}</h3>
    <p class="how">${c.come}</p>
    <div class="ch-split">
      <div class="ch-col bad">
        <h4>Dove perdi margine oggi</h4>
        <ul>${c.bad.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="ch-col good">
        <h4>Cosa cambia con Motors Online</h4>
        <ul>${c.good.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
    </div>`;
}

chTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    chTabs.forEach(t => t.classList.remove('on'));
    tab.classList.add('on');
    renderCanale(tab.dataset.ch);
  });
});
if (chTabs.length) renderCanale(document.querySelector('.ch-tab.on').dataset.ch);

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
