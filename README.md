# Il gioco delle doppie — per Andrea

Web app per imparare le doppie con l'orecchio: coppie minime (pala/palla) e parole lunghe, con audio registrati dalla voce di papà.

**Online:** https://ingsim10.github.io/gioco-doppie/ (GitHub Pages, repo `ingsim10/gioco-doppie`)
Dal telefono: aprire il link in Chrome → tre puntini → "Aggiungi a schermata Home".

## Stato (aggiornato al 05/07/2026)

- ✅ 5 livelli: 1 ascolta-e-scegli, 2 completa, 3 scrivi (coppie minime) · 4 completa, 5 scrivi (parole lunghe)
- ✅ Sblocco livelli con 8/10 — parole sbagliate tornano in coda — record per livello
- ✅ Regole mostrate dopo la risposta nei livelli 4-5 (-ZIONE, CQU, -AGGIO, parole trappola)
- ✅ 88 audio registrati e verificati (40 coppie + 48 parole lunghe)
- ✅ Online come PWA installabile

**Prossimo passo:** installare sul telefono di Andrea; lì riparte dal livello 1 (i progressi vivono in ogni dispositivo). La ripartita del livello 3 vale come verifica "a freddo".
Poi: osservare il quaderno di scuola nelle prossime settimane (il vero test).

## File

- `index.html` — il gioco
- `parole.js` — coppie minime + parole lunghe con template `pa(pp)aga(ll)o` e regole
- `registratore.html` — per registrare nuove parole (solo da PC, salva in `audio/` col nome giusto)
- `audio/*.webm` — le registrazioni
- `manifest.json`, `icon-*.png` — per l'installazione come app

## Come si aggiorna il gioco online

Modificare i file qui NON aggiorna il sito (stessa regola del Play Store). Serve:
`git add -A` → `git commit` → `git push` — lo fa Claude a fine sessione di lavoro.

## Idee future

- Parole nuove: aggiungerle in `parole.js`, registrarle, push
- Livello frasi/dettato
- Registro errori per vedere quali parole sbaglia di più
