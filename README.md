# Gestione Assegnazione Aziendale

Un'applicazione web per gestire l'assegnazione di beni aziendali ai dipendenti. L'applicazione permette di registrare, cercare, stampare e importare/esportare dati relativi all'assegnazione di dispositivi come notebook, smartphone, SIM e altri beni.

## Funzionalità principali

- **Inserimento dati**: Aggiungi nuove assegnazioni con dettagli completi sui beni assegnati
- **Ricerca avanzata**: Cerca assegnazioni per seriale, nome, provenienza e data
- **Filtri multipli**: Applica diversi filtri contemporaneamente per trovare rapidamente i dati
- **Esportazione CSV**: Esporta tutti i dati in formato CSV per backup o analisi
- **Importazione CSV**: Importa dati da file CSV per popolare rapidamente il database
- **Generazione PDF**: Crea documenti PDF per assegnazioni e restituzioni di beni
- **Interfaccia responsive**: Funziona perfettamente su dispositivi mobili e desktop
- **Tema scuro/ chiaro**: Modalità di visualizzazione a scelta

## Categorie supportate

- Notebook
- PC Fisso
- Monitor
- Smartphone
- SIM
- Accessori
- Altro

## Campi disponibili

Per ogni bene assegnato, è possibile registrare:
- Categoria e modello
- Numero di serie
- Stato (nuovo o riassegnato)
- Dati di fornitura (fornitore, numero fattura)
- Per smartphone: IMEI
- Per SIM: numero di telefono, operatore, PIN, PUK, ICCID, NMU
- Note aggiuntive

## Tecnologie utilizzate

- React
- TypeScript
- Tailwind CSS
- Framer Motion (animazioni)
- jsPDF e jspdf-autotable (generazione PDF)

## Installazione

1. Clona il repository
2. Installa le dipendenze con `npm install`
3. Avvia il server di sviluppo con `npm run dev`

## Licenza

Questo progetto è rilasciato con licenza MIT.