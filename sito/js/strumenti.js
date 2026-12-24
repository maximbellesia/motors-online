/* ============================================================
   MOTORS ONLINE — i quattro calcolatori della pagina Strumenti
   ============================================================ */

const eur = n => String(Math.round(isFinite(n) ? n : 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.').replace('-', '−') + ' €';
const num = id => parseFloat(document.getElementById(id).value) || 0;
const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
const K_IVA = 22 / 122;   // IVA a margine sulla plusvalenza

/* ---------------- 1. margine reale ---------------- */

function calcMargine() {
  if (!document.getElementById('m-acq')) return;

  const acq   = num('m-acq');
  const prov  = num('m-prov');
  const trasp = num('m-trasp');
  const ric   = num('m-ric');
  const vend  = num('m-vend');
  const gg    = num('m-gg');
  const tasso = num('m-tasso') / 100;
  const ivaOn = document.getElementById('m-iva').checked;

  const costo = acq + prov + trasp + ric;
  const lordo = vend - costo;
  const iva   = ivaOn ? Math.max(0, (vend - acq) * K_IVA) : 0;
  const cap   = costo * tasso * (gg / 365);
  const netto = lordo - iva - cap;
  const perc  = vend > 0 ? (netto / vend) * 100 : 0;

  set('o-costo', eur(costo));
  set('o-lordo', eur(lordo));
  set('o-iva', '− ' + eur(iva));
  set('o-cap', '− ' + eur(cap));
  set('o-gg', gg ? `(${gg} gg)` : '');
  set('o-netto', eur(netto));
  set('o-perc', perc.toFixed(1).replace('.', ',') + ' %');

  const nettoEl = document.querySelector('#o-netto');
  const row = nettoEl.closest('.outrow');
  row.classList.toggle('good', netto >= 0);
  row.classList.toggle('bad', netto < 0);

  // confronto con lo stesso affare comprato dal privato in sede
  const delta = prov + trasp;
  const box = document.getElementById('o-conf');
  if (delta > 0) {
    const costo2 = acq + ric;
    const cap2 = costo2 * tasso * (gg / 365);
    const netto2 = (vend - costo2) - iva - cap2;
    set('o-delta', eur(netto2 - netto));
    box.style.display = '';
  } else {
    box.style.display = 'none';
  }
}

/* la scelta del canale precompila la provvigione */
const selCanale = document.getElementById('m-canale');
if (selCanale) {
  selCanale.addEventListener('change', () => {
    const v = parseFloat(selCanale.value);
    const campoProv = document.getElementById('m-prov');
    const campoTrasp = document.getElementById('m-trasp');
    if (v >= 0) campoProv.value = v;
    // su asta e noleggio il trasporto c'è quasi sempre; dal privato no
    if (v > 0) { if (!parseFloat(campoTrasp.value)) campoTrasp.value = 350; }
    else if (v === 0) { campoTrasp.value = 0; }
    calcMargine();
  });
}

/* ---------------- 2. prezzo massimo di ritiro ---------------- */

function calcRitiro() {
  if (!document.getElementById('r-vend')) return;

  const R     = num('r-vend');
  const M     = num('r-marg');
  const ric   = num('r-ric');
  const fix   = num('r-fix');
  const gg    = num('r-gg');
  const tasso = num('r-tasso') / 100;
  const k     = document.getElementById('r-iva').checked ? K_IVA : 0;
  const c     = tasso * (gg / 365);

  //  M = R(1−k) − P(1−k+c) − ric(1+c) − fix   →   P = [...] / (1−k+c)
  const P = (R * (1 - k) - ric * (1 + c) - fix - M) / (1 - k + c);

  const capitale = Math.max(0, P) + ric;
  const iva = k ? Math.max(0, (R - P) * k) : 0;
  const costogg = capitale * c;
  const perc = R > 0 ? (M / R) * 100 : 0;

  set('r-out', P > 0 ? eur(P) : 'non ci stai');
  set('r-cap', eur(capitale));
  set('r-ivaout', eur(iva));
  set('r-costogg', eur(costogg));
  set('r-perc', perc.toFixed(1).replace('.', ',') + ' %');

  const msg = document.getElementById('r-msg');
  if (P <= 0) {
    msg.innerHTML = `Con questo prezzo di rivendita e questo margine obiettivo, l'auto
      <b style="color:var(--red-2)">non è comprabile a nessun prezzo</b>: i costi fissi e il
      ricondizionamento si mangiano tutto. Rivedi il margine obiettivo o i costi.`;
  } else {
    const prov = 578 * 1.22, trasp = 350;
    const Pasta = P - prov - trasp;
    msg.innerHTML = `Se la stessa auto la comprassi in asta, fra provvigione (${eur(prov)})
      e trasporto (${eur(trasp)}) potresti offrire al massimo <b style="color:#fff">${eur(Pasta)}</b>
      per fare lo stesso margine: <b class="accent">${eur(prov + trasp)} di spazio di trattativa in meno</b>.`;
  }
}

/* ---------------- 3. costo della giacenza ---------------- */

function calcGiacenza() {
  if (!document.getElementById('g-n')) return;

  const n     = num('g-n');
  const val   = num('g-val');
  const gg    = Math.max(1, num('g-gg'));
  const tasso = num('g-tasso') / 100;
  const fix   = num('g-fix');

  const capitale = n * val;
  const rotazione = 365 / gg;
  const vendute = n * rotazione;
  const costoCapitale = capitale * tasso;
  const costoPiazzale = n * fix * 12;
  const totale = costoCapitale + costoPiazzale;
  const perAuto = vendute > 0 ? totale / vendute : 0;

  set('g-cap', eur(capitale));
  set('g-rot', rotazione.toFixed(1).replace('.', ',') + '×/anno');
  set('g-vend', String(Math.round(vendute)));
  set('g-costo', eur(totale));
  set('g-perauto', eur(perAuto));

  // scenario: −15 giorni di giacenza
  const gg2 = Math.max(1, gg - 15);
  const vendute2 = n * (365 / gg2);
  const perAuto2 = vendute2 > 0 ? totale / vendute2 : 0;
  document.getElementById('g-msg').innerHTML =
    `Portando la giacenza media da <b style="color:#fff">${gg} a ${gg2} giorni</b> il parco gira
     <b style="color:#fff">${(365 / gg2).toFixed(1).replace('.', ',')}×</b> invece di
     ${rotazione.toFixed(1).replace('.', ',')}×: con le stesse auto a piazzale vendi circa
     <b class="accent">${Math.round(vendute2 - vendute)} auto in più all'anno</b> e il costo di giacenza
     per auto scende da ${eur(perAuto)} a ${eur(perAuto2)}.`;
}

/* ---------------- 4. canali B2B o privato in sede ---------------- */

function calcCanali() {
  if (!document.getElementById('c-auto')) return;

  const tot    = num('c-auto');
  const quota  = Math.min(100, Math.max(0, num('c-quota'))) / 100;
  const prov   = num('c-prov');
  const trasp  = num('c-trasp');
  const ore    = num('c-ore');
  const oracos = num('c-oracosto');
  const scarto = num('c-scarto');
  const vedute = Math.max(1, num('c-tasso'));
  const marg   = num('c-marg');

  const n        = tot * quota;
  const lavoro   = ore * oracos;
  const perAuto  = prov + trasp + lavoro - scarto;   // scarto positivo = dal privato la paghi di più
  const anno     = n * perAuto;
  const equiv    = marg > 0 ? anno / marg : 0;
  const breakeven = perAuto / vedute;

  set('c-n', Math.round(n) + ' auto');
  set('c-nn', tot > 0 ? `(${Math.round(quota * 100)}% di ${Math.round(tot)})` : '');
  set('c-perauto', eur(perAuto));
  set('c-anno', eur(anno));
  set('c-equiv', equiv >= 1
      ? equiv.toFixed(1).replace('.', ',') + ' auto vendute'
      : 'meno di un\u2019auto');
  set('c-break', eur(Math.max(0, breakeven)));

  const rigaAnno = document.getElementById('c-anno').closest('.outrow');
  rigaAnno.classList.toggle('bad', perAuto > 0);
  rigaAnno.classList.toggle('good', perAuto <= 0);

  const msg = document.getElementById('c-msg');
  if (perAuto <= 0) {
    msg.innerHTML = `Con questi numeri il canale non ti costa nulla in più del privato: lo scarto
      sul prezzo d'acquisto ripaga già provvigione, trasporto e ore di lavoro. È il caso raro,
      e vale la pena verificarlo sulle ultime dieci auto comprate davvero.`;
  } else {
    msg.innerHTML = `Ogni auto che compri dal canale ti costa <b style="color:#fff">${eur(perAuto)}</b>
      in più di una comprata in sede: ${eur(prov)} di provvigione, ${eur(trasp)} di trasporto e
      ${eur(lavoro)} di ore tue o dei tuoi. Se per comprarne una ne valuti
      <b style="color:#fff">${Math.round(vedute)}</b>, puoi spendere fino a
      <b class="accent">${eur(breakeven)} per ogni privato che entra in sede</b>
      e restare esattamente in pari: tutto quello che spendi sotto quella cifra è margine che torna.`;
  }
}

/* la scelta del canale precompila la provvigione media */
const selCanale4 = document.getElementById('c-canale');
if (selCanale4) {
  selCanale4.addEventListener('change', () => {
    const v = parseFloat(selCanale4.value);
    if (v >= 0) document.getElementById('c-prov').value = v;
    calcCanali();
  });
}

/* ---------------- aggiornamento ---------------- */

const ricalcola = () => { calcMargine(); calcRitiro(); calcGiacenza(); calcCanali(); };
document.querySelectorAll('.tool input, .tool select').forEach(el => {
  el.addEventListener('input', ricalcola);
  el.addEventListener('change', ricalcola);
});
ricalcola();

/* ---------------- form lead magnet (simulato) ---------------- */

const lm = document.getElementById('lm-form');
if (lm) {
  lm.addEventListener('submit', e => {
    e.preventDefault();
    const nome = document.getElementById('lm-nome').value;
    lm.closest('.card').innerHTML = `
      <div style="text-align:center;padding:28px 0">
        <div style="width:64px;height:64px;margin:0 auto 20px;border-radius:50%;
             background:var(--red-dim);border:1px solid var(--red-line);
             display:flex;align-items:center;justify-content:center">
          <svg style="width:26px;height:26px;stroke:var(--red-2);fill:none;stroke-width:2.4"><use href="#check"/></svg>
        </div>
        <h2 class="h-sm">Fatto, ${nome.split(' ')[0]}.</h2>
        <p class="dim" style="margin:14px auto 0;max-width:40ch;font-size:15px">
          Il foglio di calcolo è in arrivo via email. Se non lo vedi entro qualche minuto,
          controlla anche la posta indesiderata.</p>
        <p class="tool-note" style="margin-top:22px">
          ▸ Bozza: nessuna email è stata inviata. In produzione parte l'automazione
          CRM + Aweber descritta nel brief.</p>
      </div>`;
  });
}
