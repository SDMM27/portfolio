---
title: DailyLingua
tagline: "Missioni linguistiche quotidiane a partire da contenuti autentici. DailyLingua si può già provare, e il rifacimento in corso introdurrà un nuovo sistema di apprendimento per tutti i livelli."
status: live
featured: true
order: 3
year: "2026"
stack: [Next.js 16, React 19, TypeScript, Supabase, PostgreSQL, Tailwind CSS 4, Claude API, Vitest, Playwright]
links:
  live: https://dailylingua-ashen.vercel.app
  repo: https://github.com/SDMM27/DailyLingua
role: "Progettazione, sviluppo, database, CI"
highlights:
  - "127 commit"
  - "19 lingue disponibili"
  - "40 fonti di contenuti autentici"
  - "Test unitari, pgTAP ed end-to-end su iPhone simulato"
---

## Il problema

Hai provato Duolingo e hai l'impressione di non fare più progressi? Succede. È per te che ho creato DailyLingua!

Le app per le lingue si basano spesso su frasi costruite a tavolino. Imparare da contenuti reali (articoli di giornale, feed di siti) è più motivante, ma richiede ogni giorno di scegliere, adattare e trasformare quei contenuti in esercizi. Volevo automatizzare questa preparazione senza perdere il controllo su ciò che l'app mostra.

## Cosa ho costruito

Una web app pensata prima di tutto per il telefono e installabile (PWA). Alla prima apertura della giornata **la missione viene preparata**: scelta di un contenuto per ciascuna lingua dell'utente, poi esercizi scritti da un modello Claude a partire da quel contenuto. Intorno: un vocabolario personale, ripassi distanziati, monitoraggio della missione, cronologia e preferenze, salvati per utente.

Due attività pianificate fanno girare il meccanismo: la raccolta dei feed ogni 6 ore e la preparazione oraria delle missioni per gli utenti il cui orario di generazione è passato.

## Scelte tecniche

- **Supabase con RLS.** Ogni utente vede solo i propri dati, garantito da policy a livello di database, verificate da test SQL pgTAP anziché date per scontate.
- **La generazione con IA dietro un'interfaccia.** Claude (modello Haiku) è collegato dietro `ExerciseGenerator`, con un generatore di riserva deterministico senza IA. Se l'API fallisce, la missione esiste comunque; e i test non hanno bisogno di alcuna chiamata di rete.
- **Contenuti con fonte e verificati.** Un catalogo di 40 fonti con la loro licenza, e un comando che verifica feed, link e pagine delle condizioni senza toccare il database.
- **Zod ai confini.** Dati esterni e moduli sono validati in ingresso, il resto del codice lavora su tipi affidabili.
- **Una CI che somiglia alla produzione.** Typecheck, lint, test unitari e di integrazione, pgTAP, percorsi end-to-end con WebKit su iPhone 13 e uno smoke test dopo ogni deploy.
- **Il peso prima di tutto.** Per il mobile testo una build di produzione: circa 175 KB di JavaScript contro oltre 3 MB in modalità sviluppo.

## Cosa ne ho imparato

Il valore di un prodotto basato su un LLM dipende soprattutto da ciò che lo circonda: l'interfaccia che permette di sostituirlo, il ripiego quando fallisce, i test che non ne dipendono. Ho anche imparato a trattare il database come codice: migrazioni versionate, policy testate, tipi generati.

*Nota: la versione pubblicata richiede la creazione di un account.*
