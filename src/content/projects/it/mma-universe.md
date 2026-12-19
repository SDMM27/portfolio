---
title: MMA Universe
tagline: "Una piattaforma MMA in lingua francese che pubblica una propria classifica calcolata, il FightScore."
status: live
featured: true
order: 2
year: "2024"
stack: [Next.js 14, TypeScript, PostgreSQL (Neon), Expo, Playwright, GitHub Actions, Clerk]
links:
  live: https://mma-universe.vercel.app
  repo: https://github.com/SDMM27/MMAUniverse
role: "Progettazione, scraping, modello di valutazione, sito e app mobile"
highlights:
  - "389 commit"
  - "13 organizzazioni seguite"
  - "1.468 incontri di test mai visti dal modello"
  - "Valutazione in TypeScript, senza librerie di ML"
---

## Il problema

Le notizie e i risultati MMA in francese sono sparsi, e le classifiche esistenti sono ufficiali (quindi discutibili) oppure basate su votazioni. Volevo un punteggio dei lottatori calcolato dalle statistiche reali di ogni incontro, senza opinioni editoriali, e pubblicarlo su un sito completo: card, risultati, schede dei lottatori, notizie.

## Cosa ho costruito

- Un sito Next.js: eventi, schede dei lottatori con record e curva del punteggio, classifiche per categoria e pound-for-pound, simulatore di incontro, notizie da feed RSS, pronostici con account utente.
- Un'app mobile Expo che usa le route API del sito.
- Una pipeline di raccolta dati su GitHub Actions: sincronizzazione quotidiana, passaggi ogni 30 minuti nelle serate di evento, ricalcolo della classifica ogni lunedì, notizie ogni 2 ore.
- Il **FightScore**, un motore di valutazione scritto interamente in TypeScript.

## Scelte tecniche

- **Scraping in due tempi.** Ogni scraper scrive prima un file JSON, poi un passaggio separato carica quel file in Postgres. Una sincronizzazione si può ripetere senza nuove richieste di rete, e ogni aggiornamento lascia una traccia nella cronologia git.
- **Playwright solo dove serve.** UFCStats è protetto da una verifica JavaScript: lì uso un browser headless con un contesto riutilizzato per tutto il crawl. Per il resto bastano `axios` e `cheerio`, con richieste distanziate.
- **Parser testati su HTML reale.** Le pagine sono salvate come fixture: se una fonte cambia struttura, fallisce un test invece di corrompere il database in silenzio.
- **Un punteggio in quattro passaggi.** (1) Un punteggio di dominio per ogni vittoria, che conta i round vinti tanto quanto la finalizzazione. (2) Un rating Glicko unico su tutta la carriera, con un'incertezza che cresce durante l'inattività. (3) Un profilo di stile. (4) Una probabilità di vittoria tramite regressione logistica scritta a mano (discesa del gradiente) su 15 differenze tra due lottatori.
- **Niente k-means per gli stili.** La mia prima versione li usava; i cluster cambiavano da un ricalcolo all'altro, quindi le etichette non erano affidabili. Sono passato a regole confrontate con la categoria di peso.

## Validazione

I parametri sono calibrati sugli incontri precedenti a marzo 2023, poi valutati sui 1.468 incontri successivi, che il modello non ha mai visto: circa il 57 % di previsioni corrette con il solo rating di carriera, circa il 58 % con la regressione logistica, contro il 50 % del caso. È un risultato modesto, ed è normale per uno sport così incerto. La pagina di metodologia del sito lo dice chiaramente.

## Cosa ne ho imparato

Un modello vale solo se è misurato: separare addestramento e test e pubblicare cifre oneste, anche poco lusinghiere, mi ha insegnato più di qualsiasi guadagno di precisione. Ho anche capito che la parte difficile di un progetto di dati non è il modello, ma riconciliare le fonti (nomi con accenti, soprannomi, traslitterazioni tra Sherdog, UFCStats e ufc.com).
