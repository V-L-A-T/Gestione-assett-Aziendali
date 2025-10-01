# 🏢 Gestione Assegnazione Aziendale v2.1

**Sistema completo per la gestione delle assegnazioni di beni aziendali con numerazione manuale e template PDF personalizzabili**

> 🚀 **Ultima versione 2.1** - Campo protocollo manuale, template avanzati, debug completo

## ✨ Novità Versione 2.1

### 🔢 **Sistema Protocollo Manuale**
- **Campo "Prot" personalizzabile**: Inserisci manualmente il numero protocollo (max 8 caratteri)
- **Anno automatico**: Il sistema aggiunge automaticamente `/YY` basato sulla data selezionata
- **Formato finale**: Esempio `256/25` se inserisci "256" e data 2025
- **Tag #Prot disponibile**: Utilizzabile in tutti i template PDF

### 🛠️ **Miglioramenti Sistema PDF**
- **Template corretto**: Oggetto include automaticamente il campo `#Prot`
- **Elenco beni formattato**: Niente più virgole multiple, formattazione HTML pulita
- **Debug completo**: Log dettagliati per troubleshooting
- **Fallback automatico**: Scarica HTML se popup bloccati

### 🔧 **Debug e Affidabilità**
- **Sistema logging avanzato**: Tracciamento completo generazione PDF
- **Gestione errori robusta**: Fallback automatici per tutti i problemi
- **Compatibilità browser**: Funziona su tutti i browser moderni

---

## 🚀 Funzionalità Principali

### 📝 **Gestione Assegnazioni**
- **Campo protocollo manuale**: Inserisci il numero desiderato (max 8 caratteri) + anno automatico
- **Multi-beni**: Gestione di più beni per singola assegnazione
- **Campi dinamici**: Campi specifici per categoria (IMEI per smartphone, dati SIM, etc.)
- **Dati completi**: Nome, cognome, C/F, sede, area, note

### 🔍 **Ricerca e Filtri Avanzati**
- **Ricerca globale**: Cerca in tutti i campi contemporaneamente
- **Filtri specifici**: Seriale, nome, provenienza, data
- **Risultati istantanei**: Filtri applicati in tempo reale
- **Vista espandibile**: Dettagli completi o vista compatta

### 📄 **Sistema PDF Professionale**
- **Template HTML personalizzabili**: Crea documenti con HTML, CSS, tabelle
- **Selezione template multipli**: Dropdown per scegliere il template per ogni documento
- **Tag dinamici completi**: 25+ tag per personalizzazione totale
- **Gestione beni multipli**: Tag speciali `#Elenco_Beni` e `#Tabella_Beni`
- **Preview template**: Anteprima in tempo reale delle modifiche

### ⚙️ **Configurazione Enterprise**
- **Gestione template avanzata**: Salva, carica, esporta, importa template
- **Database multipli**: MySQL, PostgreSQL, SQL Server, JSON
- **Backup completo**: Esportazione/importazione dati e configurazioni
- **Accesso protetto**: Password admin per configurazioni sensibili

### 💻 **Esperienza Utente Premium**
- **Interfaccia responsive**: Perfetta su desktop, tablet, smartphone
- **Tema scuro/chiaro**: Modalità automatica o manuale
- **Animazioni fluide**: Transizioni moderne con Framer Motion
- **Performance ottimizzate**: Caricamento veloce e reattività

---

## 📋 Categorie e Campi Supportati

### 🏷️ **Categorie Dispositivi**
- 💻 **Notebook** - Portatili aziendali
- 🖥️ **PC Fisso** - Postazioni fisse
- 🖥️ **Monitor** - Schermi e display
- 📱 **Smartphone** - Dispositivi mobili
- 📞 **SIM** - Schede telefoniche
- 🔌 **Accessori** - Periferiche varie
- 📦 **Altro** - Categoria personalizzabile

### 📝 **Campi per ogni Bene**
- **Dati base**: Categoria, modello, seriale, descrizione
- **Stato**: Nuovo o riassegnato con provenienza
- **Fornitura**: Fornitore, numero fattura (per beni nuovi)
- **Smartphone**: IMEI 1, IMEI 2
- **SIM**: Numero telefono, operatore, PIN, PUK, ICCID, NMU
- **Note**: Campo libero per informazioni aggiuntive

---

## 🏷️ Tag Completi per Template PDF

### 👤 **Dati Dipendente**
- `#Nome_Dipendente` - Nome completo
- `#Nome` - Solo nome
- `#Cognome` - Solo cognome  
- `#C/F` - Codice fiscale

### 🏢 **Dati Aziendali**
- `#Sede` - Sede di lavoro
- `#Area` - Area/dipartimento
- `#Prot` - Numero protocollo (es. 256/25)
- `#Numero_Richiesta` - Stesso di #Prot (retrocompatibilità)
- `#Data_Assegnazione` - Data formattata

### 📦 **Gestione Beni Multipli**
- `#Elenco_Beni` - Lista HTML dettagliata di tutti i beni
- `#Tabella_Beni` - Tabella riassuntiva di tutti i beni

### 🔧 **Dati Singolo Bene** (primo bene)
- `#Categoria` - Tipo dispositivo
- `#Modello` - Modello del bene
- `#Seriale` - Numero di serie
- `#M/T` - Campo generico
- `#Descrizione` - Descrizione dettagliata

### 📱 **Dati Smartphone**
- `#IMEI 1` - Primo IMEI
- `#IMEI 2` - Secondo IMEI

### 📞 **Dati SIM**
- `#Numero di Telefono` - Numero della SIM
- `#Operatore` - Gestore telefonico
- `#PIN` - Codice PIN
- `#PUK` - Codice PUK
- `#ICCID` - Identificativo SIM
- `#NMU` - Network Management Unit

### 🏭 **Dati Fornitura**
- `#Fornitore` - Azienda fornitrice
- `#Numero_Fattura` - Riferimento fattura

---

## 📖 Guida Completa all'Uso

### 1️⃣ **Inserimento Nuova Assegnazione**

#### **Sezione 1: Informazioni Richiesta**
1. **Campo "Prot"**: Inserisci il numero desiderato (max 8 caratteri)
   - Esempio: Se inserisci `256` e selezioni data 2025 → Risultato: `256/25`
2. **Data**: Seleziona la data dell'assegnazione
3. **Dati dipendente**: Nome, cognome, codice fiscale
4. **Ubicazione**: Sede e area di lavoro
5. **Note**: Informazioni aggiuntive opzionali

#### **Sezione 2: Beni Assegnati**
1. **Primo bene**: Compila categoria, modello, seriale
2. **Campi dinamici**: Appaiono automaticamente in base alla categoria
3. **Beni aggiuntivi**: Clicca "Aggiungi Altro Bene" per dispositivi multipli
4. **Stato beni**: Nuovo (con dati fornitura) o Riassegnato (con provenienza)

### 2️⃣ **Gestione Template PDF**

#### **Accesso Configurazioni**
1. Clicca sull'icona ⚙️ nell'intestazione
2. Inserisci password: `admin123`
3. Vai alla sezione "Template PDF"

#### **Creazione Template**
1. **Nuovo template**: Clicca "Nuovo Template"
2. **Editor HTML**: Usa HTML completo con CSS inline
3. **Tag dinamici**: Inserisci i tag disponibili
4. **Preview**: Controlla l'anteprima in tempo reale
5. **Salva**: Dai un nome descrittivo al template

#### **Template di Esempio**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .beni-box { border: 1px solid #ddd; padding: 15px; margin: 10px 0; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    </style>
</head>
<body>
    <div class="header">
        <h2>Assegnazione Beni Aziendali</h2>
        <p><strong>Protocollo: #Prot</strong></p>
    </div>
    
    <p>Gentile <strong>#Nome_Dipendente</strong>,</p>
    <p>Le vengono assegnati i seguenti beni:</p>
    
    #Tabella_Beni
    
    <p>Sede: <strong>#Sede</strong> | Area: <strong>#Area</strong></p>
    <p>Data: <strong>#Data_Assegnazione</strong></p>
    
    <div style="margin-top: 50px;">
        <p>Cordiali saluti</p>
        <p>_________________________</p>
        <p>Ufficio IT</p>
    </div>
</body>
</html>
```

### 3️⃣ **Generazione PDF**

#### **Da Lista Assegnazioni**
1. **Trova l'assegnazione**: Usa ricerca o scroll
2. **Espandi dettagli**: Clicca sulla freccia per vedere tutti i beni
3. **PDF Assegnazione**: Clicca sul dropdown
4. **Scegli template**: "Template Predefinito" o uno salvato
5. **Documento generato**: Si apre automaticamente per stampa

#### **Debug e Troubleshooting**
- **Apri Console**: F12 → Console per vedere i log
- **Log dettagliati**: Ogni passaggio è tracciato
- **Popup bloccato?**: Il file HTML viene scaricato automaticamente
- **Template problematico?**: Controlla la sintassi HTML nell'editor

### 4️⃣ **Ricerca e Filtri**

#### **Ricerca Rapida**
1. **Bottone "Cerca Dati"**: Sotto il form inserimento
2. **Ricerca globale**: Cerca in tutti i campi
3. **Filtri specifici**: Seriale, nome, provenienza, data
4. **Reset**: Cancella i filtri per vedere tutto

#### **Filtri Avanzati**
- **Per seriale**: Trova dispositivi specifici
- **Per nome**: Cerca assegnazioni di un dipendente
- **Per data**: Filtra per periodo
- **Per provenienza**: Trova beni riassegnati

---

## 🚀 Installazione Rapida

### 🐧 **Linux (Automatica)**
```bash
# Scarica e rendi eseguibile
chmod +x deploy-installer.sh

# Esegui installazione interattiva
./deploy-installer.sh
```

**Opzioni disponibili:**
1. **Standard** - Installazione locale con PM2
2. **Docker** - Container con Docker Compose
3. **Database Esterno** - Con MySQL/PostgreSQL
4. **Completa** - Tutte le opzioni insieme

### 🪟 **Windows (Automatica)**
```cmd
REM Esegui come Amministratore
install-windows.bat
```

**Cosa fa l'installer:**
- Installa Node.js, Git, dipendenze
- Configura servizio Windows con PM2
- Crea collegamenti desktop
- Configura firewall automaticamente

### 📦 **Installazione Manuale**

#### **Prerequisiti**
- **Node.js** 18+ e npm
- **Git** per clonazione repository

#### **Passi**
```bash
# 1. Clona repository
git clone https://github.com/V-L-A-T/Gestione-assett-main.git
cd Gestione-assett-main

# 2. Installa dipendenze
npm install

# 3. Build per produzione
npm run build

# 4. Avvia server
npm run preview
```

---

## 🌐 Accesso dopo Installazione

### 📍 **URL di Accesso**
- **Locale**: http://localhost:4173
- **Rete locale**: http://[IP-SERVER]:4173
- **Docker**: http://localhost:8080

### 🔑 **Credenziali**
- **Configurazioni**: Password `admin123`
- **Template**: Accesso libero dalla pagina impostazioni

### 🎯 **Collegamenti Windows**
- **Desktop**: "Avvia Gestione Assett.bat"
- **Browser**: "Apri Gestione Assett.bat"

---

## 💾 Backup e Manutenzione

### 📥 **Backup Dati**
1. **Export CSV**: Pulsante nell'interfaccia principale
2. **Export template**: Dalle impostazioni → "Esporta Template"
3. **Backup localStorage**: Copia cartella browser data

### 📤 **Ripristino Dati**
1. **Import CSV**: Carica file da interfaccia
2. **Import template**: Dalle impostazioni → "Importa Template"
3. **Migrazione**: Esporta da vecchia versione, importa in nuova

### 🔄 **Aggiornamenti**
```bash
# Entra nella cartella progetto
cd Gestione-assett-main

# Aggiorna codice
git pull origin main

# Aggiorna dipendenze
npm install

# Rebuild applicazione
npm run build

# Riavvia servizio (se sistemd)
sudo systemctl restart gestione-assett
```

---

## 🗄️ Database Supportati

### 🏠 **Locale (Default)**
- **Tipo**: Browser localStorage
- **Configurazione**: Nessuna
- **Pros**: Zero setup, veloce
- **Cons**: Solo locale, limitato

### 🐬 **MySQL**
- **Setup**: Configura connection string nelle impostazioni
- **Pros**: Robusto, scalabile, enterprise
- **Cons**: Richiede server separato

### 🐘 **PostgreSQL**
- **Setup**: Configura connection string nelle impostazioni
- **Pros**: Features avanzate, performance
- **Cons**: Più complesso da configurare

### 🏢 **SQL Server**
- **Setup**: Configura connection string nelle impostazioni
- **Pros**: Integrazione Microsoft, enterprise
- **Cons**: Licenze costose

### 📄 **JSON File**
- **Setup**: Specifica percorso file nelle impostazioni
- **Pros**: Semplice, portabile, human-readable
- **Cons**: Non adatto per alta concorrenza

---

## 🛠️ Tecnologie Utilizzate

### 🎨 **Frontend**
- **React 18** - Framework UI moderno
- **TypeScript** - Type safety e IntelliSense
- **Tailwind CSS** - Styling utility-first
- **Framer Motion** - Animazioni fluide
- **Radix UI** - Componenti accessibili

### 📄 **PDF Generation**
- **jsPDF** - Generazione PDF lato client
- **HTML Templates** - Template personalizzabili
- **CSS Styling** - Formattazione avanzata

### 🗄️ **Database**
- **Multiple drivers** - MySQL, PostgreSQL, SQL Server
- **LocalStorage** - Fallback locale
- **JSON** - File-based storage

### 🔧 **Development**
- **Vite** - Build tool veloce
- **ESLint** - Code quality
- **TypeScript** - Type checking

---

## 📊 Performance e Compatibilità

### ⚡ **Performance**
- **First Load**: < 2 secondi
- **Navigazione**: Istantanea
- **Ricerca**: < 100ms per 1000+ record
- **PDF Generation**: < 3 secondi

### 🌐 **Browser Supportati**
- **Chrome** 90+ ✅
- **Firefox** 85+ ✅
- **Safari** 14+ ✅
- **Edge** 90+ ✅

### 📱 **Dispositivi**
- **Desktop** - Esperienza completa
- **Tablet** - Interface adattiva
- **Mobile** - Responsive design
- **Touch** - Supporto touch nativo

---

## 🆘 Risoluzione Problemi

### ❌ **PDF non si genera**
1. **Controlla console**: F12 → Console per errori
2. **Popup bloccati**: Abilita popup per il sito
3. **Template corrotto**: Controlla sintassi HTML
4. **Fallback**: Dovrebbe scaricare file HTML automaticamente

### 🔍 **Ricerca non funziona**
1. **Dati presenti**: Verifica che ci siano assegnazioni
2. **Filtri attivi**: Reset filtri se necessario
3. **Cache**: Ricarica pagina con Ctrl+F5

### 💾 **Dati persi**
1. **LocalStorage**: Controlla che non sia stato cancellato
2. **Database**: Verifica connessione nelle impostazioni
3. **Backup**: Ripristina da export CSV se disponibile

### 🖥️ **Problemi installazione**
1. **Privilegi**: Esegui installer come amministratore
2. **Firewall**: Controlla porte 3000, 4173, 5173
3. **Node.js**: Verifica versione 18+ con `node --version`

---

## 📞 Supporto e Contributi

### 🐛 **Bug Report**
- **GitHub Issues**: https://github.com/V-L-A-T/Gestione-assett-main/issues
- **Informazioni necessarie**: Browser, OS, steps per riprodurre

### 💡 **Richieste Funzionalità**
- **Discussion**: GitHub Discussions
- **Template**: Descrivi caso d'uso e benefici

### 🤝 **Contributi**
1. **Fork** il repository
2. **Crea branch** feature/your-feature
3. **Commit** le modifiche
4. **Push** al branch
5. **Apri Pull Request**

---

## 📄 Licenza

Questo progetto è rilasciato sotto **licenza MIT**.

### ✅ Permesso di:
- ✅ Uso commerciale
- ✅ Modifica
- ✅ Distribuzione
- ✅ Uso privato

### ❗ Condizioni:
- 📄 Includere licenza e copyright
- 🚫 Nessuna garanzia

---

## 👨‍💻 Sviluppatore

**La Terra Valentino**
- 🏢 Gestione Asset Aziendale v2.1
- 📧 Contatto: GitHub Issues
- 🔗 Repository: https://github.com/V-L-A-T/Gestione-assett-main

---

*Ultima modifica: Gennaio 2025 - Versione 2.1*
