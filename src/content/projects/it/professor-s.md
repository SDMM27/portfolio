---
title: Professor S
tagline: "Un gioco investigativo narrativo in 3D, atmosfera noir, nel porto immaginario di Hypotown nel 1952."
status: wip
featured: false
order: 8
year: "2026"
stack: [Unreal Engine 5, C++]
links: {}
role: "Game design, scrittura, programmazione"
highlights:
  - "Unreal Engine 5.8, modulo C++ dedicato"
  - "Gioco interamente bilingue FR/EN"
  - "Una bibbia dell'universo come fonte di verità"
  - "Primo caso giocabile in blockout"
goal: "Realizzare un gioco investigativo in cui si conducono interrogatori, si raccolgono indizi e si prendono decisioni, con un primo caso giocabile come demo."
currentStage: "Il progetto è in fase di progettazione e prototipazione. Universo, personaggi, luoghi e primo caso sono scritti. Su Unreal, il primo luogo esiste come blockout grigio, con un taccuino e due oggetti da esaminare."
next:
  - "Integrare gli indizi e gli interrogatori del primo caso"
  - "Rifinire il primo luogo oltre il blockout"
  - "Impostare la localizzazione FR/EN tramite identificatori"
---

## Il problema

Un gioco investigativo vive della coerenza del suo racconto: un indizio contraddetto da un altro dialogo rompe tutto. Prima di scrivere codice serve una fonte di verità per l'universo, i personaggi, i luoghi e ogni caso.

## Cosa ho costruito

Una bibbia dell'universo (regole di scrittura, meccaniche, arco narrativo globale, registro delle decisioni), schede dei personaggi e un registro dei luoghi, poi un primo caso scritto dall'inizio alla fine: verità, personaggi, indizi, interrogatori, scelte e finali. Sul fronte del motore, un progetto Unreal con un modulo C++ e un primo livello in blockout.

## Scelte tecniche

- **Testo versionato come riferimento.** I documenti di riferimento vivono nel repository, con un mirroring dai documenti di lavoro, così scrittura e integrazione restano sincronizzate.
- **Identificatori univoci** per ogni battuta di dialogo, indizio e documento, per localizzare in francese e in inglese senza ritocchi.
- **Regole di produzione esplicite.** Ogni indizio importante deve poter essere trovato per almeno due vie; tutto resta credibile nel 1952; la violenza resta fuori campo.

## Cosa ne ho imparato

È il progetto più lontano dall'IA, e quello che mi insegna a strutturare una grande quantità di contenuti: uno schema di identificatori, una fonte di verità e regole scritte valgono più della memoria.
