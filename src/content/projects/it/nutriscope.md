---
title: NutriScope
tagline: "Un servizio di supporto alle scelte alimentari basato su Open Food Facts, progetto conduttore della mia formazione, realizzato in coppia."
status: wip
featured: false
order: 7
year: "2026"
stack: [Python, DuckDB, Parquet, PostgreSQL, SQL, pandas, pytest]
links:
  repo: https://github.com/SDMM27/NutriScope
role: "Pipeline dati e database PostgreSQL, in coppia con Clément Welsch"
highlights:
  - "1.273.539 prodotti conservati dopo la pulizia"
  - "5 tabelle caricate in PostgreSQL"
  - "Realizzato in coppia con Clément Welsch"
  - "Pulizia regola per regola, report prima/dopo"
goal: "Permettere di identificare un prodotto alimentare, spiegarne la qualità nutrizionale, proporre sostituti e rispondere alle domande dell'utente grazie a un assistente RAG."
currentStage: "La base dati è pronta — estrazione del perimetro Francia da Open Food Facts, pulizia, tabelle Parquet e caricamento in PostgreSQL. Il machine learning (classificazione di immagini, sostituzione) e il RAG sono le prossime fasi."
next:
  - "Analisi esplorativa e modelli di sostituzione dei prodotti"
  - "Classificazione di immagini per riconoscere un prodotto"
  - "Assistente conversazionale con un sistema RAG"
---

## Il problema

Un punteggio nutrizionale da solo non spiega perché un prodotto è buono o meno, né con cosa sostituirlo. Il progetto mira ad aiutare a scegliere, a partire dai dati aperti di Open Food Facts, il cui volume (oltre un milione di prodotti per la sola Francia) rende impraticabile un semplice file CSV.

## Cosa ho costruito

La pipeline dati: estrazione del perimetro Francia, pulizia e validazione, produzione di cinque tabelle in formato Parquet e caricamento in PostgreSQL. Nell'elaborazione completa sono state proiettate 1.273.567 righe francesi e 1.273.539 prodotti sono stati conservati dopo la pulizia.

## Scelte tecniche

- **DuckDB e Parquet** per lavorare su dati troppo voluminosi per la memoria.
- **Pulire regola per regola.** Un valore anomalo non è un motivo per eliminare tutto il prodotto: a seconda del caso si corregge, si rimuove solo il valore, si tiene il prodotto o lo si scarta. Un report prima/dopo ne documenta l'effetto.
- **Pulire una sola volta, su una base comune,** prima di creare i dataset, per evitare incoerenze tra le tabelle.
- **Un perimetro volutamente ristretto** a sei grandi reparti, validati sui dati reali.

## Cosa ne ho imparato

Lavorare in due su dati sporchi costringe a mettere per iscritto le decisioni: ogni regola di pulizia e ogni scelta di mappatura è documentata, il che permette di mettersi d'accordo e di rifare l'elaborazione in modo identico.
