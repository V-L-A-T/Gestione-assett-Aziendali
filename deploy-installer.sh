#!/bin/bash

# ================================================================================================
# GESTIONE ASSEGNAZIONE AZIENDALE - SCRIPT INSTALLAZIONE LINUX
# ================================================================================================
# Versione: 2.0
# Data: Gennaio 2025
# Sviluppatore: La Terra Valentino
# 
# Questo script installa automaticamente l'applicazione Gestione Assegnazione Aziendale
# su sistemi Linux (Ubuntu/Debian/CentOS/RHEL) con tutte le dipendenze necessarie.
#
# Funzionalità principali installate:
# - Sistema numerazione automatica
# - Template PDF personalizzabili  
# - Gestione beni multipli
# - Database multipli (MySQL, PostgreSQL, etc.)
# - Interfaccia responsive
# ================================================================================================

set -e  # Exit on any error

# Colori per output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Banner
echo -e "${BLUE}"
echo "================================================================================================"
echo "   GESTIONE ASSEGNAZIONE AZIENDALE - INSTALLER v2.0"
echo "================================================================================================"
echo "   Sistema completo per gestione beni aziendali con:"
echo "   ✅ Numerazione automatica progressiva"  
echo "   ✅ Template PDF personalizzabili"
echo "   ✅ Gestione beni multipli per assegnazione"
echo "   ✅ Sistema ricerca avanzata"
echo "   ✅ Database multipli supportati"
echo "   ✅ Interfaccia responsive moderna"
echo "================================================================================================"
echo -e "${NC}"

# Funzione per log colorato
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Funzione per rilevare la distribuzione
detect_os() {
    if [ -f /etc/os-release ]; then
        . /etc/os-release
        OS=$NAME
        VER=$VERSION_ID
        log_info "Sistema operativo rilevato: $OS $VER"
    else
        log_error "Impossibile rilevare il sistema operativo"
        exit 1
    fi
}

# Funzione per installare Node.js
install_nodejs() {
    log_info "Installazione Node.js e npm..."
    
    if command -v node > /dev/null 2>&1; then
        NODE_VERSION=$(node --version)
        log_success "Node.js già installato: $NODE_VERSION"
    else
        # Installa Node.js tramite NodeSource
        curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
        
        if [[ "$OS" == *"Ubuntu"* ]] || [[ "$OS" == *"Debian"* ]]; then
            sudo apt-get install -y nodejs
        elif [[ "$OS" == *"CentOS"* ]] || [[ "$OS" == *"Red Hat"* ]]; then
            sudo yum install -y nodejs npm
        fi
        
        log_success "Node.js installato con successo"
    fi
    
    # Verifica installazione
    node --version
    npm --version
}

# Inizio installazione
log_info "Inizio del processo di installazione..."

# Rilevamento OS
detect_os

# Aggiornamento pacchetti di sistema
log_info "Aggiornamento dei pacchetti di sistema..."
if [[ "$OS" == *"Ubuntu"* ]] || [[ "$OS" == *"Debian"* ]]; then
    sudo apt update && sudo apt upgrade -y
    sudo apt install -y curl wget git build-essential
elif [[ "$OS" == *"CentOS"* ]] || [[ "$OS" == *"Red Hat"* ]]; then
    sudo yum update -y
    sudo yum install -y curl wget git gcc gcc-c++ make
fi

log_success "Pacchetti di sistema aggiornati"

# Installazione Node.js
install_nodejs

# Opzioni di installazione
echo ""
log_info "Scegli il tipo di installazione:"
echo "1) Installazione Standard (Locale)"
echo "2) Installazione Docker"
echo "3) Installazione con Database Esterno"
echo "4) Installazione Completa (Locale + Docker + DB)"

read -p "Scegli un'opzione (1-4): " choice

case $choice in
    1|"")
        log_info "Installazione Standard selezionata"
        INSTALL_TYPE="standard"
        ;;
    2)
        log_info "Installazione Docker selezionata"
        INSTALL_TYPE="docker"
        ;;
    3)
        log_info "Installazione con Database Esterno selezionata"
        INSTALL_TYPE="external_db"
        ;;
    4)
        log_info "Installazione Completa selezionata"
        INSTALL_TYPE="complete"
        ;;
    *)
        log_error "Opzione non valida"
        exit 1
        ;;
esac

# Clonazione del repository
log_info "Clonazione del repository..."
if [ ! -d "Gestione-assett-main" ]; then
    git clone https://github.com/V-L-A-T/Gestione-assett-main.git
    log_success "Repository clonato con successo"
else
    log_warning "Repository già presente. Aggiornamento..."
    cd Gestione-assett-main
    git pull origin main
    cd ..
    log_success "Repository aggiornato"
fi

cd Gestione-assett-main

# Installazione dipendenze Node.js
log_info "Installazione dipendenze dell'applicazione..."
npm install
log_success "Dipendenze installate con successo"

# Installazione specifica per tipo
if [[ "$INSTALL_TYPE" == "docker" ]] || [[ "$INSTALL_TYPE" == "complete" ]]; then
    log_info "Installazione Docker..."
    
    # Installa Docker
    if ! command -v docker > /dev/null 2>&1; then
        curl -fsSL https://get.docker.com -o get-docker.sh
        sudo sh get-docker.sh
        sudo usermod -aG docker $USER
        log_success "Docker installato"
    else
        log_success "Docker già installato"
    fi
    
    # Installa Docker Compose
    if ! command -v docker-compose > /dev/null 2>&1; then
        sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
        sudo chmod +x /usr/local/bin/docker-compose
        log_success "Docker Compose installato"
    else
        log_success "Docker Compose già installato"
    fi
fi

if [[ "$INSTALL_TYPE" == "external_db" ]] || [[ "$INSTALL_TYPE" == "complete" ]]; then
    log_info "Configurazione per database esterno..."
    
    echo ""
    log_info "Configurazione Database:"
    echo "L'applicazione supporta:"
    echo "- MySQL"
    echo "- PostgreSQL" 
    echo "- SQL Server"
    echo "- JSON File"
    echo ""
    log_warning "Configura la connessione database dall'interfaccia web (Settings > Database)"
    log_warning "Password admin: admin123"
fi

# Build dell'applicazione
log_info "Build dell'applicazione per produzione..."
npm run build
log_success "Build completata"

# Configurazione servizio systemd (solo per installazione standard)
if [[ "$INSTALL_TYPE" == "standard" ]] || [[ "$INSTALL_TYPE" == "complete" ]]; then
    log_info "Configurazione servizio systemd..."
    
    sudo tee /etc/systemd/system/gestione-assett.service > /dev/null << EOF
[Unit]
Description=Gestione Assegnazione Aziendale
After=network.target

[Service]
Type=simple
User=$USER
WorkingDirectory=$(pwd)
ExecStart=/usr/bin/npm run preview -- --host 0.0.0.0 --port 3000
Restart=always
RestartSec=10
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
EOF

    sudo systemctl daemon-reload
    sudo systemctl enable gestione-assett
    sudo systemctl start gestione-assett
    
    log_success "Servizio configurato e avviato"
fi

# Configurazione Firewall
log_info "Configurazione firewall..."
if command -v ufw > /dev/null 2>&1; then
    sudo ufw allow 3000/tcp
    sudo ufw allow 5173/tcp
    log_success "Porte firewall configurate (3000, 5173)"
elif command -v firewall-cmd > /dev/null 2>&1; then
    sudo firewall-cmd --permanent --add-port=3000/tcp
    sudo firewall-cmd --permanent --add-port=5173/tcp
    sudo firewall-cmd --reload
    log_success "Porte firewall configurate (3000, 5173)"
fi

# Test dell'installazione
log_info "Test dell'installazione..."
sleep 3

if [[ "$INSTALL_TYPE" == "docker" ]]; then
    if docker-compose ps | grep -q "Up"; then
        log_success "Servizio Docker attivo"
    else
        log_warning "Avvio servizio Docker..."
        docker-compose up -d
    fi
elif [[ "$INSTALL_TYPE" == "standard" ]] || [[ "$INSTALL_TYPE" == "complete" ]]; then
    if systemctl is-active --quiet gestione-assett; then
        log_success "Servizio systemd attivo"
    else
        log_warning "Riavvio servizio..."
        sudo systemctl restart gestione-assett
    fi
fi

# Informazioni finali
echo ""
echo -e "${GREEN}================================================================================================"
echo "   INSTALLAZIONE COMPLETATA CON SUCCESSO! 🎉"
echo "================================================================================================${NC}"
echo ""
log_success "Gestione Assegnazione Aziendale v2.0 installata"
echo ""
echo -e "${BLUE}📊 ACCESSO ALL'APPLICAZIONE:${NC}"

if [[ "$INSTALL_TYPE" == "docker" ]]; then
    echo "🌐 URL: http://localhost:8080"
    echo "🌐 URL esterno: http://$(hostname -I | awk '{print $1}'):8080"
else
    echo "🌐 URL: http://localhost:3000"
    echo "🌐 URL esterno: http://$(hostname -I | awk '{print $1}'):3000"
fi

echo ""
echo -e "${BLUE}⚙️ CONFIGURAZIONE AMMINISTRATORE:${NC}"
echo "🔑 Password Settings: admin123"
echo "📁 Accesso: Clicca sull'icona ⚙️ nell'intestazione"
echo ""
echo -e "${BLUE}🚀 FUNZIONALITÀ PRINCIPALI:${NC}"
echo "✅ Numerazione automatica assegnazioni (0001/25, 0002/25, etc.)"
echo "✅ Template PDF personalizzabili con HTML"
echo "✅ Gestione beni multipli per assegnazione"  
echo "✅ Ricerca avanzata con filtri multipli"
echo "✅ Export/Import CSV e JSON"
echo "✅ Interfaccia responsive (desktop/mobile)"
echo "✅ Tema scuro/chiaro"
echo ""
echo -e "${BLUE}📖 DOCUMENTAZIONE:${NC}"
echo "📚 README: ./README.md"
echo "📋 Implementazione: ./IMPLEMENTATION_SUMMARY.md"
echo "📝 TODO: ./TODO.md"
echo ""
echo -e "${BLUE}🔧 COMANDI UTILI:${NC}"

if [[ "$INSTALL_TYPE" == "docker" ]]; then
    echo "🐳 Avvia: docker-compose up -d"
    echo "🐳 Ferma: docker-compose down"
    echo "🐳 Log: docker-compose logs -f"
else
    echo "⚡ Avvia: sudo systemctl start gestione-assett"
    echo "⏹️ Ferma: sudo systemctl stop gestione-assett"
    echo "📊 Stato: sudo systemctl status gestione-assett"
    echo "📋 Log: sudo journalctl -u gestione-assett -f"
fi

echo "🔄 Aggiorna: git pull && npm install && npm run build"
echo ""
echo -e "${YELLOW}💡 SUGGERIMENTI:${NC}"
echo "• Configura un database esterno per installazioni in produzione"
echo "• Esegui backup regolari con Export CSV"
echo "• Personalizza i template PDF dalle impostazioni"
echo "• Usa HTTPS in produzione (configura reverse proxy)"
echo ""
echo -e "${GREEN}🎯 Il sistema è pronto per l'uso!"
echo "   Apri il browser e vai all'URL indicato sopra${NC}"
echo ""

# Log finale
log_success "Installazione completata in $(pwd)"
log_info "Per supporto: https://github.com/V-L-A-T/Gestione-assett-main"

echo "================================================================================================"
