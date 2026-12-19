---
title: TennisTrackin
tagline: "Statistiche di una partita di tennis da un semplice video: rilevamento, tracciamento, eventi, statistiche."
status: wip
featured: true
order: 5
year: "2026"
stack: [Python, YOLO (Ultralytics), PyTorch, OpenCV, pandas, pytest]
links:
  repo: https://github.com/SDMM27/TennisTrackin
role: "Progettazione, visione artificiale, valutazione"
highlights:
  - "Fase 0 consegnata: rilevamento e tracciamento di giocatori e palla"
  - "6 decisioni di architettura documentate (ADR)"
  - "Ogni fase misurata sul dataset TenniSet"
  - "Circa 10 fotogrammi/s su CPU a 640 px"
goal: "Analizzare a posteriori il video di una partita (telecamera fissa, dal fondo del campo) per produrre statistiche — servizi, dritti, rovesci, lunghezza degli scambi, zone di impatto, punteggio — con un MVP onesto in cui ogni fase è misurata."
currentStage: "La fase 0 è consegnata — acquisizione video, rilevamento e tracciamento di giocatori e palla con YOLO, contratti dati validati. Le prime misure mostrano che un rilevatore generico individua correttamente la palla in meno del 2 % dei fotogrammi: il tracciamento della palla è quindi il prossimo cantiere."
next:
  - "Creare un dataset di riferimento su video amatoriali, con la posizione reale della palla annotata"
  - "Addestrare un tracciamento della palla affidabile (fine-tuning), con interpolazione dei buchi"
  - "Calibrare il campo (omografia) per ottenere una vista dall'alto"
  - "Rilevare i colpi e classificarli, poi contare i punti"
---

## Il problema

Le statistiche dettagliate del tennis sono riservate alle partite professionistiche dotate di sensori. Per un giocatore amatoriale, filmare la propria partita con un telefono appoggiato dietro il campo è alla portata di tutti, ma non esiste uno strumento semplice per trasformare quel video in numeri.

## Cosa ho costruito

Un pacchetto Python installabile, `tennisvision`, con un'interfaccia a riga di comando: `analyze` produce un video annotato, un file di tracce (`tracks.csv`) e un riepilogo (`summary.json`); `clip` estrae uno scambio; `validate` verifica gli output rispetto ai contratti dati; `models` gestisce la cache dei pesi. Gli output fanno riferimento a percorsi relativi, e l'elaborazione funziona offline una volta scaricati i modelli.

## Scelte tecniche

- **Decidere per iscritto.** Sei ADR fissano il perimetro della v1, l'elaborazione offline lato server, i limiti di una sola telecamera, le licenze. Non punto né al tempo reale né all'arbitraggio al centimetro.
- **Misurare rispetto a un riferimento.** Ogni fase della roadmap ha una metrica numerica calcolata sulle annotazioni del dataset TenniSet: rilevamento della palla, stabilità delle identità dei giocatori, istanti di impatto.
- **Contratti dati.** I file prodotti sono validati da uno schema, così una fase a valle non riceve un formato che è cambiato.
- **Test senza modello.** Un tracker fittizio permette di testare la pipeline senza scaricare pesi né eseguire YOLO.

## Cosa ne ho imparato

La prima misura è stata una lezione di umiltà: sullo scambio di test, la vera palla viene rilevata in meno del 2 % dei fotogrammi con un YOLO generico, e il tasso «grezzo» più lusinghiero ad alta risoluzione veniva quasi interamente da una ruota della telecamera immobile scambiata per una palla. Senza un riferimento annotato, un buon numero può essere un falso positivo. Da qui la decisione di iniziare costruendo il dataset di riferimento prima di ottimizzare qualsiasi cosa.
