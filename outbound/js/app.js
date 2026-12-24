/* ============================================================
   MOTORS ONLINE — Piattaforma Outbound · logica dell'interfaccia
   Tutto client-side, dati da dati.js. Nessuna mail parte davvero.
   ============================================================ */

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const pct = (a,b) => b ? (a/b*100).toFixed(1).replace('.',',')+' %' : '—';

/* ---------- navigazione ---------- */
const TITOLI = {
  dashboard:['Dashboard','Come sta andando l\'outbound, oggi'],
  caselle  :['Caselle e domini','Warm-up, reputazione, limiti di invio'],
  liste    :['Liste e scraping','Da dove arrivano i contatti e chi escludiamo'],
  sequenze :['Sequenze','I testi che partono, e il test A/B'],
  campagne :['Campagne','Lista + sequenza + caselle, in esecuzione'],
  risposte :['Risposte','Classificate in automatico, pronte per il CRM'],
  impo     :['Impostazioni','Limiti, orari, tracciamento, collegamento al CRM'],
};

function vai(v){
  $$('.view').forEach(e => e.classList.toggle('on', e.id === 'v-'+v));
  $$('.sb-link').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  $('#tb-t').textContent = TITOLI[v][0];
  $('#tb-s').textContent = TITOLI[v][1];
  location.hash = v;
  window.scrollTo({ top:0 });
}
$$('.sb-link').forEach(b => b.addEventListener('click', () => vai(b.dataset.v)));

/* ---------- toast ---------- */
function toast(txt){
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>${txt}`;
  $('#toast').appendChild(t);
  setTimeout(() => { t.style.transition='opacity .3s'; t.style.opacity='0'; setTimeout(()=>t.remove(),320); }, 3400);
}

/* ============================================================
   DASHBOARD
   ============================================================ */
(function dashboard(){
  const tot = DATI.campagne.reduce((a,c)=>({
    inv:a.inv+c.inviate, ap:a.ap+c.aperte, ris:a.ris+c.risp, pos:a.pos+c.pos, call:a.call+c.call
  }), {inv:0,ap:0,ris:0,pos:0,call:0});

  const oggi = DATI.caselle.reduce((a,c)=>a+c.oggi,0);
  const cap  = DATI.caselle.reduce((a,c)=>a+c.max,0);

  $('#k-oggi').textContent  = num(oggi);
  $('#k-oggi-d').innerHTML  = `su un tetto di <b>${num(cap)}</b> primi contatti · i follow-up non contano nel tetto`;
  $('#k-ris').textContent   = num(tot.ris);
  $('#k-ris-d').innerHTML   = `<b class="up">${pct(tot.ris,tot.inv)}</b> sulle mail partite`;
  $('#k-pos').textContent   = num(tot.pos);
  $('#k-pos-d').innerHTML   = `<b class="up">${pct(tot.pos,tot.ris)}</b> delle risposte · ${num(tot.call)} call fissate`;
  $('#k-cpl').textContent   = tot.pos ? '≈ ' + Math.round(tot.inv/tot.pos) : '—';
  $('#k-cpl-d').textContent = 'mail per ogni risposta positiva';

  // grafico
  const max = Math.max(...DATI.serie.map(d=>d.inv));
  $('#chart').innerHTML = DATI.serie.map(d=>`
    <div class="col" title="${d.gg} ${d.g}/12 — ${d.inv} inviate, ${d.ap} aperte, ${d.ris} risposte">
      <div class="st"   style="height:${(d.inv-d.ap)/max*100}%"></div>
      <div class="st b" style="height:${(d.ap-d.ris)/max*100}%"></div>
      <div class="st c" style="height:${Math.max(d.ris/max*100,1.5)}%"></div>
    </div>`).join('');
  $('#chart-x').innerHTML = DATI.serie.map(d=>
    `<span class="${d.gg==='sab'||d.gg==='dom'?'we':''}">${d.g}</span>`).join('');

  // campagne
  $('#tb-camp').innerHTML = DATI.campagne.map(c=>`
    <tr>
      <td><b>${c.nome}</b><span class="sm">${c.lista}</span></td>
      <td><span class="pill ${c.stato==='attiva'?'ok':c.stato==='in pausa'?'warn':''}"><i class="d"></i>${c.stato}</span></td>
      <td class="mono">${num(c.inviate)}</td>
      <td class="mono">${c.inviate?pct(c.aperte,c.inviate):'—'}</td>
      <td class="mono">${c.inviate?pct(c.risp,c.inviate):'—'}</td>
      <td class="mono"><b>${c.pos}</b></td>
      <td class="mono">${c.call}</td>
    </tr>`).join('');

  // caselle in difficoltà
  const male = DATI.caselle.filter(c=>c.stato==='pausa' || c.bounce>1.2 || c.rep<90);
  $('#allerte').innerHTML = male.length ? male.map(c=>{
    const causa = c.stato==='pausa' ? `fermata alle ${c.dalle}`
                : c.bounce>1.2      ? 'bounce ' + c.bounce.toFixed(1).replace('.',',') + ' %'
                :                     'sotto soglia';
    return `
    <div class="alert">
      <span class="who">${c.mail}</span>
      <span class="why ${c.stato==='pausa'?'down':''}">${causa}</span>
      <span class="meta">rep ${c.rep} · ${c.oggi} inviate oggi</span>
    </div>`;}).join('') : '<p class="empty">Nessuna casella in allarme.</p>';
})();

/* ============================================================
   CASELLE
   ============================================================ */
(function caselle(){
  $('#tb-dom').innerHTML = DATI.domini.map(d=>`
    <tr>
      <td><b>${d.dominio}</b><span class="sm">registrato da ${d.eta}</span></td>
      <td class="mono">${d.caselle}</td>
      <td>
        <span class="pill ${d.spf?'ok':'red'}">SPF</span>
        <span class="pill ${d.dkim?'ok':'red'}">DKIM</span>
        <span class="pill ${d.dmarc?'ok':'warn'}">DMARC</span>
      </td>
      <td style="min-width:140px">
        <div class="bar ${d.rep>95?'okc':d.rep>90?'warnc':''}"><i style="width:${d.rep}%"></i></div>
        <span class="sm">${d.rep}/100</span>
      </td>
    </tr>`).join('');

  $('#tb-cas').innerHTML = DATI.caselle.map(c=>`
    <tr>
      <td><b>${c.mail}</b><span class="sm">settimana ${c.sett} di warm-up</span></td>
      <td><span class="pill ${c.stato==='attiva'?'ok':c.stato==='warm-up'?'info':'red'}"><i class="d"></i>${c.stato}</span></td>
      <td class="mono">${c.oggi} / ${c.max}</td>
      <td style="min-width:130px">
        <div class="bar ${c.warm===100?'okc':''}"><i style="width:${c.warm}%"></i></div>
        <span class="sm">${c.warm} %</span>
      </td>
      <td class="mono ${c.bounce>1.2?'down':''}">${c.bounce.toFixed(1)} %</td>
      <td class="mono">${c.rep}</td>
    </tr>`).join('');

  $('#warmup').innerHTML = DATI.warmup.map((w,i)=>`
    <div class="seq-item">
      <div class="seq-rail"><div class="seq-dot">${i+1}</div>${i<3?'<div class="seq-line"></div>':''}</div>
      <div class="seq-body">
        <div class="seq-head"><h4>${w.sett}</h4><span class="pill">${w.gg} mail al giorno per casella</span></div>
        <p style="margin:0;font-size:13.5px;color:var(--muted)">${w.note}</p>
      </div>
    </div>`).join('');
})();

/* ============================================================
   LISTE E SCRAPING
   ============================================================ */
(function liste(){
  $('#tb-fonti').innerHTML = DATI.fonti.map(f=>`
    <tr>
      <td><b>${f.nome}</b><span class="sm">${f.filtro}</span></td>
      <td class="mono">${num(f.trovati)}</td>
      <td class="mono"><b>${num(f.qualificati)}</b><span class="sm">${pct(f.qualificati,f.trovati)}</span></td>
      <td><span class="pill ${f.stato==='completata'?'ok':f.stato==='in corso'?'info':''}"><i class="d"></i>${f.stato}</span></td>
      <td class="mono" style="color:var(--muted)">${f.agg}</td>
    </tr>`).join('');

  $('#escl').innerHTML = DATI.esclusioni.map(e=>`<span class="chip ex">${e}</span>`).join('');
  $('#escl-note').textContent = DATI.esclusioniNote;

  $('#tb-liste').innerHTML = DATI.liste.map(l=>`
    <tr>
      <td><b>${l.nome}</b></td>
      <td class="mono">${num(l.contatti)}</td>
      <td class="mono"><b class="up">${num(l.nuovi)}</b></td>
      <td class="mono">${num(l.contattati)}</td>
      <td class="mono" style="color:var(--red-2)">${num(l.escl)}</td>
      <td><span class="pill ${l.stato==='in uso'?'ok':l.stato==='pronta'?'info':'warn'}"><i class="d"></i>${l.stato}</span></td>
    </tr>`).join('');

  // simulatore di scraping
  $('#btn-scrape').addEventListener('click', e => {
    const b = e.currentTarget, bar = $('#scrape-bar'), out = $('#scrape-out');
    b.disabled = true; b.style.opacity = '.5';
    out.textContent = 'Lettura degli elenchi…';
    let p = 0;
    const t = setInterval(() => {
      p += 7 + Math.random()*9;
      if (p >= 100) {
        p = 100; clearInterval(t);
        out.innerHTML = 'Finito: <b style="color:var(--text)">1.284</b> schede lette, <b style="color:var(--ok)">963</b> qualificate, ' +
                        '<b style="color:var(--red-2)">41</b> escluse per nome del gruppo, <b>280</b> già in lista.';
        b.disabled = false; b.style.opacity = '1';
        toast('Estrazione di prova completata');
      } else {
        out.textContent = `Lettura degli elenchi… ${Math.round(p)} %`;
      }
      bar.style.width = p + '%';
    }, 260);
  });
})();

/* ============================================================
   SEQUENZE
   ============================================================ */
(function sequenze(){
  let cur = 'A';
  function render(){
    const s = DATI.sequenze[cur];
    $$('.seq-tab').forEach(b => b.classList.toggle('on', b.dataset.s === cur));
    $('#seq-nome').textContent = s.nome;
    $('#seq-nota').textContent = s.nota;
    $('#seq-stat').innerHTML = `
      <span class="pill">${s.mail.length} mail</span>
      <span class="pill">${s.quota} % del traffico</span>
      <span class="pill">${num(s.inviate)} inviate</span>
      <span class="pill ${pctn(s.risposte,s.inviate)>4?'ok':''}">risposte ${pct(s.risposte,s.inviate)}</span>
      <span class="pill ok">positive ${num(s.positive)}</span>`;
    $('#seq-list').innerHTML = s.mail.map((m,i)=>`
      <div class="seq-item">
        <div class="seq-rail"><div class="seq-dot">${i+1}</div>${i<s.mail.length-1?'<div class="seq-line"></div>':''}</div>
        <div class="seq-body">
          <div class="seq-head"><h4>${m.tag}</h4><span class="pill">${m.t}</span></div>
          <div class="seq-mail"><span class="sub">Oggetto: ${m.ogg}</span>${m.testo}</div>
        </div>
      </div>`).join('');
  }
  const pctn = (a,b)=> b? a/b*100 : 0;
  $$('.seq-tab').forEach(b => b.addEventListener('click', () => { cur = b.dataset.s; render(); }));

  // confronto A/B
  const A = DATI.sequenze.A, B = DATI.sequenze.B;
  const riga = (lbl, a, b, fmt=num, megliobasso=false) => {
    const meglio = megliobasso ? b < a : b > a;
    return `<div class="ai-row"><span>${lbl}</span>
      <b>${fmt(a)} &nbsp;<span style="color:var(--muted-2)">vs</span>&nbsp;
      <span style="color:${meglio?'var(--ok)':'var(--text)'}">${fmt(b)}</span></b></div>`;
  };
  $('#ab').innerHTML =
    riga('Mail inviate', A.inviate, B.inviate) +
    riga('Tasso di apertura', A.aperte/A.inviate*100, B.aperte/B.inviate*100, v=>v.toFixed(1).replace('.',',')+' %') +
    riga('Tasso di risposta', A.risposte/A.inviate*100, B.risposte/B.inviate*100, v=>v.toFixed(1).replace('.',',')+' %') +
    riga('Risposte positive', A.positive, B.positive) +
    riga('Mail per positiva', A.inviate/A.positive, B.inviate/B.positive, v=>Math.round(v), true);

  render();
})();

/* ============================================================
   RISPOSTE
   ============================================================ */
(function risposte(){
  const CLS = {
    interessato :['ok','Interessato'],
    informazioni:['info','Chiede informazioni'],
    rinvio      :['warn','Rinvio'],
    'non interessato':['', 'Non interessato'],
    bounce      :['red','Bounce'],
  };
  let filtro = 'tutte', sel = DATI.risposte[0].id;

  const filtrate = () => filtro === 'tutte' ? DATI.risposte : DATI.risposte.filter(x => x.cls === filtro);

  function badge(){
    const n = DATI.risposte.filter(r => !r.letto).length;
    const el = $('#r-cnt');
    el.textContent = n;
    el.style.display = n ? '' : 'none';
  }

  function lista(){
    const r = filtrate();
    $('#inbox').innerHTML = r.length ? r.map(m=>`
      <div class="msg ${m.id===sel?'on':''}" data-id="${m.id}">
        <div class="r1"><b>${m.da}${m.letto?'':' <span style="color:var(--red-2)">•</span>'}</b><time>${m.quando}</time></div>
        <p>${m.estratto}</p>
        <span class="pill ${CLS[m.cls][0]}">${CLS[m.cls][1]}</span>
      </div>`).join('') : '<p class="empty">Nessuna risposta con questo filtro.</p>';
    $$('#inbox .msg').forEach(e => e.addEventListener('click', () => {
      sel = +e.dataset.id;
      const m = DATI.risposte.find(x=>x.id===sel); m.letto = true;
      lista(); dettaglio(); badge();
    }));
  }

  function dettaglio(){
    const m = DATI.risposte.find(x => x.id === sel);
    if (!m) { $('#detail').innerHTML = '<p class="empty">Scegli una risposta.</p>'; return; }
    $('#detail').innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;align-items:flex-start">
        <div>
          <h3 style="font-size:17px">${m.da}</h3>
          <p style="margin:5px 0 0;font-size:13px;color:var(--muted)">${m.az} · ${m.mail}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span class="pill ${CLS[m.cls][0]}"><i class="d"></i>${CLS[m.cls][1]}</span>
          <span class="pill">${m.seq}</span>
        </div>
      </div>

      <div class="thread">
        ${m.thread.map((t,i)=>`
          <div class="bubble ${i%2?'in':'out'}">
            <div class="who">${t.chi} — ${t.t}</div>${t.txt}
          </div>`).join('')}
      </div>

      <div class="ai-box">
        <h4>Lettura automatica della risposta</h4>
        <div class="ai-row"><span>Esito</span><b>${m.ai.esito}</b></div>
        <div class="ai-row"><span>Telefono estratto</span><b>${m.ai.tel}</b></div>
        <div class="ai-row"><span>Volume dichiarato</span><b>${m.ai.volume}</b></div>
        <div class="ai-row"><span>Canale dichiarato</span><b>${m.ai.canale}</b></div>
        <div class="ai-row"><span>Azione</span><b>${m.ai.azione}</b></div>
        <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
          ${m.tel ? `<button class="btn btn-primary btn-sm" data-crm="${m.id}">Crea contatto nel CRM</button>` : ''}
          <button class="btn btn-ghost btn-sm" data-guida="${m.id}">Manda la video guida</button>
          <button class="btn btn-ghost btn-sm" data-stop="${m.id}">Ferma la sequenza</button>
        </div>
      </div>

      <p class="note" style="margin-top:20px">
        ▸ <b>Bozza.</b> In produzione la classificazione gira su ogni risposta appena arriva: estrae il numero di
        telefono, decide l'esito e, se è un interessato, crea il contatto nel CRM (pipeline del setting) con tutto
        il thread in nota. Le risposte "non interessato" ricevono la video guida e la sequenza si ferma da sola.
        Nessun supervisore umano nel mezzo — come chiesto da Alessio in call.
      </p>`;

    const btn = (attr, msg) => { const b = $(`[data-${attr}]`); if (b) b.addEventListener('click', () => toast(msg)); };
    btn('crm',   'Contatto creato nel CRM · task assegnata al setter');
    btn('guida', 'Video guida inviata');
    btn('stop',  'Sequenza fermata per questo contatto');
  }

  $$('.r-filtro').forEach(b => b.addEventListener('click', () => {
    filtro = b.dataset.f;
    $$('.r-filtro').forEach(x => x.classList.toggle('on', x === b));
    // se la risposta aperta non è più nell'elenco, apri la prima che c'è
    const vis = filtrate();
    if (!vis.some(x => x.id === sel)) sel = vis.length ? vis[0].id : null;
    lista(); dettaglio();
  }));

  const n = c => DATI.risposte.filter(r => r.cls === c).length;
  badge();
  $('#r-sum').innerHTML =
    `<span class="pill ok">${n('interessato')} interessati</span>
     <span class="pill info">${n('informazioni')} chiedono info</span>
     <span class="pill warn">${n('rinvio')} rinvii</span>
     <span class="pill">${n('non interessato')} no</span>
     <span class="pill red">${n('bounce')} bounce</span>`;

  lista(); dettaglio();
})();

/* ============================================================
   IMPOSTAZIONI
   ============================================================ */
$$('#v-impo input, #v-impo select').forEach(e => {
  e.addEventListener('change', () => toast('Impostazione salvata (solo in questa bozza)'));
});

/* ---------- avvio ---------- */
const daHash = () => { const h = location.hash.replace('#',''); vai(h in TITOLI ? h : 'dashboard'); };
window.addEventListener('hashchange', daHash);
daHash();
