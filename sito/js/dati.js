/* ============================================================
   MOTORS ONLINE — dati condivisi fra home e pagine interne
   Titoli delle interviste copiati parola per parola dal sito
   attuale (Wix), come chiesto in call il 28/12.
   ============================================================ */

/* [titolo, chi, copertina, id YouTube] */
const INTERVISTE = [
 ["Autosalone acquista 17 auto e incassa 52.137&thinsp;€ di utile lavorando in un paesino di 12.000 anime","Riccardo Falchi — titolare di Touring Car Srl (Arezzo)","falchi","p6iBhzVno3g"],
 ["«Ero scettico sulla società estera. Oggi sono riuscito a marginare anche 7.000&thinsp;€ su singola macchina»","Gian Maria Piolanti — concessionaria ufficiale Mercedes Piolanti Auto &amp; Truck (Forlì)","piolanti","_PPxKfyOK_w"],
 ["21.300&thinsp;€ di utile tramite 5 auto acquistate nei primi 29 giorni di collaborazione","Stefano Galimberti — titolare di Tecnoauto Service Srl (Bergamo)","galimberti","malDJWA51lg"],
 ["+41.930&thinsp;€ di utile grazie alle prime 9 auto acquistate tramite il sistema Motors Online","Livio Stillittano — titolare di Car Boutique (Muggiò)","stillittano","LNeJVNgyqNw"],
 ["Agenzia di intermediazione incrementa gli acquisti e le acquisizioni tramite Motors Online","Manuel Canale — titolare della filiale Privacar (Brescia)","intermediazione","iPjq0CmezF4"],
 ["«Tramite i classici canali di acquisto facevo fatica a reperire la fascia di auto più richiesta. Motors Online è stata la soluzione»","Federico Bonomi — titolare di Autocom (Riccione)","bonomi","g3bWCITvn_M"],
 ["+33.000&thinsp;€ di utile grazie a 11 auto acquistate nei primi 3 mesi di collaborazione","Patrizio — responsabile acquisti Roma Car Trade (Roma)","mannino","NzBcCGa7fh4"],
 ["Autosalone del Sud Italia aperto dal 1978 acquista 19 auto nei primi 79 giorni di collaborazione","Giuseppe Minonni — titolare di Biemmecar Srl (Augusta)","minonni","571urW3JamE"],
 ["«Arriva il privato in sede che vuole vendere l'auto a buon prezzo senza perdite di tempo»","Giancarlo Maglionico — titolare di G.M. Motors (Ostuni)","gmmotors","ckwAG96aiZg"],
 ["Autosalone aperto dal 1935 implementa Motors Online per incrementare gli acquisti di auto usate","Pietro e Chiara — titolari di Macciò Luigi &amp; Figlio Srl (Genova)","dal1935","vH-4QcgioAM"],
 ["«Arrivano così tanti affari che ad un certo punto ho dovuto stoppare il servizio»","Nicholas Amoruso — titolare di Autoshop Srl (Varese)","amoruso","T_GuDflfo80"],
 ["Le auto tramite Motors Online mi permettono di marginare meglio e vendere più velocemente","Gino Fasan — titolare di Fasan Motors Srl (Pordenone)","marginare","UqFRfjr__3U"],
 ["21 auto acquistate in 86 giorni e rivendute tutte entro 7 giorni dall'acquisto","Luca Poli — titolare dell'autosalone Drivens (Cagliari)","poli","G9l_LIk8uvw"],
 ["«Collaboriamo con Motors Online da molto tempo. Se avete dubbi nello scegliere il servizio io lo consiglio vivamente»","Diego — titolare dell'autosalone D&amp;D Auto (Vicenza)","",""],
 ["«Facevo fatica a reperire auto utilitarie. Questo è l'unico canale che mi ha permesso di comprare le auto economiche a buon prezzo»","Samuele Bertocco — titolare di Bertocco Automobili dal 1995 (Vicenza)","bertocco","oRplYplwYw0"],
 ["Inizialmente declina. Dopo 2 anni diventa partner di Motors Online","Davide Erma — titolare di Caraholics Srl (Lambrugo)","caraholics","64TpQwQVknQ"],
 ["«Inizialmente sembrava troppo bello per essere vero. Sono riuscito ad acquistare auto anche a 2.000&thinsp;€ in meno di quanto l'avrei pagata»","Erik Galdini — titolare di Galdini Auto (Bergamo)","galdini","opbwQkEbFKQ"],
 ["«Tramite le aste online avevo margini bassi e tempi di rotazione molto elevati. Motors Online è stata la soluzione»","Stefano Scarabelli — titolare di Supercar (Bologna)","scarabelli","9MnYfhlwIoM"],
 ["«Credevo fosse l'ennesima truffa online ma poi mi sono ricreduto vedendo le recensioni e chiamando i partner in prima persona»","Riccardo Frascoli — responsabile acquisti di Carprice (Gallarate)","carprice","nn5rWewMmrU"],
 ["+30.300&thinsp;€ di utile grazie a 12 auto acquistate nei primi 3 mesi di collaborazione","Fabrizio Falchi — titolare dell'autosalone Auto Meilogu (Sassari)","meilogu","0o76xJdVVTg"],
 ["Senza utilizzare Autoscout24 e Subito: 15 auto vendute in 2 mesi e +54.991,64&thinsp;€ di utile incassato","Fabrizio Piccinnu — titolare di Price Car (Olbia)","senza-portali","PXljPtJUXrU"],
 ["«25.880&thinsp;€ di utile aggiuntivo in 84 giorni attraverso le auto acquistate tramite Motors Online»","Gianluca — titolare dell'autosalone GG Auto (Torino)","ggauto","dbxM5MBi9RI"],
 ["«Oltre 20.000&thinsp;€ di profitto mensile aggiuntivo da quando collaboro con Motors Online»","Giovanni — responsabile usato dell'autosalone 2nd Chance Srl (Roma)","",""],
 ["+8.200&thinsp;€ di utile grazie a 2 vetture comprate e rivendute dopo 3 giorni dall'acquisto","Patrizio Mannino — responsabile usato di Roma Car Trade (Roma)","",""],
];

/* Recensioni scritte, copiate dal profilo reale (A&S Agency).
   [testo, nome, data] */
const REC_DEALER = [
 ["Azienda seria, il servizio funziona benissimo, i ragazzi sono tutti molto disponibili e fanno un gran lavoro per gestire tutti i potenziali clienti. Servizio raccomandato!!!","Riccardo Falchi","7 maggio 2026"],
 ["Ho iniziato da 30 giorni la mia esperienza con Motors Online e devo dire essere un servizio eccellente!! Molto bravi su tutte le linee! Complimenti e avanti così ragazzi!!","Matteo Ferraglio","23 dicembre 2026"],
];

const REC_PRIVATI = [
 ["È stata un'ottima esperienza!! Molto professionali e tutto molto chiaro. Manuel di Motors Online fin dalla prima telefonata mi ha spiegato tutto molto bene su come si effettuava la valutazione e la possibile vendita dell'auto.","Giampiero Sbrizzi","19 dicembre 2026"],
 ["Servizio veloce e nell'interesse delle parti. Tutto molto bene! Manuel di Motors Online e Luca di Milanicar. Grazie!","Stefania Porro","18 dicembre 2026"],
 ["Sono stato assistito in modo molto professionale ed educato. Volevo ringraziare soprattutto Manuel di Motors Online e Davide di Macciò Auto, per la loro disponibilità e professionalità.","Massimo Damonte","16 dicembre 2026"],
 ["Personale qualificato a svolgere la propria mansione: dopo aver compilato una scheda online sono stata contattata da Manuel che a sua volta mi ha messo in contatto con Davide. Rapporto qualità prezzo ottimo, complimenti a tutto lo staff.","Mirtyllina","7 dicembre 2026"],
 ["Ottimo servizio serio e competente, molto chiaro e preciso fin da subito rispettando le aspettative fino alla conclusione della vendita. Assolutamente consigliato.","Mirco Cadamuro","5 dicembre 2026"],
 ["Desidero fare i miei complimenti a tutto lo staff per l'eccellente servizio ricevuto. Si sono distinti per grande professionalità, cortesia e rapidità nel concludere la pratica. Un ringraziamento particolare a Manuel di Motors Online e Livio di Carboutique.","Luca Pibiri","25 novembre 2026"],
 ["Vorrei complimentarmi con Tommaso della rivendita auto. Professionale, gentile, disponibile. Mi ha fatto un'ottima offerta per il ritiro della mia auto, poi ho trovato addirittura una buona permuta.","Carlo Mussi","27 novembre 2026"],
 ["Finalmente persone oneste. Sono andato da Palermo fino ad Augusta ed ho trovato persone serissime, sia dall'approccio telefonico fino alla compravendita.","Giofia Landol","14 settembre 2026"],
];
