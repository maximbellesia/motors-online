/* ============================================================
   Dati finti ma realistici: numeri, regole e testi presi dal
   documento "Processo outreach Email" e dalla call del 22/12.
   In produzione questo file viene sostituito dalle chiamate
   all'API (invii, risposte, liste, caselle).
   ============================================================ */

const DATI = {

  /* -------- caselle di invio -------- */
  domini: [
    { dominio:'motorsonline-auto.it',  caselle:3, eta:'34 gg', spf:true, dkim:true, dmarc:true, rep:98 },
    { dominio:'motorsonline-dealer.it',caselle:3, eta:'34 gg', spf:true, dkim:true, dmarc:true, rep:97 },
    { dominio:'mol-acquisti.it',       caselle:3, eta:'12 gg', spf:true, dkim:true, dmarc:true, rep:94 },
    { dominio:'mol-piazzale.it',       caselle:3, eta:'4 gg',  spf:true, dkim:true, dmarc:false,rep:88 },
  ],

  caselle: [
    { mail:'alessio@motorsonline-auto.it',    dom:'motorsonline-auto.it',   sett:4, oggi:50, max:50, warm:100, bounce:0.4, rep:98, stato:'attiva'  },
    { mail:'commerciale@motorsonline-auto.it',dom:'motorsonline-auto.it',   sett:4, oggi:50, max:50, warm:100, bounce:0.6, rep:97, stato:'attiva'  },
    { mail:'acquisti@motorsonline-auto.it',   dom:'motorsonline-auto.it',   sett:4, oggi:48, max:50, warm:100, bounce:0.3, rep:98, stato:'attiva'  },
    { mail:'simone@motorsonline-dealer.it',   dom:'motorsonline-dealer.it', sett:4, oggi:50, max:50, warm:100, bounce:0.5, rep:97, stato:'attiva'  },
    { mail:'rete@motorsonline-dealer.it',     dom:'motorsonline-dealer.it', sett:4, oggi:47, max:50, warm:100, bounce:0.9, rep:95, stato:'attiva'  },
    { mail:'info@motorsonline-dealer.it',     dom:'motorsonline-dealer.it', sett:4, oggi:50, max:50, warm:100, bounce:0.4, rep:97, stato:'attiva'  },
    { mail:'lorenzo@mol-acquisti.it',         dom:'mol-acquisti.it',        sett:2, oggi:20, max:20, warm:62,  bounce:1.1, rep:94, stato:'warm-up' },
    { mail:'federico@mol-acquisti.it',        dom:'mol-acquisti.it',        sett:2, oggi:20, max:20, warm:62,  bounce:0.8, rep:94, stato:'warm-up' },
    { mail:'parco@mol-acquisti.it',           dom:'mol-acquisti.it',        sett:2, oggi:18, max:20, warm:58,  bounce:1.4, rep:92, stato:'warm-up' },
    { mail:'laura@mol-piazzale.it',           dom:'mol-piazzale.it',        sett:1, oggi:15, max:15, warm:22,  bounce:0.0, rep:88, stato:'warm-up' },
    { mail:'stock@mol-piazzale.it',           dom:'mol-piazzale.it',        sett:1, oggi:15, max:15, warm:22,  bounce:0.0, rep:88, stato:'warm-up' },
    { mail:'ritiri@mol-piazzale.it',          dom:'mol-piazzale.it',        sett:1, oggi:12, max:15, warm:19,  bounce:2.1, rep:85, stato:'pausa', dalle:'11:40' },
  ],

  warmup: [
    { sett:'Settimana 1', gg:15, note:'3 caselle nuove, solo warm-up interno + primi invii freddi' },
    { sett:'Settimana 2', gg:20, note:'Si alza il volume, si guarda il bounce' },
    { sett:'Settimana 3', gg:40, note:'Doppio del volume, sequenza completa attiva' },
    { sett:'Settimana 4', gg:50, note:'Regime: 50 invii nuovi + follow-up' },
  ],

  /* -------- liste e scraping -------- */
  fonti: [
    { nome:'Subito.it — Negozi e aziende', filtro:'Categoria: concessionari auto', trovati:28272, qualificati:19480, stato:'completata', agg:'22/12 02:10' },
    { nome:'Autoscout24 — Dealer',          filtro:'Partner commerciali, Italia',   trovati:11640, qualificati:9215,  stato:'completata', agg:'21/12 23:40' },
    { nome:'Autosupermarket',               filtro:'Concessionari iscritti',        trovati:4870,  qualificati:4102,  stato:'completata', agg:'20/12 04:00' },
    { nome:'Automobile.it — Rivenditori',   filtro:'Multimarca',                    trovati:6310,  qualificati:5024,  stato:'in corso',   agg:'in corso' },
    { nome:'Google Maps — "autosalone"',    filtro:'Province target, ≥10 recensioni',trovati:3980, qualificati:2110,  stato:'in coda',    agg:'—' },
  ],

  esclusioni: ['Auto Hero','Autohero','Privacar','Link Motors','Brumbrum','CarPlus','Clickar','Aramis Auto'],
  esclusioniNote:'Gruppi e grandi catene: comprano a condizioni loro, non sono il nostro cliente. Alessio, 22/12.',

  liste: [
    { nome:'Nord — multimarca 50-150 auto', contatti:4820, nuovi:1240, contattati:3580, escl:412, stato:'in uso'   },
    { nome:'Centro — multimarca',           contatti:3110, nuovi:980,  contattati:2130, escl:287, stato:'in uso'   },
    { nome:'Sud e isole',                   contatti:2640, nuovi:2640, contattati:0,    escl:198, stato:'pronta'   },
    { nome:'Officine con compravendita',    contatti:1870, nuovi:1870, contattati:0,    escl:96,  stato:'da pulire'},
  ],

  /* -------- sequenze -------- */
  sequenze: {
    A: {
      nome:'A — Sequenza attuale', nota:'Quella che gira oggi, presa dal documento di Alessio.',
      quota:60, inviate:14820, aperte:4890, risposte:742, positive:203,
      mail:[
        { t:'Giorno 0', tag:'Benvenuto', ogg:'Auto da acquistare a prezzo da commerciante',
          testo:`Buongiorno <var>{{nome}}</var>,\n\nmi chiamo Alessio e lavoro in Motors Online. Lavoriamo con <var>{{n_autosaloni}}</var> autosaloni in Italia e facciamo una cosa sola: portiamo in sede il privato che vuole vendere la sua auto, già scremato su prezzo e condizioni.\n\nNiente asta, niente provvigione, niente trasporto: l'auto la guarda lei, nel suo piazzale, prima di comprarla.\n\nLe interessa sapere se la sua zona è ancora libera?\n\nAlessio\nMotors Online SRL — +39 06 64673489` },
        { t:'+1 giorno', tag:'Follow-up 1', ogg:'Re: Auto da acquistare a prezzo da commerciante',
          testo:`<var>{{nome}}</var>, le riscrivo in breve.\n\nLa domanda è una sola: oggi quante auto riesce a comprare dal privato, direttamente, senza passare da asta o noleggio?\n\nSe la risposta è "poche", è esattamente il punto su cui lavoriamo.\n\nAlessio` },
        { t:'+2 giorni', tag:'Follow-up 2', ogg:'Re: Auto da acquistare a prezzo da commerciante',
          testo:`Le lascio un numero, poi la smetto di disturbare.\n\nUn'auto comprata in asta le costa fra provvigione e trasporto dai 500 agli 900 euro prima ancora di vederla. Dal privato quella cifra resta nel margine.\n\nSe vuole le mando il video in cui spieghiamo come funziona: 6 minuti, zero call.\n\nAlessio` },
        { t:'+1 giorno', tag:'Follow-up 3 · chiusura', ogg:'Chiudo io',
          testo:`<var>{{nome}}</var>, chiudo io il thread così non le resta in sospeso.\n\nSe più avanti le serve una mano sull'acquisto dal privato, mi scriva: lavoriamo con un solo autosalone per zona e la sua, al momento, risulta libera.\n\nBuon lavoro,\nAlessio\nMotors Online SRL` },
      ]
    },
    B: {
      nome:'B — Test in corso', nota:'7 toccate, apre con un numero invece che con la presentazione. In test dal 22/12.',
      quota:40, inviate:9870, aperte:3710, risposte:588, positive:181,
      mail:[
        { t:'Giorno 0', tag:'Apertura sul numero', ogg:'578 € prima ancora di vedere l\'auto',
          testo:`<var>{{nome}}</var>, una domanda veloce.\n\nQuanto ha pagato di provvigione sull'ultima auto presa in asta?\n\nGliela faccio perché quella cifra, su Auto1, oggi arriva a 578 € più IVA. Più il trasporto.\n\nNoi lavoriamo in un altro modo e vorrei capire se ha senso per lei.\n\nAlessio — Motors Online` },
        { t:'+1 giorno', tag:'Follow-up 1', ogg:'Re: 578 € prima ancora di vedere l\'auto', testo:`Le lascio il resto del conto: provvigione, trasporto, perizia di terzi, e l'auto la vede quando è già sua.\n\nNoi il privato glielo portiamo in sede.\n\nAlessio` },
        { t:'+2 giorni', tag:'Prova', ogg:'Un collega a <var>{{provincia}}</var>', testo:`<var>{{nome}}</var>, un autosalone qui vicino ha chiuso 11 auto in 3 mesi con 33.000 € di utile, tutte prese dal privato.\n\nSe vuole le giro il video in cui lo racconta lui.\n\nAlessio` },
        { t:'+2 giorni', tag:'Obiezione prezzo', ogg:'"Il privato vuole troppo"', testo:`È l'obiezione che sentiamo di più, ed è giusta.\n\nPer questo i nostri non sono annunci: sono privati già scremati sul prezzo da gente che compra auto di mestiere. Quello fuori prezzo non le arriva proprio.\n\nAlessio` },
        { t:'+2 giorni', tag:'Esclusiva di zona', ogg:'La sua zona', testo:`Lavoriamo con un solo autosalone per raggio d'azione. <var>{{provincia}}</var> al momento è libera.\n\nSe le interessa capire come funziona, mi dica pure un orario.\n\nAlessio` },
        { t:'+3 giorni', tag:'Video guida', ogg:'6 minuti, poi decide lei', testo:`Le mando il video: come portiamo il privato in sede, come lo scremiamo, cosa le costa.\n\nSe dopo non le interessa, nessun problema.\n\nAlessio` },
        { t:'+3 giorni', tag:'Chiusura', ogg:'Chiudo io', testo:`Chiudo io il thread. Se le serve, sa dove trovarmi.\n\nAlessio\nMotors Online SRL — +39 06 64673489` },
      ]
    }
  },

  /* -------- campagne -------- */
  campagne: [
    { nome:'Nord — multimarca', lista:'Nord — multimarca 50-150 auto', seq:'A/B 60-40', stato:'attiva',
      inviate:9840, aperte:3160, risp:498, pos:142, call:38 },
    { nome:'Centro — multimarca', lista:'Centro — multimarca', seq:'A/B 60-40', stato:'attiva',
      inviate:6420, aperte:2080, risp:321, pos:94, call:26 },
    { nome:'Riattivazione 2026', lista:'Contattati senza risposta > 90 gg', seq:'Solo A', stato:'in pausa',
      inviate:3180, aperte:870, risp:142, pos:35, call:9 },
    { nome:'Sud e isole', lista:'Sud e isole', seq:'A/B 50-50', stato:'bozza',
      inviate:0, aperte:0, risp:0, pos:0, call:0 },
  ],

  /* -------- risposte -------- */
  risposte: [
    { id:1, da:'Riccardo Falchi', az:'Touring Car Srl — Arezzo', mail:'r.falchi@touringcar.it', quando:'09:14', letto:false,
      cls:'interessato', tel:'+39 335 412 8890', seq:'B · Apertura sul numero', campagna:'Centro — multimarca',
      estratto:'Buongiorno, mi interessa. Mi chiami pure al 335 4128890, sono in salone fino alle 19.',
      thread:[
        { chi:'Noi · alessio@motorsonline-auto.it', t:'578 € prima ancora di vedere l\'auto', txt:'Riccardo, una domanda veloce. Quanto ha pagato di provvigione sull\'ultima auto presa in asta?…' },
        { chi:'Riccardo Falchi', t:'Re:', txt:'Buongiorno, mi interessa. Mi chiami pure al 335 4128890, sono in salone fino alle 19. Compriamo una ventina di auto al mese, quasi tutte da noleggio.' },
      ],
      ai:{ esito:'Interessato · da chiamare', tel:'+39 335 412 8890', volume:'~20 auto/mese', canale:'Noleggio', azione:'Crea contatto nel CRM — pipeline «Setting», owner: reparto setting' } },

    { id:2, da:'Gian Maria Piolanti', az:'Piolanti Auto & Truck — Forlì', mail:'info@piolantiauto.it', quando:'08:52', letto:false,
      cls:'informazioni', tel:null, seq:'A · Follow-up 1', campagna:'Nord — multimarca',
      estratto:'Come funziona esattamente? Avete una provvigione sulle auto?',
      thread:[
        { chi:'Noi · simone@motorsonline-dealer.it', t:'Auto da acquistare a prezzo da commerciante', txt:'Buongiorno, mi chiamo Alessio e lavoro in Motors Online…' },
        { chi:'Gian Maria Piolanti', t:'Re:', txt:'Come funziona esattamente? Avete una provvigione sulle auto? Noi lavoriamo già con due piattaforme e non voglio aggiungerne altre.' },
      ],
      ai:{ esito:'Chiede informazioni · nessun numero', tel:'non presente', volume:'non dichiarato', canale:'Piattaforme online', azione:'Risposta automatica con video guida + richiesta numero' } },

    { id:3, da:'Stefano Galimberti', az:'Tecnoauto Service Srl — Bergamo', mail:'s.galimberti@tecnoauto.it', quando:'ieri 18:30', letto:true,
      cls:'interessato', tel:'+39 348 772 0145', seq:'A · Benvenuto', campagna:'Nord — multimarca',
      estratto:'Interessante. 348 7720145, meglio la mattina.',
      thread:[
        { chi:'Noi · acquisti@motorsonline-auto.it', t:'Auto da acquistare a prezzo da commerciante', txt:'Buongiorno Stefano…' },
        { chi:'Stefano Galimberti', t:'Re:', txt:'Interessante. 348 7720145, meglio la mattina. Che zone coprite in provincia di Bergamo?' },
      ],
      ai:{ esito:'Interessato · da chiamare', tel:'+39 348 772 0145', volume:'non dichiarato', canale:'non dichiarato', azione:'Contatto creato nel CRM alle 18:31 · task al setter' } },

    { id:4, da:'Marco Bertocco', az:'Bertocco Automobili — Padova', mail:'marco@bertoccoauto.it', quando:'ieri 15:04', letto:true,
      cls:'non interessato', tel:null, seq:'A · Follow-up 2', campagna:'Nord — multimarca',
      estratto:'Grazie ma non ci interessa, ci muoviamo solo su usato aziendale.',
      thread:[
        { chi:'Noi · rete@motorsonline-dealer.it', t:'Re: Auto da acquistare…', txt:'Le lascio un numero, poi la smetto di disturbare…' },
        { chi:'Marco Bertocco', t:'Re:', txt:'Grazie ma non ci interessa, ci muoviamo solo su usato aziendale.' },
      ],
      ai:{ esito:'Non interessato', tel:'non presente', volume:'—', canale:'Usato aziendale', azione:'Invio video guida + stop sequenza, nessun contatto nel CRM' } },

    { id:5, da:'Mailer Daemon', az:'bounce — galdiniauto.it', mail:'postmaster@galdiniauto.it', quando:'ieri 11:20', letto:true,
      cls:'bounce', tel:null, seq:'A · Benvenuto', campagna:'Centro — multimarca',
      estratto:'550 5.1.1 User unknown',
      thread:[ { chi:'Sistema', t:'Bounce', txt:'550 5.1.1 User unknown — indirizzo rimosso dalla lista e marcato come non valido.' } ],
      ai:{ esito:'Bounce definitivo', tel:'—', volume:'—', canale:'—', azione:'Indirizzo tolto dalla lista · dominio messo in osservazione' } },

    { id:6, da:'Laura Pedretti', az:'Supercar Bologna — Bologna', mail:'l.pedretti@supercarbo.it', quando:'ieri 09:40', letto:true,
      cls:'rinvio', tel:'+39 051 889 2210', seq:'B · Esclusiva di zona', campagna:'Nord — multimarca',
      estratto:'Risentiamoci a gennaio, ora siamo in chiusura bilancio.',
      thread:[
        { chi:'Noi · federico@mol-acquisti.it', t:'La sua zona', txt:'Lavoriamo con un solo autosalone per raggio d\'azione…' },
        { chi:'Laura Pedretti', t:'Re:', txt:'Risentiamoci a gennaio, ora siamo in chiusura bilancio. 051 8892210.' },
      ],
      ai:{ esito:'Rinvio · 7 gennaio', tel:'+39 051 889 2210', volume:'non dichiarato', canale:'non dichiarato', azione:'Contatto nel CRM con task "richiamare il 7/1" · sequenza in pausa fino a quella data' } },
  ],

  /* -------- serie per il grafico (ultimi 14 giorni) -------- */
  serie:[
    { g:'10', gg:'gio', inv:478, ap:162, ris:26 },{ g:'11', gg:'ven', inv:486, ap:168, ris:28 },
    { g:'12', gg:'sab', inv:196, ap:54,  ris:6  },{ g:'13', gg:'dom', inv:104, ap:27,  ris:3  },
    { g:'14', gg:'lun', inv:495, ap:170, ris:29 },{ g:'15', gg:'mar', inv:502, ap:176, ris:31 },
    { g:'16', gg:'mer', inv:498, ap:174, ris:27 },{ g:'17', gg:'gio', inv:510, ap:185, ris:33 },
    { g:'18', gg:'ven', inv:494, ap:176, ris:30 },{ g:'19', gg:'sab', inv:188, ap:51,  ris:7  },
    { g:'20', gg:'dom', inv:98,  ap:24,  ris:2  },{ g:'21', gg:'lun', inv:512, ap:190, ris:34 },
    { g:'22', gg:'mar', inv:520, ap:194, ris:33 },{ g:'23', gg:'mer', inv:516, ap:188, ris:32 },
  ],
};
