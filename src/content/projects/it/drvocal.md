---
title: Dr Vocal
tagline: "Un assistente vocale 100 % locale per controllare con la voce Spotify, Discord e le proprie note, senza uscire dalla partita."
status: wip
featured: true
order: 6
year: "2026"
stack: [Python, faster-whisper, openWakeWord, Piper, Silero VAD, Spotify API, discord.py, uv, pytest]
links:
  repo: https://github.com/SDMM27/DrVocal
role: "Progettazione, sviluppo, misurazioni"
highlights:
  - "53 commit"
  - "Attivazione, trascrizione e voce: tutto in locale"
  - "0,25 % di CPU in standby (misura su 10 min di audio silenzioso)"
  - "Nessuna azione distruttiva nel catalogo"
goal: "Controllare il PC con la voce durante una partita, in francese e senza alt-tab — musica, canale vocale, note, sessioni Claude Code — con un assistente che non pesa sul gioco, non si attiva per errore e non può cancellare nulla."
currentStage: "Le funzioni di base esistono (Spotify, bot Discord, note, sessioni Claude Code facoltative) e la parola di attivazione è stata addestrata e poi misurata con una voce reale. Oggi lo strumento serve un solo utente, con un'installazione ancora manuale (configurazione e voce da scaricare). Le misure in una vera situazione di gioco restano da fare."
next:
  - "Misurare lo standby e le false attivazioni durante una vera partita con Discord"
  - "Rendere possibile l'installazione senza file di configurazione"
  - "Capire meglio ogni utente nonostante il rumore del gioco"
  - "Semplificare l'aggiunta di nuove azioni"
---

## Il problema

In piena partita, cambiare musica o silenziare il microfono costringe a uscire dal gioco, e gli assistenti vocali di largo consumo inviano l'audio nel cloud, si attivano per errore e consumano risorse. Volevo un assistente che restasse discreto, funzionasse in locale e di cui si potesse elencare con precisione cosa ha il diritto di fare.

## Cosa ho costruito

Un assistente per Windows 11 che ascolta in standby, si attiva tenendo premuto un tasto o con una parola di attivazione, trascrive la frase, la capisce ed esegue un'azione: avviare un brano, un album o una playlist Spotify, scrivere in un canale Discord o spostarsi in un canale vocale tramite un bot personale, dettare una nota in un nuovo file datato, o avviare una sessione Claude Code in background.

## Scelte tecniche

- **Locale per impostazione predefinita.** Attivazione (openWakeWord), rilevamento della fine della frase (Silero), trascrizione (faster-whisper) e voce (Piper) girano sulla macchina. Solo le azioni Spotify, Discord e Claude Code passano dalla rete, e solo dopo un'attivazione.
- **Comprensione a regole, non con un LLM.** L'assistente non conversa: associa la frase a un'azione di un catalogo chiuso. È prevedibile, veloce e senza rete. Gli scambi aperti passano da Claude Code.
- **Un catalogo chiuso, per scelta.** Né cancellazione di file né chiusura di applicazioni: queste azioni non esistono. Una nota non sovrascrive mai una nota esistente.
- **Prudenza verso gli anti-cheat.** La simulazione dei tasti è disattivata di default, perché inviare tasti mentre un gioco è in primo piano può essere visto come automazione. Un documento spiega il rischio.
- **Obiettivi numerici e un punto di controllo.** Meno del 2 % di CPU in standby, meno di 300 MB di RAM, meno di una falsa attivazione all'ora. Se openWakeWord non li rispetta, il piano prevede un altro motore e poi un tasto da tenere premuto.

## Cosa ne ho imparato

Fissare i numeri da raggiungere prima di scrivere l'attivazione mi ha costretto a misurare, anche su casi semplici: in standby su un flusso silenzioso, l'assistente si mantiene allo 0,25 % di CPU e 213 MB di RAM, senza false attivazioni, per 10 minuti. È un inizio, non una prova: il vero banco di prova è una partita con amici che parlano su Discord.
