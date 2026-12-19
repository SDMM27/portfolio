---
title: GeoGame
tagline: "Minigiochi di geografia per web e mobile, con sfida quotidiana e stanze multigiocatore."
status: live
featured: true
order: 1
year: "2023"
stack: [React 18, Vite, Leaflet, i18next, Firebase, Firestore, Vercel, Expo, GitHub Actions]
links:
  live: https://geo-game.app/
  repo: https://github.com/SDMM27/GeoGame
role: "Progettazione, sviluppo, messa in produzione"
highlights:
  - "883 commit"
  - "9 lingue"
  - "Sito, app Expo e API in un unico repository"
  - "Regole Firestore testate sull'emulatore"
---

## Il problema

Di quiz di geografia ce ne sono a decine, ma la maggior parte è un modulo con un campo di testo oppure una mappa senza posta in gioco. Volevo un gioco in cui si colloca davvero un paese sulla mappa, ci si può sfidare con gli amici, e che funzioni altrettanto bene nel browser e sul telefono.

## Cosa ho costruito

Un sito (trovare un paese sulla mappa, quiz, bandiere, capitali, confini, classifiche dei paesi), una modalità Ascesa, una sfida quotidiana e stanze multigiocatore con inviti. Tutto sta in un unico repository: il sito, l'app mobile e le funzioni server.

Intorno al gioco c'è quello che un vero prodotto richiede: account, amici, notifiche push, eliminazione dell'account con cancellazione di tutti i dati associati e una politica di conservazione (stanze e inviti scaduti eliminati ogni giorno da un cron).

## Scelte tecniche

- **Un nucleo di gioco condiviso.** La logica (hook e utility) vive in `src/` e l'app Expo la riutilizza tramite alias Metro. Le regole del gioco sono scritte una sola volta, così sito e mobile non divergono.
- **Firestore protetto da regole, non dalla fiducia.** I punteggi hanno un tetto nelle regole di sicurezza. Questi limiti sono generati da uno script a partire dal codice e dai dati, e la CI fallisce se le tabelle delle regole si discostano dal codice. Regole e API sono testate contro gli emulatori Firebase.
- **Funzioni Vercel per tutto ciò che richiede un segreto.** Notifiche push, promemoria quotidiano, eliminazione dell'account: tutto ciò che richiede diritti di amministrazione passa da `firebase-admin` lato server, con token Firebase verificato.
- **Nove lingue, due nel bundle.** Francese e inglese sono inclusi, le altre sette vengono caricate su richiesta per non appesantire il primo caricamento.
- **Leaflet invece di un motore pesante.** La mappa è il cuore dell'esperienza; Leaflet basta e resta leggero.

## Cosa ne ho imparato

La parte più formativa non è il gioco, è la durata: 883 commit in diversi anni mi hanno insegnato a mantenere il codice leggibile mentre un progetto cresce, a scrivere i test nel posto giusto (le regole di sicurezza e l'API, dove un errore costa caro) e a far convivere web e mobile senza duplicarli.
