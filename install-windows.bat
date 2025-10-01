@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

REM ================================================================================================
REM GESTIONE ASSEGNAZIONE AZIENDALE - SCRIPT INSTALLAZIONE WINDOWS
REM ================================================================================================
REM Versione: 2.0
REM Data: Gennaio 2025
REM Sviluppatore: La Terra Valentino
REM 
REM Questo script installa automaticamente l'applicazione Gestione Assegnazione Aziendale
REM su sistemi Windows con tutte le dipendenze necessarie.
REM
REM Funzionalità principali installate:
REM - Sistema numerazione automatica
REM - Template PDF personalizzabili  
REM - Gestione beni multipli
REM - Database multipli (MySQL, PostgreSQL, etc.)
REM - Interfaccia responsive
REM ================================================================================================

title Gestione Assegnazione Aziendale - Installer v2.0

REM Colori per output
set "RED=[91m"
set "GREEN=[92m"
set "YELLOW=[93m"
set "BLUE=[94m"
set "NC=[0m"

REM Banner
echo %BLUE%
echo ================================================================================================
echo    GESTIONE ASSEGNAZIONE AZIENDALE - INSTALLER v2.0 per Windows
echo ================================================================================================
echo    Sistema completo per gestione beni aziendali con:
echo    ✅ Numerazione automatica progressiva
echo    ✅ Template PDF personalizzabili
echo    ✅ Gestione beni multipli per assegnazione
echo    ✅ Sistema ricerca avanzata
echo    ✅ Database multipli supportati
echo    ✅ Interfaccia responsive moderna
echo ================================================================================================
echo %NC%

REM Verifica privilegi amministratore
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo %RED%[ERROR]%NC% Questo script richiede privilegi di amministratore.
    echo Fare clic destro sul file e selezionare "Esegui come amministratore"
    pause
    exit /b 1
)

echo %GREEN%[SUCCESS]%NC% Privilegi amministratore verificati

REM Funzioni di log
set "log_info=echo %BLUE%[INFO]%NC%"
set "log_success=echo %GREEN%[SUCCESS]%NC%"
set "log_warning=echo %YELLOW%[WARNING]%NC%"
set "log_error=echo %RED%[ERROR]%NC%"

REM Inizio installazione
%log_info% Inizio del processo di installazione...

REM Verifica sistema operativo
for /f "tokens=4-5 delims=. " %%i in ('ver') do set VERSION=%%i.%%j
%log_info% Sistema operativo: Windows %VERSION%

REM Controllo se Chocolatey è installato
where choco >nul 2>&1
if %errorLevel% neq 0 (
    %log_info% Installazione Chocolatey Package Manager...
    powershell -Command "Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))"
    if !errorLevel! neq 0 (
        %log_error% Errore nell'installazione di Chocolatey
        pause
        exit /b 1
    )
    %log_success% Chocolatey installato con successo
    REM Refresh PATH
    call refreshenv
) else (
    %log_success% Chocolatey già installato
)

REM Verifica se Node.js è installato
where node >nul 2>&1
if %errorLevel% neq 0 (
    %log_info% Installazione Node.js e npm...
    choco install nodejs -y
    if !errorLevel! neq 0 (
        %log_error% Errore nell'installazione di Node.js
        pause
        exit /b 1
    )
    %log_success% Node.js installato con successo
    REM Refresh PATH
    call refreshenv
) else (
    %log_success% Node.js già installato
    node --version
    npm --version
)

REM Verifica se Git è installato
where git >nul 2>&1
if %errorLevel% neq 0 (
    %log_info% Installazione Git...
    choco install git -y
    if !errorLevel! neq 0 (
        %log_error% Errore nell'installazione di Git
        pause
        exit /b 1
    )
    %log_success% Git installato con successo
    REM Refresh PATH
    call refreshenv
) else (
    %log_success% Git già installato
)

REM Opzioni di installazione
echo.
%log_info% Scegli il tipo di installazione:
echo 1) Installazione Standard (Locale)
echo 2) Installazione con Docker Desktop
echo 3) Installazione con Database Esterno
echo 4) Installazione Completa (Locale + Docker + DB)
echo.

set /p choice="Scegli un'opzione (1-4): "

if "%choice%"=="1" (
    %log_info% Installazione Standard selezionata
    set "INSTALL_TYPE=standard"
) else if "%choice%"=="2" (
    %log_info% Installazione Docker selezionata
    set "INSTALL_TYPE=docker"
) else if "%choice%"=="3" (
    %log_info% Installazione con Database Esterno selezionata
    set "INSTALL_TYPE=external_db"
) else if "%choice%"=="4" (
    %log_info% Installazione Completa selezionata
    set "INSTALL_TYPE=complete"
) else (
    %log_error% Opzione non valida
    pause
    exit /b 1
)

REM Clonazione del repository
%log_info% Clonazione del repository...
if exist "Gestione-assett-main" (
    %log_warning% Repository già presente. Aggiornamento...
    cd Gestione-assett-main
    git pull origin main
    if !errorLevel! neq 0 (
        %log_error% Errore nell'aggiornamento del repository
        pause
        exit /b 1
    )
    cd ..
    %log_success% Repository aggiornato
) else (
    git clone https://github.com/V-L-A-T/Gestione-assett-main.git
    if !errorLevel! neq 0 (
        %log_error% Errore nella clonazione del repository
        pause
        exit /b 1
    )
    %log_success% Repository clonato con successo
)

cd Gestione-assett-main

REM Installazione dipendenze Node.js
%log_info% Installazione dipendenze dell'applicazione...
npm install
if !errorLevel! neq 0 (
    %log_error% Errore nell'installazione delle dipendenze
    pause
    exit /b 1
)
%log_success% Dipendenze installate con successo

REM Installazione Docker Desktop se necessario
if "%INSTALL_TYPE%"=="docker" (
    %log_info% Verifica Docker Desktop...
    where docker >nul 2>&1
    if !errorLevel! neq 0 (
        %log_info% Installazione Docker Desktop...
        choco install docker-desktop -y
        if !errorLevel! neq 0 (
            %log_error% Errore nell'installazione di Docker Desktop
            %log_warning% Installa manualmente Docker Desktop da https://www.docker.com/products/docker-desktop
            pause
        ) else (
            %log_success% Docker Desktop installato
            %log_warning% Riavvia il sistema e avvia Docker Desktop prima di continuare
        )
    ) else (
        %log_success% Docker Desktop già installato
    )
)

if "%INSTALL_TYPE%"=="complete" (
    %log_info% Verifica Docker Desktop...
    where docker >nul 2>&1
    if !errorLevel! neq 0 (
        %log_info% Installazione Docker Desktop...
        choco install docker-desktop -y
        %log_warning% Riavvia il sistema dopo l'installazione
    )
)

if "%INSTALL_TYPE%"=="external_db" (
    %log_info% Configurazione per database esterno...
    echo.
    %log_info% Configurazione Database:
    echo L'applicazione supporta:
    echo - MySQL
    echo - PostgreSQL
    echo - SQL Server
    echo - JSON File
    echo.
    %log_warning% Configura la connessione database dall'interfaccia web (Settings ^> Database)
    %log_warning% Password admin: admin123
) else if "%INSTALL_TYPE%"=="complete" (
    %log_info% Configurazione per database esterno...
    echo.
    %log_info% Configurazione Database:
    echo L'applicazione supporta:
    echo - MySQL
    echo - PostgreSQL
    echo - SQL Server
    echo - JSON File
    echo.
    %log_warning% Configura la connessione database dall'interfaccia web (Settings ^> Database)
    %log_warning% Password admin: admin123
)

REM Build dell'applicazione
%log_info% Build dell'applicazione per produzione...
npm run build
if !errorLevel! neq 0 (
    %log_error% Errore nel build dell'applicazione
    pause
    exit /b 1
)
%log_success% Build completata

REM Creazione servizio Windows (solo per installazione standard)
if "%INSTALL_TYPE%"=="standard" (
    %log_info% Configurazione servizio Windows...
    
    REM Installa PM2 per gestire il processo
    npm install -g pm2
    npm install -g pm2-windows-service
    
    REM Configura PM2
    pm2 delete gestione-assett 2>nul
    pm2 start npm --name "gestione-assett" -- run preview
    pm2 save
    
    REM Installa come servizio Windows
    pm2-service-install -n "Gestione Assett"
    
    %log_success% Servizio Windows configurato
) else if "%INSTALL_TYPE%"=="complete" (
    %log_info% Configurazione servizio Windows...
    
    REM Installa PM2 per gestire il processo
    npm install -g pm2
    npm install -g pm2-windows-service
    
    REM Configura PM2
    pm2 delete gestione-assett 2>nul
    pm2 start npm --name "gestione-assett" -- run preview
    pm2 save
    
    REM Installa come servizio Windows
    pm2-service-install -n "Gestione Assett"
    
    %log_success% Servizio Windows configurato
)

REM Configurazione Firewall Windows
%log_info% Configurazione firewall Windows...
netsh advfirewall firewall delete rule name="Gestione Assett - Port 3000" >nul 2>&1
netsh advfirewall firewall delete rule name="Gestione Assett - Port 5173" >nul 2>&1
netsh advfirewall firewall add rule name="Gestione Assett - Port 3000" dir=in action=allow protocol=TCP localport=3000
netsh advfirewall firewall add rule name="Gestione Assett - Port 5173" dir=in action=allow protocol=TCP localport=5173
%log_success% Regole firewall configurate (porte 3000, 5173)

REM Creazione collegamenti sul desktop
%log_info% Creazione collegamenti...

REM Collegamento per avviare l'applicazione
echo @echo off > "%USERPROFILE%\Desktop\Avvia Gestione Assett.bat"
echo cd /d "%CD%" >> "%USERPROFILE%\Desktop\Avvia Gestione Assett.bat"
echo npm run preview >> "%USERPROFILE%\Desktop\Avvia Gestione Assett.bat"
echo pause >> "%USERPROFILE%\Desktop\Avvia Gestione Assett.bat"

REM Collegamento per aprire l'applicazione nel browser
echo @echo off > "%USERPROFILE%\Desktop\Apri Gestione Assett.bat"
echo start http://localhost:4173 >> "%USERPROFILE%\Desktop\Apri Gestione Assett.bat"

%log_success% Collegamenti creati sul desktop

REM Test dell'installazione
%log_info% Test dell'installazione...
timeout /t 3 >nul

if "%INSTALL_TYPE%"=="standard" (
    pm2 list | findstr "gestione-assett" >nul
    if !errorLevel! equ 0 (
        %log_success% Servizio PM2 attivo
    ) else (
        %log_warning% Avvio servizio...
        pm2 start gestione-assett
    )
) else if "%INSTALL_TYPE%"=="complete" (
    pm2 list | findstr "gestione-assett" >nul
    if !errorLevel! equ 0 (
        %log_success% Servizio PM2 attivo
    ) else (
        %log_warning% Avvio servizio...
        pm2 start gestione-assett
    )
)

REM Informazioni finali
echo.
echo %GREEN%================================================================================================
echo    INSTALLAZIONE COMPLETATA CON SUCCESSO! 🎉
echo ================================================================================================%NC%
echo.
%log_success% Gestione Assegnazione Aziendale v2.0 installata
echo.
echo %BLUE%📊 ACCESSO ALL'APPLICAZIONE:%NC%

if "%INSTALL_TYPE%"=="docker" (
    echo 🌐 URL: http://localhost:8080
    for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /C:"IPv4"') do (
        for /f "tokens=1" %%b in ("%%a") do set "LOCAL_IP=%%b"
    )
    echo 🌐 URL esterno: http://!LOCAL_IP!:8080
) else (
    echo 🌐 URL: http://localhost:4173
    for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /C:"IPv4"') do (
        for /f "tokens=1" %%b in ("%%a") do set "LOCAL_IP=%%b"
    )
    echo 🌐 URL esterno: http://!LOCAL_IP!:4173
)

echo.
echo %BLUE%⚙️ CONFIGURAZIONE AMMINISTRATORE:%NC%
echo 🔑 Password Settings: admin123
echo 📁 Accesso: Clicca sull'icona ⚙️ nell'intestazione
echo.
echo %BLUE%🚀 FUNZIONALITÀ PRINCIPALI:%NC%
echo ✅ Numerazione automatica assegnazioni (0001/25, 0002/25, etc.)
echo ✅ Template PDF personalizzabili con HTML
echo ✅ Gestione beni multipli per assegnazione
echo ✅ Ricerca avanzata con filtri multipli
echo ✅ Export/Import CSV e JSON
echo ✅ Interfaccia responsive (desktop/mobile)
echo ✅ Tema scuro/chiaro
echo.
echo %BLUE%📖 DOCUMENTAZIONE:%NC%
echo 📚 README: .\README.md
echo 📋 Implementazione: .\IMPLEMENTATION_SUMMARY.md
echo 📝 TODO: .\TODO.md
echo.
echo %BLUE%🔧 COMANDI UTILI:%NC%

if "%INSTALL_TYPE%"=="docker" (
    echo 🐳 Avvia: docker-compose up -d
    echo 🐳 Ferma: docker-compose down
    echo 🐳 Log: docker-compose logs -f
) else (
    echo ⚡ Avvia: pm2 start gestione-assett
    echo ⏹️ Ferma: pm2 stop gestione-assett
    echo 📊 Stato: pm2 status
    echo 📋 Log: pm2 logs gestione-assett
)

echo 🔄 Aggiorna: git pull ^&^& npm install ^&^& npm run build
echo.
echo %YELLOW%💡 SUGGERIMENTI:%NC%
echo • Configura un database esterno per installazioni in produzione
echo • Esegui backup regolari con Export CSV
echo • Personalizza i template PDF dalle impostazioni
echo • Usa HTTPS in produzione (configura reverse proxy)
echo.
echo %BLUE%🎯 COLLEGAMENTI DESKTOP:%NC%
echo 📂 "Avvia Gestione Assett.bat" - Avvia il server manualmente
echo 🌐 "Apri Gestione Assett.bat" - Apre l'applicazione nel browser
echo.
echo %GREEN%🎯 Il sistema è pronto per l'uso!%NC%
echo %GREEN%   Usa i collegamenti sul desktop o vai all'URL indicato sopra%NC%
echo.

REM Log finale
%log_success% Installazione completata in %CD%
%log_info% Per supporto: https://github.com/V-L-A-T/Gestione-assett-main

echo ================================================================================================

REM Chiedi se aprire l'applicazione
echo.
set /p open_app="Vuoi aprire l'applicazione ora? (s/n): "
if /i "%open_app%"=="s" (
    if "%INSTALL_TYPE%"=="docker" (
        start http://localhost:8080
    ) else (
        start http://localhost:4173
    )
    %log_success% Applicazione aperta nel browser
)

echo.
echo Premi un tasto per chiudere...
pause >nul
