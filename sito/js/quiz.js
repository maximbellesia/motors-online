/* ============================================================
   MOTORS ONLINE — quiz di candidatura
   In produzione: a fine quiz il lead va nel CRM (pipeline nuove
   candidature) e in Aweber, con il punteggio come tag.
   Qui tutto è simulato: nessun dato esce dal browser.
   ============================================================ */

const steps = [...document.querySelectorAll('.quiz-step[data-step]')];
const prog = document.getElementById('prog');
const btnNext = document.getElementById('btn-next');
const btnBack = document.getElementById('btn-back');
const controls = document.getElementById('quiz-controls');
const done = document.getElementById('done');
const risposte = {};
let i = 0;

/* --- selezione delle opzioni --- */
document.querySelectorAll('.opts').forEach(group => {
  const campo = group.dataset.field;
  const multi = group.dataset.multi === '1';
  group.querySelectorAll('.opt').forEach(btn => {
    btn.addEventListener('click', () => {
      if (multi) {
        btn.classList.toggle('sel');
        risposte[campo] = [...group.querySelectorAll('.opt.sel')].map(b => b.textContent.trim().slice(1).trim());
      } else {
        group.querySelectorAll('.opt').forEach(b => b.classList.remove('sel'));
        btn.classList.add('sel');
        risposte[campo] = btn.textContent.trim().slice(1).trim();
        setTimeout(avanti, 220);   // a scelta singola si va avanti da soli
      }
      aggiornaBottone();
    });
  });
});

/* --- validazione del passo corrente --- */
function passoValido() {
  const step = steps[i];
  const group = step.querySelector('.opts');
  if (group) {
    return group.dataset.multi === '1'
      ? (risposte[group.dataset.field] || []).length > 0
      : !!risposte[group.dataset.field];
  }
  const obbligatori = [...step.querySelectorAll('input[required], select[required]')];
  if (obbligatori.length) {
    return obbligatori.every(el => el.type === 'checkbox' ? el.checked : el.value.trim() !== '');
  }
  if (step.dataset.step === '2') {
    return document.getElementById('q-regione').value !== '' &&
           document.getElementById('q-citta').value.trim() !== '';
  }
  return true;
}

function aggiornaBottone() {
  btnNext.style.opacity = passoValido() ? '1' : '.45';
  btnNext.style.pointerEvents = 'auto';
}

document.querySelectorAll('.quiz input, .quiz select').forEach(el => {
  el.addEventListener('input', aggiornaBottone);
  el.addEventListener('change', aggiornaBottone);
});

/* --- navigazione --- */
function mostra(n) {
  steps.forEach((s, k) => s.classList.toggle('on', k === n));
  prog.style.width = ((n) / steps.length * 100) + '%';
  btnBack.style.visibility = n === 0 ? 'hidden' : 'visible';
  btnNext.innerHTML = n === steps.length - 1
    ? 'Invia la candidatura <svg><use href="#arrow"/></svg>'
    : 'Avanti <svg><use href="#arrow"/></svg>';
  aggiornaBottone();
  window.scrollTo({ top: document.querySelector('.quiz').offsetTop - 110, behavior: 'smooth' });
}

function avanti() {
  if (!passoValido()) {
    steps[i].animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }],
      { duration: 280 });
    return;
  }
  if (i === steps.length - 1) return invia();
  i++; mostra(i);
}

btnNext.addEventListener('click', avanti);
btnBack.addEventListener('click', () => { if (i > 0) { i--; mostra(i); } });

/* --- punteggio di qualifica (criteri interni) --- */
function punteggio() {
  let p = 0;
  const b = risposte.budget || '';
  if (b.includes('Oltre')) p += 40;
  else if (b.includes('60.000 a 80.000')) p += 28;
  else if (b.includes('30.000 a 60.000')) p += 12;

  const v = risposte.volume || '';
  if (v.includes('Più di 300')) p += 20;
  else if (v.includes('150 a 300')) p += 18;
  else if (v.includes('50 a 150')) p += 14;
  else p += 6;

  const a = risposte.attivita || '';
  if (a.includes('Autosalone') || a.includes('Concessionario')) p += 20;
  else if (a.includes('Officina') || a.includes('intermediazione')) p += 12;
  else p += 2;                       // "sto per aprire": niente sede, niente storico

  const d = risposte.decisore || '';
  if (d.includes('Decido io')) p += 15;
  else if (d.includes('socio')) p += 10;
  else p += 8;

  if ((risposte.canali || []).length >= 2) p += 5;
  return p;
}

/* --- invio --- */
function invia() {
  risposte.regione = document.getElementById('q-regione').value;
  risposte.citta   = document.getElementById('q-citta').value;
  risposte.nome    = document.getElementById('q-nome').value;
  risposte.azienda = document.getElementById('q-az').value;
  risposte.tel     = document.getElementById('q-tel').value;
  risposte.email   = document.getElementById('q-mail').value;
  risposte.persone = document.getElementById('q-persone').value;

  const p = punteggio();
  const caldo = p >= 70;
  const nome = (risposte.nome || '').split(' ')[0];

  steps.forEach(s => s.classList.remove('on'));
  controls.style.display = 'none';
  prog.style.width = '100%';
  document.getElementById('quiz-side').style.display = 'none';
  document.getElementById('quiz-layout').style.gridTemplateColumns = '1fr';

  done.classList.add('on');
  done.innerHTML = `
    <div class="tick"><svg><use href="#check"/></svg></div>
    <h2 class="h-md">${caldo
      ? `Grazie ${nome}. La zona di ${risposte.citta} risulta libera.`
      : `Grazie ${nome}, abbiamo ricevuto la tua richiesta.`}</h2>
    <p class="lead" style="max-width:52ch;margin:20px auto 0">
      ${caldo
        ? `Un responsabile commerciale ti chiama al <b style="color:#fff">${risposte.tel}</b> entro
           12 ore lavorative per capire che auto tratti e se possiamo portartele.
           Nel frattempo guarda la video guida: in call partiamo già da lì.`
        : `Ti ricontattiamo per capire meglio la tua situazione. Intanto ti mandiamo la video guida
           con il metodo spiegato per intero: è il modo più veloce per capire se può servirti.`}
    </p>
    <div class="btn-row" style="justify-content:center;margin-top:32px">
      <a class="btn btn-primary btn-lg" href="https://www.motorsonlinemarketing.it/videoguida" target="_blank" rel="noopener">
        Guarda la video guida <svg><use href="#arrow"/></svg></a>
      <a class="btn btn-ghost btn-lg" href="strumenti.html">Intanto fai i conti</a>
    </div>

    <div class="card-plain" style="margin-top:40px;text-align:left">
      <p class="eyebrow" style="margin-bottom:14px">▸ Bozza — cosa succede qui in produzione</p>
      <p style="margin:0 0 16px;font-size:14px;color:var(--muted);line-height:1.75">
        Il lead entra nel CRM nella pipeline delle nuove candidature con tutte le risposte in nota,
        viene aggiunto ad Aweber con il tag della sequenza giusta e finisce nella coda del setter
        con la regola del richiamo entro 15 minuti. Punteggio di qualifica calcolato lato sito:
        <b style="color:${caldo ? 'var(--ok)' : 'var(--warn)'}">${p}/100 — ${caldo ? 'da fissare' : 'da scaldare'}</b>.
      </p>
      <pre style="margin:0;padding:18px;border-radius:12px;background:#07080A;border:1px solid var(--line);
                  font-size:12px;line-height:1.7;color:var(--text-2);overflow:auto">${
        JSON.stringify({ ...risposte, punteggio: p, esito: caldo ? 'da_fissare' : 'da_scaldare' }, null, 2)
          .replace(/</g, '&lt;')}</pre>
    </div>`;
  window.scrollTo({ top: document.querySelector('.quiz').offsetTop - 110, behavior: 'smooth' });
}

mostra(0);
