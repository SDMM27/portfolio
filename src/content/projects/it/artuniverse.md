---
title: ArtUniverse
tagline: "Lo Shazam della pittura — fotografa un quadro, l'app lo riconosce, lo racconta e consiglia altre opere."
status: wip
featured: true
order: 4
year: "2026"
stack: [Expo, React Native, TypeScript, CLIP (Transformers.js), PostgreSQL, pgvector, Wikidata, Vercel]
links: {}
role: "Progettazione, app mobile, backend, importazione del catalogo"
highlights:
  - "71 commit"
  - "Embedding CLIP a 512 dimensioni"
  - "61 test lato server, 25 lato mobile (revisione del 5 novembre)"
  - "Catena completa foto → scheda già funzionante"
goal: "Fotografare un quadro al museo o altrove, farlo riconoscere in modo affidabile, poi ottenerne la storia (artista, contesto, tecnica) con informazioni esatte e con fonti, e opere simili da scoprire."
currentStage: "La catena end-to-end funziona (foto, ritaglio, impronta visiva, ricerca per similarità, scheda, collezione locale), ma il riconoscimento non è ancora misurato e il catalogo delle opere non è ancora curato. Una revisione del progetto ha fissato il piano di miglioramento."
next:
  - "Costruire un banco di valutazione per misurare il riconoscimento invece di stimarlo a occhio"
  - "Curare il catalogo (opere davvero presenti nei musei) e gestire licenze e diritti sulle immagini"
  - "Rendere affidabile la decisione «trovato / approssimativo / sconosciuto»"
  - "Arricchire i racconti delle opere e citarne le fonti"
---

## Il problema

Davanti a un quadro al museo, si vorrebbe sapere cosa si sta guardando senza cercare la targhetta. Le app di riconoscimento dell'arte esistono, ma spesso si appoggiano ad API di terze parti a pagamento o danno informazioni senza fonte. Voglio un riconoscimento che controllo dall'inizio alla fine, e racconti di cui si possa verificare l'origine.

## Cosa ho costruito

Un'app mobile Expo con quattro schede (Home, Scanner, Collezione, Scopri) e un backend che riceve una foto, ne calcola l'impronta visiva, cerca l'opera più vicina in un catalogo e restituisce i suoi metadati con un testo sull'opera. La collezione dell'utente è salvata in locale sul dispositivo. Il catalogo è costruito offline tramite lotti di importazione da Wikidata.

## Scelte tecniche

- **Un motore di riconoscimento fatto in casa.** Un modello CLIP eseguito lato server (ONNX tramite Transformers.js) trasforma ogni immagine in un vettore a 512 dimensioni; PostgreSQL con pgvector trova le opere vicine. Nessuna API di riconoscimento a pagamento, quindi nessun costo per immagine.
- **Un ritaglio prima dell'invio.** L'app guida l'inquadratura del quadro e ritaglia la foto, e il server prova anche diversi ritagli candidati per recuperare confidenza quando lo sfondo disturba.
- **Uno stato del risultato su tre livelli** (trovato, approssimativo, nessuno) invece di un sì/no, per non affermare il falso.
- **Un catalogo costruito per lotti.** L'importazione da Wikidata è pianificata e riprendibile, invece di un grosso script lanciato una volta sola.

## Cosa ne ho imparato

La cosa più utile è stata la revisione critica del progetto: mostra che «funziona nella demo» non vuol dire «è affidabile». Finché il riconoscimento non è misurato su un set di valutazione e le licenze di testi e immagini non sono gestite, l'app non è pronta per essere testata da altri. Per questo qui è presentata come un cantiere aperto, non come un prodotto.
