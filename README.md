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

### Prerequisiti

Prima di installare l'applicazione, assicurati di avere Node.js e npm installati sul tuo sistema.

#### Per Windows:
1. Scarica Node.js dal sito ufficiale: https://nodejs.org
2. Esegui il file di installazione (.msi) e segui le istruzioni del wizard
3. Durante l'installazione, assicurati di selezionare l'opzione per installare anche npm
4. Riavvia il terminale o PowerShell dopo l'installazione

#### Per Linux (Ubuntu/Debian):
```bash
# Aggiorna i pacchetti
sudo apt update

# Installa Node.js e npm
sudo apt install nodejs npm

# Verifica le installazioni
node --version
npm --version
```

Oppure puoi usare Node Version Manager (nvm) per una gestione più flessibile:

```bash
# Installa nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Riavvia il terminale, poi installa Node.js
nvm install node
```

### Installazione dell'applicazione

1. Clona il repository:
```bash
git clone https://github.com/tuo-username/gestione-assegnazione-aziendale.git
cd gestione-assegnazione-aziendale
```

2. Installa le dipendenze:
```bash
npm install
```

3. Avvia il server di sviluppo:
```bash
npm run dev
```

4. Apri il browser e vai a:
```
http://localhost:5173
```

## Licenza

Questo progetto è rilasciato con licenza MIT.