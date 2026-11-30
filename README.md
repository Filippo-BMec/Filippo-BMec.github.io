# Filippo-BMec.github.io

Sito personale accademico di **Filippo Berti Mecocci**, ora organizzato in modalità **multipagina**.

## Struttura del progetto

- `index.html`: home page con profilo, interessi di ricerca, ricerca in evidenza, news e attività didattiche (sezione Teaching).
- `research.html`: pubblicazioni, working papers (con lo stato accanto a ogni lavoro), tesi e altre pubblicazioni.
- `CV.pdf`: versione del curriculum pubblicata e collegata dalla home page.
- `update_cv.sh`: compila il repository LaTeX adiacente e aggiorna `CV.pdf`.
- `style.css`: stile globale del sito (layout, tipografia, responsive, temi).
- `site.js`: logica client-side (tema, toggle abstract, back-to-top).
- `papers.html`, `projects.html`, `work-in-progress.html`: redirect verso `research.html` mantenuti per compatibilità con i vecchi URL.
- `about.html`, `teaching.html`: redirect verso la home (`index.html` e `index.html#teaching`).

## Funzionalità principali

- Layout responsive desktop/mobile.
- Tema chiaro/scuro con salvataggio preferenza (`localStorage`); in assenza di preferenza segue il tema del sistema.
- Pulsante `Back to top` visibile durante lo scroll.
- Pulsanti `Show Abstract / Hide Abstract` nelle pagine con pubblicazioni.
- Navbar condivisa su tutte le pagine.

## Avvio in locale

1. Apri la cartella del progetto.
2. Avvia un server statico, ad esempio:

```bash
python3 -m http.server 8000
```

3. Visita `http://localhost:8000`.

In alternativa, puoi aprire direttamente `index.html`, ma con server locale il comportamento è più affidabile.

## Aggiornamento del CV

Il sorgente LaTeX del curriculum è conservato nel repository Overleaf clonato nella cartella adiacente:

```text
Website/
├── CV/
│   ├── main.tex
│   ├── ENTRY.tex
│   └── main.pdf
└── Filippo-BMec.github.io/
    ├── CV.pdf
    └── index.html
```

La home page collega il file `CV.pdf` presente nel repository del sito. Per copiare il `main.pdf` più recente senza pubblicarlo, esegui:

```bash
./update_cv.sh
```

Lo script:

1. copia `../CV/main.pdf` nel sito come `CV.pdf`;
2. verifica che i due PDF coincidano;
3. aggiorna il parametro di versione dei link al CV nelle due pagine principali (`index.html` e `research.html`), evitando che il browser mostri una vecchia copia in cache.

Con `--publish` lo script aggiunge al commit anche le due pagine HTML principali: se contengono altre modifiche non ancora committate, conviene committarle prima.

Per compilare prima i sorgenti LaTeX:

```bash
./update_cv.sh --compile
```

Per copiare, committare e pubblicare automaticamente il CV sul sito:

```bash
./update_cv.sh --publish
```

Il repository `CV` usa `.githooks/post-merge`: dopo ogni `git pull`, il nuovo `main.pdf` viene copiato e pubblicato automaticamente. Questa automazione richiede che `core.hooksPath` sia configurato su `.githooks`.

Lo script risolve automaticamente i percorsi dei due repository. Eseguilo dalla cartella del sito come mostrato sopra, oppure richiamalo tramite il suo percorso completo. Prima del deploy, verifica lo stato di entrambi i repository:

```bash
git -C ../CV status
git status
```

Una volta pubblicato su GitHub Pages, il curriculum è disponibile all'indirizzo:

```text
https://filippo-bmec.github.io/CV.pdf
```

## Deploy

Il sito è pensato per GitHub Pages.  
Per pubblicare gli aggiornamenti:

1. Aggiorna il repository `../CV` e, quando necessario, i contenuti HTML usando `../CV/ENTRY.tex` come riferimento.
2. Esegui `./update_cv.sh --publish`, oppure usa `git pull` nel repository CV se l'hook automatico è configurato.
3. Controlla separatamente lo stato dei repository `CV` e `Filippo-BMec.github.io`.
4. Esegui commit e push nel repository CV per sincronizzare Overleaf.
5. Esegui commit e push nel repository del sito per pubblicare GitHub Pages.
